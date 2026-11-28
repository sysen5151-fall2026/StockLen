/** The browser reaches a same-site API. The licensed provider key stays server-side. */
const provider = 'https://api.massive.com';
const eastern = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', timeZoneName: 'longOffset' });
const localDay = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'America/New_York', year: 'numeric', month: '2-digit', day: '2-digit',
});
const horizons = [1, 3, 5];
const dayMs = 86400000;

class ApiError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

function parseDay(value) {
  const date = new Date(value + 'T00:00:00Z');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value ?? '') || !Number.isFinite(+date) || date.toISOString().slice(0, 10) !== value) {
    throw new ApiError(400, 'Choose a valid news date.');
  }
  return date;
}

function dateKey(date) {
  return date.toISOString().slice(0, 10);
}

function easternDate(date) {
  const parts = Object.fromEntries(localDay.formatToParts(date).map(part => [part.type, part.value]));
  return [parts.year, parts.month, parts.day].join('-');
}

function easternMidnight(date) {
  // Midnight in New York occurs at either 04:00 UTC or 05:00 UTC.
  const utc = new Date(+date + 5 * 3600000);
  const offset = eastern.formatToParts(utc).find(part => part.type === 'timeZoneName').value;
  const hours = Number(offset.slice(4, 6));
  return new Date(+date + hours * 3600000).toISOString();
}

function httpsLink(value) {
  const url = typeof value === 'string' ? URL.parse(value) : null;
  return url?.protocol === 'https:' && !url.username && !url.password ? url.href : null;
}

function articleRecord(article, start, end) {
  const url = httpsLink(article.article_url);
  const time = new Date(article.published_utc);
  if (!url || !Number.isFinite(+time) || time < start || time >= end || !article.id || !article.title) return null;
  const insights = Object.create(null);
  if (Array.isArray(article.insights)) {
    for (const item of article.insights) {
      if (typeof item?.ticker !== 'string' || !['positive', 'neutral', 'negative'].includes(item.sentiment)) continue;
      const ticker = item.ticker.replace('.', '-');
      if (!/^[A-Z][A-Z0-9-]{0,14}$/.test(ticker) || insights[ticker]) continue;
      insights[ticker] = {
        sentiment: item.sentiment,
        reasoning: typeof item.sentiment_reasoning === 'string' ? item.sentiment_reasoning.trim().slice(0, 1000) : '',
      };
    }
  }
  return {
    id: article.id,
    title: article.title,
    description: typeof article.description === 'string' ? article.description.slice(0, 3500) : '',
    date: easternDate(time),
    publishedAt: time.toISOString(),
    publisher: article.publisher?.name || '',
    tickers: Array.isArray(article.tickers) ? article.tickers.filter(ticker => typeof ticker === 'string') : [],
    url,
    insights,
  };
}

export function createMarketApi(universe, requestProvider = (url, options) => globalThis.fetch(url.href, options)) {
  const eligible = new Set(universe.map(stock => stock.ticker));

  async function get(path, params, key) {
    const url = new URL(path, provider);
    url.search = new URLSearchParams(params).toString();
    let response;
    try {
      response = await requestProvider(url, {
        headers: { Authorization: 'Bearer ' + key },
        signal: AbortSignal.timeout(15000),
        redirect: 'manual',
      });
    } catch (error) {
      console.error('Market data connection failed:', error?.name, error?.message);
      throw new ApiError(502, 'The market data service could not be reached.');
    }
    if (response.status === 429) throw new ApiError(429, 'The data provider rate limit was reached. Try again shortly.');
    if ([401, 403].includes(response.status)) throw new ApiError(503, 'The data provider has not authorized this request.');
    if (!response.ok) throw new ApiError(502, 'The market data service returned an error.');
    const result = await response.json();
    if (result.status === 'ERROR') throw new ApiError(502, 'The market data service returned an error.');
    return result;
  }

  async function news(query, key, now) {
    const day = query.get('date');
    const lastDay = parseDay(day || easternDate(now));
    const firstDay = query.has('from') ? parseDay(query.get('from')) : day ? lastDay : new Date(+lastDay - 6 * dayMs);
    if (+firstDay > +lastDay || +lastDay - +firstDay > 30 * dayMs || dateKey(lastDay) > easternDate(now)) {
      throw new ApiError(400, 'Choose a news range of at most 31 days ending no later than today.');
    }
    const start = easternMidnight(firstDay);
    const end = easternMidnight(new Date(+lastDay + dayMs));
    const ticker = query.get('ticker');
    const cursor = query.get('cursor');
    const keyword = (query.get('keyword') ?? '').trim();
    if (keyword.length > 120) throw new ApiError(400, 'The news search must be 120 characters or fewer.');
    const normalize = value => value.toLowerCase().normalize('NFKD')
      .replace(/\p{M}/gu, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
    const phrase = normalize(keyword);
    const terms = phrase.split(' ').filter(Boolean);
    if (ticker && !eligible.has(ticker)) throw new ApiError(400, 'The ticker is outside the research universe.');
    if (cursor && !/^[A-Za-z0-9_+=/.-]{1,1024}$/.test(cursor)) throw new ApiError(400, 'Invalid news page.');
    const shortName = name => normalize(name).replace(/ (inc|corp|corporation|class [a-z]|plc)$/, '');
    const company = phrase ? universe.find(stock => shortName(stock.name) === phrase || normalize(stock.ticker) === phrase) : null;
    const result = await get('/v2/reference/news', {
      'published_utc.gte': start,
      'published_utc.lt': end,
      limit: terms.length ? 200 : 50, sort: 'published_utc', order: 'desc',
      ...((ticker || company) && { ticker: (ticker || company.ticker).replace('-', '.') }),
      ...(cursor && { cursor }),
    }, key);
    const next = httpsLink(result.next_url);
    const articles = (result.results ?? []).flatMap(item => {
      const article = articleRecord(item, new Date(start), new Date(end));
      if (!article) return [];
      const title = normalize(article.title);
      const tagged = company && article.tickers.some(symbol => symbol.replace('.', '-') === company.ticker);
      const searchable = normalize([article.title, article.description, article.publisher, ...article.tickers].join(' '));
      if (!tagged && !terms.every(term => searchable.includes(term))) return [];
      const score = Number(Boolean(phrase && title.includes(phrase))) * 3
        + terms.filter(term => title.includes(term)).length + Number(Boolean(tagged));
      return [{ article, score }];
    });
    articles.sort((a, b) => b.score - a.score);
    return { articles: articles.map(entry => entry.article), cursor: next ? new URL(next).searchParams.get('cursor') : null };
  }

  async function window(query, key, now) {
    const eventDate = parseDay(query.get('date'));
    const horizon = Number(query.get('horizon'));
    const selected = [...new Set((query.get('symbols') ?? '').split(','))];
    if (!horizons.includes(horizon) || selected.length < 1 || selected.length > eligible.size
      || selected.some(symbol => !eligible.has(symbol))) throw new ApiError(400, 'Select 1–100 eligible stocks and a valid window.');
    const requested = new Set(['SPY', ...selected]);
    const today = easternDate(now);
    if (dateKey(eventDate) >= today) throw new ApiError(422, 'Choose a historical event date with completed trading sessions.');

    async function fetchDay(day) {
      const payload = await get('/v2/aggs/grouped/locale/us/market/stocks/' + day, {
        adjusted: 'true', include_otc: 'false',
      }, key);
      if (!payload.results?.length) return null;
      if (payload.adjusted !== true) throw new ApiError(502, 'The provider did not confirm split-adjusted prices.');
      const stocks = (payload.results ?? []).flatMap(({ T, c, v }) => {
        const ticker = T?.replace('.', '-');
        return requested.has(ticker) && Number.isFinite(c) && c > 0
          ? [{ ticker, close: c, volume: Number.isFinite(v) && v >= 0 ? v : null }] : [];
      });
      return stocks.some(stock => stock.ticker === 'SPY') ? { day, stocks } : null;
    }

    const event = +eventDate;
    let before;
    for (let offset = -1; offset >= -7 && !before; offset -= 1) {
      const date = new Date(event + offset * dayMs);
      if (date.getUTCDay() % 6 !== 0) before = await fetchDay(dateKey(date));
    }
    const after = [];
    for (let offset = 1; offset <= 14 && after.length < horizon; offset += 1) {
      const date = new Date(event + offset * dayMs);
      const day = dateKey(date);
      if (day >= today) break;
      if (date.getUTCDay() % 6 === 0) continue;
      const data = await fetchDay(day);
      if (data) after.push(data);
    }
    if (!before || after.length !== horizon) throw new ApiError(422, 'No complete SPY event window was available for this date.');
    return { sessions: [before, ...after] };
  }

  async function history(query, key, now) {
    const ticker = query.get('ticker');
    const from = parseDay(query.get('from'));
    const to = parseDay(query.get('to'));
    if (!eligible.has(ticker) || +from > +to || +to - +from > 30 * dayMs || dateKey(to) > easternDate(now)) {
      throw new ApiError(400, 'Choose an eligible stock and a range of at most 31 days ending no later than today.');
    }
    const payload = await get('/v2/aggs/ticker/' + ticker.replace('-', '.') + '/range/1/day/' + dateKey(from) + '/' + dateKey(to), {
      adjusted: 'true', sort: 'asc', limit: '100',
    }, key);
    const bars = (payload.results ?? []).flatMap(({t, c}) => Number.isFinite(t) && Number.isFinite(c) && c > 0
      ? [{day:easternDate(new Date(t)), close:c}] : [])
      .filter(bar => bar.day >= dateKey(from) && bar.day <= dateKey(to))
      .sort((a,b)=>a.day.localeCompare(b.day));
    return {bars};
  }

  return async function route(request, env, now = new Date()) {
    const url = new URL(request.url);
    if (!['/api/news', '/api/market-window', '/api/history'].includes(url.pathname)) return null;
    if (request.method !== 'GET') return Response.json({ error: 'Method not allowed.' }, { status: 405 });
    if (!env.MASSIVE_API_KEY) {
      return Response.json({ error: 'The licensed market data connection is awaiting setup. This site does not use demo data.' }, { status: 503 });
    }
    try {
      const data = url.pathname === '/api/news'
        ? await news(url.searchParams, env.MASSIVE_API_KEY, now)
        : url.pathname === '/api/history'
          ? await history(url.searchParams, env.MASSIVE_API_KEY, now)
          : await window(url.searchParams, env.MASSIVE_API_KEY, now);
      return Response.json(data, { headers: { 'Cache-Control': 'no-store' } });
    } catch (error) {
      const status = error instanceof ApiError ? error.status : 502;
      return Response.json({ error: error instanceof ApiError ? error.message : 'Invalid or unavailable provider response.' }, { status });
    }
  };
}
