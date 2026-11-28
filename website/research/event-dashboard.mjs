import { universe } from './universe.mjs';
import { hydrateSessions, rankReaction } from './event-ranking.mjs';
import { analyzeNews, compareNewsEvidence, explainAvailableEvidence } from './news-ai.mjs';

const get = id => document.getElementById(id);
const form = get('news-search');
const list = get('news-list');
const sentinel = get('news-sentinel');
const status = get('rank-status');
const percent = value => `${(100 * value).toFixed(2)}%`;
const points = value => `${(100 * value).toFixed(2)} pp`;
const price = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
let market = new Map();
let currentRanking = null;
let mode = 'event';
let studySequence = 0;
let newsSequence = 0;
let rankingSequence = 0;
let articles = [];
let selectedArticle = null;
let newsLoading = false;
let emptyBatches = 0;
let search = null;
let cursor = null;
const selection = new Set(['AAPL', 'MSFT', 'NVDA']);
let analysisSequence = 0;
let localAiRunning = false;
let localModelState = 'unavailable';
const browserModel = globalThis.LanguageModel;

function element(tag, value) {
  const node = document.createElement(tag);
  if (value !== undefined) node.textContent = value;
  return node;
}

function clearRanking() {
  rankingSequence += 1;
  get('rank-button').disabled = false;
  get('rank-content').hidden = true;
  get('rankings').hidden = true;
  get('stock-details').hidden = true;
  status.textContent = 'Run the ranking for the current inputs.';
  currentRanking = null;
  renderNewsAnalysis();
}

function clearArticleOutputs() {
  clearRanking();
  analysisSequence += 1;
  get('ai-result').hidden = true;
  get('ai-status').textContent = '';
}

function article() {
  if (!selectedArticle) throw new Error('Find and choose a historical article.');
  return selectedArticle;
}

function renderNewsAnalysis() {
  const content = get('news-analysis-content');
  const message = get('news-analysis-status');
  const source = selectedArticle;
  const canInterpret = localModelState !== 'unavailable' && (source?.description?.trim().length ?? 0) >= 30;
  get('local-ai').hidden = !canInterpret;
  get('ai-button').disabled = !canInterpret || localAiRunning;
  content.hidden = !source;
  if (!source) {
    message.textContent = 'Select an article to see its company references and available sentiment.';
    return;
  }
  const rows = compareNewsEvidence(source, selection, currentRanking);
  const count = rows.filter(row => row.insight).length;
  message.textContent = count
    ? `Massive supplied stock-specific sentiment for ${count} of ${rows.length} selected stocks.`
    : 'Massive did not supply stock-specific sentiment for the selected stocks in this article.';
  const explanation = explainAvailableEvidence(source, rows, currentRanking)
    .map(line => element('li', line));
  get('news-analysis-summary').replaceChildren(...explanation);
  const excerpt = source.description?.trim();
  get('news-source-excerpt').hidden = !excerpt;
  get('news-source-excerpt').textContent = excerpt ?? '';
  get('news-analysis-rows').replaceChildren(...rows.map(({ticker, mentioned, insight, reaction}) => {
    const row = element('tr');
    const coverage = mentioned || insight ? 'Linked by provider' : 'No provider association';
    const sentiment = insight
      ? insight.sentiment + (insight.reasoning ? ' · ' + insight.reasoning : '')
      : 'Not available';
    const movement = reaction
      ? `#${reaction.rank} · ${points(reaction.relative)}`
      : currentRanking ? 'Missing price coverage' : 'Ranking pending';
    for (const value of [ticker, coverage, sentiment, movement]) row.append(element('td', value));
    return row;
  }));
}

async function queryApi(path, params) {
  const response = await fetch(path + '?' + new URLSearchParams(params));
  if (!response.headers.get('content-type')?.includes('application/json')) {
    throw new Error('The historical data service is unavailable on this deployment.');
  }
  const data = await response.json();
  if (!response.ok) {
    const error = new Error(data.error ?? 'The data request failed.');
    error.status = response.status;
    throw error;
  }
  return data;
}

function showSource() {
  const source = get('article-source');
  source.replaceChildren();
  get('event-date').value = '';
  get('analysis-workspace').hidden = mode === 'event' && !selectedArticle;
  get('event-window').hidden = !selectedArticle;
  get('event-date-label').hidden = !selectedArticle;
  get('rank-button').hidden = !selectedArticle;
  get('selected-story-heading').parentElement.hidden = !selectedArticle;
  if (!selectedArticle) return;
  const link = element('a', selectedArticle.publisher ? 'Read at ' + selectedArticle.publisher : 'Read original story');
  link.href = selectedArticle.url;
  link.referrerPolicy = 'no-referrer';
  const published = new Intl.DateTimeFormat('en-US', {
    dateStyle:'medium', timeStyle:'short', timeZone:'America/New_York',
  }).format(new Date(selectedArticle.publishedAt));
  source.append(element('h3', selectedArticle.title), element('p', 'Article published ' + published + ' New York time'), link);
  if (selectedArticle.description) source.append(element('p', selectedArticle.description));
}

function addStory(item) {
  const entry = element('li');
  const button = element('button');
  button.type = 'button';
  button.className = 'story';
  button.setAttribute('aria-pressed', 'false');
  const meta = [item.publisher, item.date, item.tickers.slice(0, 3).join(' · ')].filter(Boolean).join(' · ');
  button.append(element('span', meta), element('strong', item.title));
  if (item.description) button.append(element('p', item.description));
  button.addEventListener('click', () => {
    selectedArticle = item;
    for (const story of list.querySelectorAll('[aria-pressed="true"]')) story.setAttribute('aria-pressed', 'false');
    button.setAttribute('aria-pressed', 'true');
    showSource();
    clearArticleOutputs();
  });
  entry.append(button);
  list.append(entry);
}

const observer = new IntersectionObserver(entries => {
  if (entries.some(entry => entry.isIntersecting) && !newsLoading && cursor) void loadNews(true);
}, { root: get('news-scroll') });

async function loadNews(append = false) {
  const sequence = ++newsSequence;
  const newsStatus = get('news-status');
  observer.unobserve(sentinel);
  sentinel.hidden = true;
  if (!append) {
    search = {
      date: get('news-date').value,
      ticker: get('news-ticker').value,
      keyword: get('news-keyword').value.trim(),
    };
    articles = [];
    selectedArticle = null;
    cursor = null;
    emptyBatches = 0;
    list.replaceChildren();
    showSource();
    clearArticleOutputs();
    get('news-results').hidden = false;
  }
  newsLoading = true;
  if (!append) newsStatus.textContent = 'Searching market news…';
  try {
    const page = append ? cursor : null;
    const response = await queryApi('/api/news', { ...search, ...(page && { cursor: page }) });
    if (sequence !== newsSequence) return;
    const seen = new Set(articles.map(item => item.id));
    const previousCount = articles.length;
    for (const item of response.articles) {
      if (seen.has(item.id)) continue;
      seen.add(item.id);
      addStory(item);
      articles.push(item);
    }
    emptyBatches = previousCount === articles.length ? emptyBatches + 1 : 0;
    cursor = response.cursor !== page && emptyBatches < 3 ? response.cursor : null;
    const scope = search.date ? ' · ' + search.date : ' · Past 7 days';
    newsStatus.textContent = articles.length
      ? `${articles.length} matching articles loaded${scope}`
      : cursor ? 'Looking for matches…' : emptyBatches >= 3 && response.cursor
        ? 'No matches in the pages searched. Try a more specific date or company.'
        : 'No stories matched this search.';
  } catch (error) {
    if (sequence !== newsSequence) return;
    cursor = null;
    newsStatus.textContent = error.message;
  } finally {
    if (sequence === newsSequence) {
      newsLoading = false;
      sentinel.hidden = !cursor;
      if (cursor) observer.observe(sentinel);
    }
  }
}

function renderStocks() {
  const term = get('stock-filter').value.trim().toLowerCase();
  get('selection-count').textContent = `${selection.size} of 100 selected`;
  get('stock-picker').replaceChildren(...universe
    .filter(stock => `${stock.ticker} ${stock.name}`.toLowerCase().includes(term))
    .map(stock => {
      const label = element('label');
      const input = element('input');
      input.type = 'checkbox';
      input.value = stock.ticker;
      input.checked = selection.has(stock.ticker);
      input.setAttribute('aria-label', `${stock.ticker} ${stock.name}`);
      label.append(input, stock.ticker);
      return label;
    }));
}

for (const stock of universe) get('news-ticker').add(new Option(stock.ticker, stock.ticker));
form.addEventListener('submit', event => {
  event.preventDefault();
  if (!get('news-keyword').value.trim() && !get('news-date').value && !get('news-ticker').value) {
    get('news-keyword').focus();
    return;
  }
  void loadNews();
});
get('horizon').addEventListener('change', clearRanking);
get('event-date').addEventListener('change', clearRanking);
get('stock-filter').addEventListener('input', renderStocks);
get('stock-picker').addEventListener('change', event => {
  const { value, checked } = event.target;
  if (checked) selection.add(value);
  else selection.delete(value);
  get('selection-count').textContent = `${selection.size} of 100 selected`;
  clearRanking();
});
for (const [id, all] of [['select-all', true], ['clear-stocks', false]]) {
  get(id).addEventListener('click', () => {
    selection.clear();
    if (all) for (const stock of universe) selection.add(stock.ticker);
    renderStocks();
    clearRanking();
  });
}
get('universe-list').textContent = universe.map(stock => stock.ticker).join(' · ');
renderStocks();

function showDetail(stock, result) {
  const history = market.get(stock.ticker).prices;
  get('stock-details').hidden = false;
  get('stock-title').textContent = `${stock.ticker} · ${stock.name}`;
  get('stock-summary').textContent = `${result.before}: ${price.format(history.get(result.before))}. ${result.after}: ${price.format(history.get(result.after))}. Closing volume: ${stock.volume?.toLocaleString('en-US') ?? 'unavailable'}.`;
  const canvas = get('event-chart');
  const observations = [...history.entries()].filter(([date]) => date >= result.before && date <= result.after)
    .sort(([first], [second]) => first.localeCompare(second));
  drawCloses(canvas, observations.map(([, value]) => value));
  get('stock-title').focus();
}

function drawCloses(canvas, values) {
  const width = Math.max(canvas.clientWidth, 240);
  canvas.width = width;
  canvas.height = 180;
  const context = canvas.getContext('2d');
  const min = Math.min(...values);
  const range = Math.max(...values) - min;
  context.strokeStyle = '#00644f';
  context.lineWidth = 3;
  context.beginPath();
  for (const [index, value] of values.entries()) {
    const x = 18 + index * (width - 36) / (values.length - 1);
    const y = range ? 145 - 120 * (value - min) / range : 85;
    if (index === 0) context.moveTo(x, y);
    else context.lineTo(x, y);
  }
  context.stroke();
}

get('rank-button').addEventListener('click', async () => {
  clearRanking();
  const sequence = rankingSequence;
  const button = get('rank-button');
  button.disabled = true;
  get('rankings').hidden = false;
  status.textContent = 'Loading observed market returns…';
  try {
    const source = article();
    if (!selection.size) throw new Error('Select at least one stock.');
    const group = universe.filter(stock => selection.has(stock.ticker));
    const horizon = Number(get('horizon').value);
    const eventDate = get('event-date').value || source.date;
    if (eventDate > source.date) throw new Error('The original event date must be on or before the selected article date.');
    const response = await queryApi('/api/market-window', {
      date: eventDate, symbols: group.map(stock => stock.ticker).join(','), horizon,
    });
    if (sequence !== rankingSequence) return;
    market = hydrateSessions(response.sessions);
    const result = rankReaction(group, market, eventDate, horizon);
    if (!result.covered.length) throw new Error('No stock has prices for both window endpoints.');
    status.textContent = `Anchor date ${eventDate} · ${result.covered.length} of ${group.length} selected stocks ranked · ${result.before} to ${result.after} · SPY ${percent(result.benchmarkReturn)}`;
    const most = result.covered[0];
    get('rank-summary').textContent = `${most.ticker} moved furthest from SPY in this window (${points(most.relative)} relative return).`;
    get('reaction-rows').replaceChildren(...result.covered.map((stock, index) => {
      const button = element('button', stock.ticker);
      button.type = 'button';
      button.addEventListener('click', () => showDetail(stock, result));
      const row = element('tr');
      for (const value of [String(index + 1), button, stock.sector, percent(stock.priceReturn), points(stock.relative), points(stock.magnitude)]) {
        const cell = element('td');
        cell.append(value);
        row.append(cell);
      }
      return row;
    }));
    get('missing-data').hidden = !result.missing.length;
    get('missing-stocks').textContent = result.missing.map(stock => stock.ticker).join(', ');
    get('rank-content').hidden = false;
    currentRanking = result;
    renderNewsAnalysis();
  } catch (error) {
    if (sequence === rankingSequence) {
      status.textContent = error.status === 422
        ? 'Prices are still unavailable for the full window. Try a shorter window or an earlier event.'
        : error.message;
    }
  } finally {
    if (sequence === rankingSequence) button.disabled = false;
  }
});

async function runLocalAi() {
  if (localAiRunning) return;
  const sequence = ++analysisSequence;
  const aiStatus = get('ai-status');
  const button = get('ai-button');
  get('ai-result').hidden = true;
  localAiRunning = true;
  button.disabled = true;
  aiStatus.textContent = 'Checking on-device AI…';
  try {
    const source = article();
    if (!source.description) throw new Error('The provider has no summary for this article.');
    const result = await analyzeNews(browserModel, source, source.description, fraction => {
      if (sequence === analysisSequence) aiStatus.textContent = `Downloading the browser model… ${Math.round(fraction * 100)}%`;
    });
    if (sequence !== analysisSequence) return;
    get('ai-classification').textContent = `Topic: ${result.topic}. Article tone: ${result.tone}.`;
    get('ai-evidence').textContent = result.evidence;
    get('ai-result').hidden = false;
    aiStatus.textContent = 'On-device interpretation of the provider summary.';
  } catch (error) {
    if (sequence === analysisSequence) aiStatus.textContent = error.message;
  } finally {
    localAiRunning = false;
    renderNewsAnalysis();
  }
}

get('ai-button').addEventListener('click', () => void runLocalAi());

if (browserModel?.availability) {
  Promise.resolve().then(() => browserModel.availability()).then(state => {
    if (['available', 'downloadable', 'downloading'].includes(state)) {
      localModelState = state;
      renderNewsAnalysis();
    }
  }).catch(() => {});
}

function showStudyArticle(item) {
  selectedArticle = item;
  showSource();
  clearArticleOutputs();
  get('selected-story-heading').scrollIntoView({ block:'start' });
  get('rank-button').focus({ preventScroll:true });
}

function invalidateStudy() {
  studySequence += 1;
  get('study-results').hidden = true;
  get('study-button').disabled = false;
  get('study-status').textContent = '';
}

for (const [id, next] of [['event-mode', 'event'], ['stock-mode', 'stock']]) {
  get(id).addEventListener('click', () => {
    if (mode === next) return;
    mode = next;
    selectedArticle = null;
    newsSequence += 1;
    newsLoading = false;
    cursor = null;
    observer.unobserve(sentinel);
    invalidateStudy();
    get('event-mode').setAttribute('aria-pressed', String(mode === 'event'));
    get('stock-mode').setAttribute('aria-pressed', String(mode === 'stock'));
    get('news-hero').hidden = mode !== 'event';
    get('news-results').hidden = true;
    get('study-controls').hidden = mode !== 'stock';
    showSource();
    clearArticleOutputs();
  });
}

for (const id of ['study-start','study-end','stock-picker','select-all','clear-stocks']) {
  get(id).addEventListener(id.endsWith('stocks') || id === 'select-all' ? 'click' : 'change', invalidateStudy);
}
const today = new Intl.DateTimeFormat('en-CA', {
  timeZone:'America/New_York', year:'numeric', month:'2-digit', day:'2-digit',
}).format(new Date());
get('study-end').value = today;
get('study-start').value = new Date(Date.parse(today) - 6 * 86400000).toISOString().slice(0,10);

function articlePriority(item, ticker) {
  const headline = item.title.replace(/[’‘]/g, "'");
  if (/\b(?:trending stock|is .{0,40} a buy|buy right now|buy on the dip|investors heavily search|stock fell|stock rose)\b/i.test(headline)) return 0;
  const event = /\b(?:earnings|guidance|quarterly results|financial results|merger|acquisition|recall|antitrust|production cut|product launch|tariff|inflation|rate decision)\b/i.test(headline);
  return 1 + 4 * Number(event) + Number(item.tickers.length === 1 && item.tickers[0].replace('.', '-') === ticker);
}

function renderStudyStock(ticker, results) {
  const card = element('article');
  card.append(element('h3', ticker));
  const [history, news] = results;
  if (history.status === 'fulfilled' && history.value.bars.length) {
    const bars = history.value.bars;
    const first = bars[0];
    const last = bars.at(-1);
    const movement = bars.length < 2 ? '' : ' · ' + percent(last.close / first.close - 1);
    card.append(element('p', first.day + ' to ' + last.day + ' · ' + price.format(first.close) + ' to ' + price.format(last.close) + movement));
    if (bars.length > 1) {
      const chart = element('canvas');
      chart.setAttribute('role','img');
      chart.setAttribute('aria-label',ticker + ' daily closing prices from ' + first.day + ' to ' + last.day);
      card.append(chart);
      requestAnimationFrame(() => { if (chart.isConnected) drawCloses(chart, bars.map(bar=>bar.close)); });
      const changes = bars.slice(1).map((bar,i) => ({day:bar.day, value:bar.close / bars[i].close - 1}));
      const largest = changes.reduce((best, change) => Math.abs(change.value) > Math.abs(best.value) ? change : best);
      card.append(element('p', 'Largest observed close-to-close move: ' + largest.day + ' · ' + percent(largest.value)));
    }
    const details = element('details');
    details.append(element('summary','Daily closes'), element('p', bars.map(bar=>bar.day+' '+price.format(bar.close)).join(' · ')));
    card.append(details);
  } else {
    card.append(element('p', history.status === 'rejected' ? history.reason.message : 'No daily prices in this window.'));
  }
  if (news.status === 'rejected') card.append(element('p', news.reason.message));
  else renderStudyNews(card, ticker, news.value);
  return card;
}

function renderStudyNews(card, ticker, initial) {
  const newsList = element('ul');
  const more = element('button', 'Load more stories');
  more.type = 'button';
  const message = element('p');
  message.setAttribute('role','status');
  const seen = new Map();
  function show(page) {
    for (const item of page.articles) seen.set(item.id,item);
    newsList.replaceChildren(...[...seen.values()].sort((a,b) => articlePriority(b,ticker) - articlePriority(a,ticker)
      || b.publishedAt.localeCompare(a.publishedAt)).map(item=>{
      const li = element('li');
      const button = element('button', item.title);
      button.type = 'button';
      button.className = 'story';
      button.addEventListener('click',()=>showStudyArticle(item));
      li.append(button, element('p', [item.date,item.publisher].filter(Boolean).join(' · ')));
      return li;
    }));
    message.textContent = seen.size ? '' : 'No articles found for this stock and date range.';
    more.hidden = !page.cursor;
    more.onclick = async () => {
      more.disabled = true;
      try { show(await queryApi('/api/news', {...initial.query,cursor:page.cursor})); }
      catch (error) { message.textContent = error.message; }
      finally { more.disabled = false; }
    };
  }
  card.append(element('h4','Related news'), newsList, more, message);
  show(initial);
}

get('study-button').addEventListener('click', async () => {
  invalidateStudy();
  const sequence = studySequence;
  const from = get('study-start').value;
  const to = get('study-end').value;
  const tickers = [...selection];
  const message = get('study-status');
  if (!tickers.length || !from || !to || from > to || to > today || Date.parse(to) - Date.parse(from) > 30 * 86400000) {
    message.textContent = 'Select at least one stock and a date range of up to 31 days through today.';
    return;
  }
  get('study-button').disabled = true;
  get('study-results').hidden = false;
  const output = get('study-rows');
  output.replaceChildren();
  for (const [index,ticker] of tickers.entries()) {
    message.textContent = `Loading ${ticker} (${index+1}/${tickers.length})…`;
    const query = {ticker,from,date:to};
    const results = await Promise.allSettled([
      queryApi('/api/history',{ticker,from,to}),
      queryApi('/api/news',query).then(page => ({...page,query})),
    ]);
    if (sequence !== studySequence) return;
    output.append(renderStudyStock(ticker,results));
    if (results.some(result => result.status === 'rejected' && result.reason.status === 429)) {
      message.textContent = 'The provider rate limit was reached. Try a smaller selection or retry shortly.';
      get('study-button').disabled = false;
      return;
    }
  }
  message.textContent = `Loaded ${tickers.length} stock research results. Choose a story to analyze observed returns.`;
  get('study-button').disabled = false;
});
