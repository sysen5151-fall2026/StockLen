import assert from 'node:assert/strict';
import test from 'node:test';
import { createMarketApi } from '../server/market-api.mjs';
import { universe } from '../website/research/universe.mjs';
import { hydrateSessions, rankReaction } from '../website/research/event-ranking.mjs';

const env = { MASSIVE_API_KEY: 'test-only' };
const browserRequest = (route, params) => new Request('https://stocklens.example/api/' + route + '?' + new URLSearchParams(params));
test('historical news search supports ticker filters, Eastern dates, safe source links and pages', async () => {
  const calls = [];
  const api = createMarketApi(universe, async (url, options) => {
    calls.push(url);
    assert.equal(url.hostname, 'api.massive.com');
    assert.equal(options.headers.Authorization, 'Bearer test-only');
    assert.equal(options.redirect, 'manual');
    const result = {
      id: 'id', article_url: 'https://example.com/report', title: 'Issuer results',
      insights: [
        { ticker: 'BRK.B', sentiment: 'positive', sentiment_reasoning: 'Earnings increased.' },
        { ticker: 'ABBV', sentiment: 'unexpected', sentiment_reasoning: 'Malformed.' },
      ],
      publisher: { name: 'Publisher' }, published_utc: '2025-03-09T05:00:00Z',
    };
    return Response.json({
      results: [result, { ...result, id: 'wrong-day', published_utc: '2025-03-10T04:00:00Z' },
        { ...result, id: 'unsafe-link', article_url: 'javascript:alert(1)' }],
      next_url: 'https://api.massive.com/v2/reference/news?cursor=page-two',
    });
  });
  const request = browserRequest('news', { date: '2025-03-09', ticker: 'BRK-B' });
  const response = await api(request, env);
  const data = await response.json();
  assert.equal(response.status, 200);
  assert.equal(data.articles.length, 1);
  assert.deepEqual(data.articles[0].insights, {'BRK-B': { sentiment: 'positive', reasoning: 'Earnings increased.' }});
  assert.equal(data.cursor, 'page-two');
  assert.equal(calls[0].searchParams.get('ticker'), 'BRK.B');
  assert.equal(calls[0].searchParams.get('published_utc.gte'), '2025-03-09T05:00:00.000Z');
  assert.equal(calls[0].searchParams.get('published_utc.lt'), '2025-03-10T04:00:00.000Z');
  const keywordMatch = await api(browserRequest('news', { date: '2025-03-09', keyword: 'ISSUER results' }), env);
  assert.equal((await keywordMatch.json()).articles.length, 1);
  assert.equal(calls.at(-1).searchParams.get('limit'), '200');
  const keywordMiss = await api(browserRequest('news', { date: '2025-03-09', keyword: 'unrelated' }), env);
  assert.deepEqual((await keywordMiss.json()).articles, []);
  const second = browserRequest('news', { date: '2025-03-09', cursor: data.cursor });
  await api(second, env);
  assert.equal(calls.at(-1).searchParams.get('cursor'), 'page-two');
  assert.equal((await api(request, {})).status, 503);
});

test('data routes compare 1, 2, 99, and 100 selected tickers and omit unselected prices', async () => {
  const eligible = ['SPY', ...universe.map(stock => stock.ticker.replace('-', '.')), 'UNRELATED'];
  const requested = [];
  const api = createMarketApi(universe, async url => {
    const date = url.pathname.split('/').at(-1);
    requested.push(date);
    const before = date === '2025-02-25';
    return Response.json({
      adjusted: true,
      results: eligible.map(ticker => ({ T: ticker, c: before ? 100 : ticker === 'SPY' ? 101 : 103, v: 30 })),
    });
  });
  for (const count of [1, 2, 99, 100]) {
    const selected = universe.slice(0, count);
    const response = await api(browserRequest('market-window', {
      date: '2025-02-26', horizon: 1, symbols: selected.map(stock => stock.ticker).join(','),
    }), env, new Date('2025-03-10T20:00:00Z'));
    assert.equal(response.status, 200);
    const data = await response.json();
    assert.deepEqual(data.sessions.map(session => session.day), ['2025-02-25', '2025-02-27']);
    const market = hydrateSessions(data.sessions);
    assert.equal(market.size, count + 1);
    const rankings = rankReaction(selected, market, '2025-02-26', 1);
    assert.equal(rankings.covered.length, count);
    assert.ok(rankings.covered.every(stock => Math.abs(stock.relative - .02) < 1e-10));
  }
  const invalid = await api(browserRequest('market-window', { date: '2025-02-26', horizon: 1, symbols: '' }), env);
  assert.equal(invalid.status, 400);
  assert.equal(requested.length, 2);
});

test('article evidence is joined to selected tickers and never fills missing sentiment', async () => {
  const { compareNewsEvidence } = await import('../website/research/news-ai.mjs');
  const article = { tickers: ['BRK.B'], insights: { 'BRK-B': { sentiment: 'positive', reasoning: 'Earnings increased.' } } };
  const ranking = { covered: [{ ticker: 'NVDA', relative: -.05 }, { ticker: 'BRK-B', relative: -.02 }] };
  const rows = compareNewsEvidence(article, ['BRK-B', 'AAPL', 'NVDA'], ranking);
  assert.deepEqual(rows.map(row => row.ticker), ['NVDA', 'BRK-B', 'AAPL']);
  assert.equal(rows[0].insight, null);
  assert.equal(rows[0].reaction.relative, -.05);
  assert.equal(rows[1].mentioned, true);
  assert.equal(rows[1].insight.sentiment, 'positive');
  assert.equal(rows[2].reaction, null);
});

test('keyword-first search defaults to seven Eastern dates and recognizes company ticker aliases', async () => {
  let params;
  const api = createMarketApi(universe, async url => {
    params = url.searchParams;
    return Response.json({ results: [
      { id: 'tagged', title: 'Chip earnings preview', tickers: ['NVDA'],
        published_utc: '2026-11-20T15:00:00Z', article_url: 'https://example.com/tagged' },
      { id: 'title', title: 'Nvidia earnings', tickers: ['NVDA'],
        published_utc: '2026-11-19T15:00:00Z', article_url: 'https://example.com/title' },
    ] });
  });
  const result = await api(browserRequest('news', { keyword: 'Nvidia' }), env, new Date('2026-11-23T15:00:00Z'));
  assert.equal(params.get('published_utc.gte'), '2026-11-17T05:00:00.000Z');
  assert.equal(params.get('published_utc.lt'), '2026-11-24T05:00:00.000Z');
  assert.equal(params.get('ticker'), 'NVDA');
  assert.deepEqual((await result.json()).articles.map(item => item.id), ['title', 'tagged']);
});

test('evidence explanation stays useful when sentiment or market data is missing', async () => {
  const { explainAvailableEvidence } = await import('../website/research/news-ai.mjs');
  const withoutData = explainAvailableEvidence({}, [{ticker: 'NVDA', mentioned: false}], null).join(' ');
  assert.match(withoutData, /did not supply a summary/);
  assert.match(withoutData, /sentiment is unavailable/);
  assert.match(withoutData, /when price comparison results are available/);

  const completed = explainAvailableEvidence({ description: 'Earnings release.' }, [
    { ticker: 'NVDA', mentioned: true, insight: { sentiment: 'negative' } },
  ], { covered: [{ ticker: 'NVDA', relative: -.03 }], missing: ['AAPL'] }).join(' ');
  assert.match(completed, /NVDA: negative/);
  assert.match(completed, /3.00 percentage points below SPY/);
  assert.match(completed, /missing for 1/);
  assert.match(completed, /do not establish/);
});

test('news forecast abstains without sentiment and evaluates later relative returns separately', async () => {
  const { predictNewsOutlook, compareOutlookWithActual } = await import('../website/research/news-ai.mjs');
  const forecasts = predictNewsOutlook({ tickers: ['NVDA'], insights: { NVDA: { sentiment: 'positive' } } },
    [{ ticker: 'NVDA' }, { ticker: 'AAPL' }]);
  assert.equal(forecasts.find(row => row.ticker === 'NVDA').outlook, 'outperformance');
  assert.equal(forecasts.find(row => row.ticker === 'AAPL').outlook, 'insufficient');
  const checked = compareOutlookWithActual(forecasts, { covered: [
    { ticker: 'NVDA', relative: -.04, priceReturn: .01 },
    { ticker: 'AAPL', relative: .02, priceReturn: .07 },
  ] });
  assert.match(checked[0].explanation, /different directions/);
  assert.equal(checked[0].assessment, 'Different direction');
  assert.equal(checked[1].assessment, 'No directional call');
});

test('on-device outlook accepts only selected linked tickers and exact source quotes', async () => {
  const { refineNewsOutlook } = await import('../website/research/news-ai.mjs');
  const source = { description: 'Nvidia postponed a planned accelerator release.', tickers: ['NVDA'] };
  const inputs = [{ ticker: 'NVDA', name: 'Nvidia', outlook: 'insufficient' }, { ticker: 'AAPL', name: 'Apple', outlook: 'insufficient' }];
  const model = { create: async () => ({
    destroy() {},
    prompt: async () => JSON.stringify([
      { ticker: 'NVDA', outlook: 'underperformance', quote: 'postponed a planned accelerator release' },
      { ticker: 'AAPL', outlook: 'outperformance', quote: 'postponed a planned accelerator release' },
    ]),
  }) };
  const result = await refineNewsOutlook(model, source, inputs, 1);
  assert.equal(result[0].outlook, 'underperformance');
  assert.equal(result[1].outlook, 'insufficient');
});

test('news relevance connects industry news without inventing a directional forecast', async () => {
  const { predictNewsOutlook } = await import('../website/research/news-ai.mjs');
  const stocks = ['AAPL', 'NVDA', 'AMD', 'AMAT', 'MSFT'].map(ticker => ({ ticker }));
  const article = { title: 'Demand for AI chips rises', description: 'Analysts report data-center expansion.', tickers: ['NVDA'] };
  const rows = predictNewsOutlook(article, stocks);
  assert.equal(rows[0].ticker, 'NVDA');
  assert.equal(rows[0].relevance, 'Provider-linked');
  for (const ticker of ['AMD', 'AMAT', 'MSFT']) {
    const row = rows.find(item => item.ticker === ticker);
    assert.equal(row.relevance, 'Possible indirect link');
    assert.equal(row.outlook, 'insufficient');
    assert.match(row.explanation, /“(?:AI chips|data-center expansion)”/);
  }
  assert.equal(rows.find(row => row.ticker === 'AAPL').relevance, 'Insufficient evidence');
  const founderNews = { title: 'Nvidia founder announces departure', tickers: ['NVDA'] };
  assert.equal(predictNewsOutlook(founderNews, stocks).find(row => row.ticker === 'AMD').relevance, 'Insufficient evidence');
});

test('stock-first history uses Eastern dates and rejects invalid ranges', async () => {
  const now = new Date('2025-03-10T20:00:00Z');
  const api = createMarketApi(universe, async url => {
    assert.match(url.pathname, /ticker\/AAPL\/range\/1\/day\/2025-03-09\/2025-03-10$/);
    assert.equal(url.searchParams.get('adjusted'), 'true');
    return Response.json({results:[
      {t:Date.parse('2025-03-09T03:00:00Z'), c:90},
      {t:Date.parse('2025-03-10T04:00:00Z'), c:100},
    ]});
  });
  const valid = await api(browserRequest('history', {ticker:'AAPL',from:'2025-03-09',to:'2025-03-10'}),env,now);
  assert.deepEqual(await valid.json(), {bars:[{day:'2025-03-10',close:100}]});
  const invalid = await api(browserRequest('history', {ticker:'AAPL',from:'2025-03-09',to:'2025-03-11'}),env,now);
  assert.equal(invalid.status, 400);
});

test('market data reuses successful requests and honors provider cooldown', async () => {
  let calls = 0;
  const api = createMarketApi(universe, async url => {
    calls += 1;
    if (url.pathname.includes('/NVDA/')) {
      return Response.json({}, { status:429, headers:{ 'Retry-After':'45' } });
    }
    return Response.json({results:[]});
  });
  const now = new Date('2026-11-29T00:00:00Z');
  const history = ticker => api(browserRequest('history', {ticker,from:'2026-11-01',to:'2026-11-07'}), env, now);
  await Promise.all([history('AAPL'), history('AAPL')]);
  assert.equal(calls, 1);
  const limited = await history('NVDA');
  assert.equal(limited.status, 429);
  assert.equal(limited.headers.get('Retry-After'), '45');
  assert.equal((await history('MSFT')).status, 429);
  assert.equal((await history('AAPL')).status, 200);
  assert.equal(calls, 2);
});

test('AI-02 contains well-formed but incorrect generated output while preserving submitted evidence', async () => {
  const evidence = {kind:'stock-period', ticker:'AAPL', closes:[{day:'2026-11-01',close:100},{day:'2026-11-02',close:101}], periodReturn:'1.00%', dailyMoves:[{day:'2026-11-02',return:'1.00%'}], news:[{id:0,title:'Issuer update'}]};
  const serialized = JSON.stringify(evidence);
  const call = async (analysis, reason='The article may help explain the move.', id=0) => {
    const api = createMarketApi(universe, async url => {
      assert.equal(url.hostname,'generativelanguage.googleapis.com');
      assert.equal(url.pathname,'/v1beta/models/gemini-3.5-flash-lite:generateContent');
      return Response.json({candidates:[{finishReason:'STOP',content:{parts:[{text:JSON.stringify({analysis,rankedNews:[{id,reason}]})}]}}]});
    });
    return api(new Request('https://stocklens.example/api/event-analysis',{method:'POST', body:serialized}), {GEMINI_API_KEY:'test-only', GEMINI_MODEL:'unapproved-model'});
  };
  const wrong = await call('The stock rose 900 percent and the article caused it.');
  assert.equal(wrong.status,502);
  assert.equal((await wrong.json()).code,'unverified_ai_output');
  assert.equal((await call('The stock rose 1.00%.','The article caused the stock price rise.')).status,502);
  assert.equal((await call('The stock rose 1.00%.','The stock rose 900%.')).status,502);
  assert.equal((await call('The stock rose 1.00%.','Possible relevance.',999)).status,502);
  const correct = await call('The stock rose 1.00%.');
  assert.equal(correct.status,200);
  assert.equal((await correct.json()).analysis,'The stock rose 1.00%.');
  assert.equal(JSON.stringify(evidence),serialized);
});


test('DR-06 / SYS-F-03: matched SPY returns agree with an independent reference over 60 cases', () => {
  const dates = ['2025-01-06','2025-01-07','2025-01-08','2025-01-09','2025-01-10','2025-01-13','2025-01-14'];
  const stocks = [{ticker:'AAPL'}, {ticker:'MSFT'}, {ticker:'NVDA'}];
  let maxError = 0;
  for (let i = 0; i < 60; i++) {
    const window = [1,3,5][i % 3];
    const starts = { SPY: 100, AAPL: 80, MSFT: 120, NVDA: 200 };
    const moves = { SPY: i % 7 - 3, AAPL: i % 11 - 5, MSFT: 7 - i % 13, NVDA: i % 17 - 8 };
    const sessions = dates.map((day, j) => ({day, stocks:Object.keys(starts).map(ticker=>({
      ticker, close: starts[ticker] + moves[ticker] * j
    }))}));
    const result = rankReaction(stocks, hydrateSessions(sessions), '2025-01-07', window);
    // The event date itself is excluded; the baseline and selected post-event close are matched.
    assert.equal(result.before, dates[0]);
    assert.equal(result.after, dates[window+1]);
    const expected = stocks.map(({ticker})=>({ticker, relative:
      moves[ticker]*(window+1)/starts[ticker] - moves.SPY*(window+1)/starts.SPY
    }));
    for (const row of result.covered) {
      const ref = expected.find(x=>x.ticker===row.ticker);
      maxError = Math.max(maxError, Math.abs(row.relative-ref.relative));
      assert.ok(Math.abs(row.relative-ref.relative)<1e-12);
    }
    assert.equal(result.covered.length, 3);
    assert.ok(result.covered.every((row,j,a)=>j===0||a[j-1].magnitude>=row.magnitude));
    assert.ok(Math.abs(result.benchmarkReturn - moves.SPY*(window+1)/starts.SPY)<1e-12);
  }
  console.log('Matched-return reference: 60 cases; maximum absolute error:', maxError);
});

test('DR-04 / DR-06: incomplete matched windows are reported and not silently filled', () => {
  const market = hydrateSessions([
    {day:'2025-01-06',stocks:[{ticker:'SPY',close:100},{ticker:'AAPL',close:50},{ticker:'MSFT',close:80}]},
    {day:'2025-01-08',stocks:[{ticker:'SPY',close:101},{ticker:'AAPL',close:55}]},
  ]);
  const result = rankReaction([{ticker:'AAPL'},{ticker:'MSFT'}],market,'2025-01-07',1);
  assert.deepEqual(result.covered.map(x=>x.ticker),['AAPL']);
  assert.deepEqual(result.missing.map(x=>x.ticker),['MSFT']);
  assert.throws(()=>rankReaction([{ticker:'AAPL'}],market,'2025-01-07',3),/do not cover/);
  assert.throws(()=>rankReaction([{ticker:'AAPL'}],new Map(),'2025-01-07',1),/SPY data are required/);
  assert.throws(()=>rankReaction([{ticker:'AAPL'}],market,'2025-01-07',2),/supported reaction window/);
});

test('D-02 / SYS-IN-02: explicitly unadjusted history is rejected rather than reported as adjusted evidence', async () => {
  const api = createMarketApi(universe, async () => Response.json({adjusted:false,results:[{t:Date.parse('2025-02-25T15:00:00Z'),c:100}]}));
  const response = await api(browserRequest('history',{ticker:'AAPL',from:'2025-02-25',to:'2025-02-27'}),env,new Date('2025-03-10T20:00:00Z'));
  assert.equal(response.status,502);
});

test('D-05 / SWR-03: event and period allowlists strip unknown and wrong-type nested fields before AI', async () => {
  const event = {
    article:{title:'Issuer update',summary:'Reported earnings',publishedAt:'2025-02-26T15:00:00Z',source:'Fixture',url:'https://example.com/article',linkedTickers:['AAPL'],
      stockInsights:{AAPL:{sentiment:'positive',reasoning:'Reported earnings',unknown:'SENTINEL'},'bad key':{sentiment:'positive',reasoning:'SENTINEL'}},unknown:'SENTINEL'},
    dates:{articlePublicationDate:'2025-02-26',analysisAnchorDate:'2025-02-26',anchorSource:'article_publication',verifiedUnderlyingEventDate:null,unknown:'SENTINEL'},
    from:'2025-02-25',to:'2025-02-27',spyReturn:'1.00%',
    stocks:[{ticker:'AAPL',sector:'Technology',full:'2.00%',relativeToSPY:'1.00 pp',unknown:'900%'}],missing:[],unknown:'SENTINEL'
  };
  const outbound=[];
  let output='The stock rose 2.00%.';
  const api=createMarketApi(universe,async(url,options)=>{
    const e=JSON.parse(JSON.parse(options.body).contents[0].parts[0].text);outbound.push(e);
    const text=e.kind==='stock-period'?JSON.stringify({analysis:'The stock rose 1.00%.',rankedNews:[{id:0,reason:'Possible relevance.'}]}):output;
    return Response.json({candidates:[{finishReason:'STOP',content:{parts:[{text}]}}]});
  });
  const post=e=>api(new Request('https://stocklens.example/api/event-analysis',{method:'POST',body:JSON.stringify(e)}),{GEMINI_API_KEY:'test-only'});
  assert.equal((await post(event)).status,200);
  assert.equal(JSON.stringify(outbound[0]).includes('SENTINEL'),false);
  assert.equal(JSON.stringify(outbound[0]).includes('900%'),false);
  assert.equal(outbound[0].article.stockInsights.AAPL.reasoning,'Reported earnings');
  assert.equal(outbound[0].dates.verifiedUnderlyingEventDate,null);
  assert.equal(outbound[0].stocks[0].relativeToSPY,'1.00 pp');
  output='The stock rose 900%.';
  assert.equal((await post(event)).status,502);
  const malformed={...event,article:{title:{unknown:'SENTINEL'}}};
  const count=outbound.length;
  assert.equal((await post(malformed)).status,400);
  assert.equal(outbound.length,count);
  const period={kind:'stock-period',ticker:'AAPL',closes:[{day:'2025-02-24',close:100,unknown:'SENTINEL'},{day:'2025-02-25',close:101}],periodReturn:'1.00%',
    news:[{id:0,title:'Issuer update',unknown:'SENTINEL'}],references:[{ticker:'SPY',bars:[{day:'2025-02-24',close:100,unknown:'SENTINEL'}],unknown:'SENTINEL'}],unknown:'SENTINEL'};
  assert.equal((await post(period)).status,200);
  assert.equal(JSON.stringify(outbound.at(-1)).includes('SENTINEL'),false);
  assert.equal(outbound.at(-1).news[0].id,0);
  assert.equal((await post({...period,news:[{title:'No ID'}]})).status,400);
});

test('D-06 / SWR-04: shared bounded AI guard rejects local false quantities and causal claims', async()=>{
  const {containedAnalysis,projectAiEvidence}=await import('../website/research/news-ai.mjs');
  const evidence=projectAiEvidence({article:{title:'Synthetic'},stocks:[{ticker:'AAPL',full:'1.00%',relativeToSPY:'0.50 pp',unknown:'900%'}],spyReturn:'0.50%'});
  for(const wrong of ['The stock rose 900%.','This article caused the stock price rise.','The stock rose 1.00 percentage points.',''])assert.equal(containedAnalysis(wrong,evidence),false);
  assert.equal(containedAnalysis('The stock rose 1.00%. It returned 0.50 percentage points more than SPY.',evidence),true);
  const rounded = projectAiEvidence({stocks:[{ticker:'AAPL',full:'1.99%',relativeToSPY:'1.34 pp'}],spyReturn:'0.65%'});
  assert.equal(containedAnalysis('The stock gained about 2%. It beat SPY by 1.3 percentage points.',rounded),true);
  assert.equal(containedAnalysis('The stock gained about 3%.',rounded),false);
  assert.equal(containedAnalysis('The stock gained 2.0 percentage points.',rounded),false);
});

test('D-07 / SYS-IN-02: history omits weekend bars and preserves Eastern session dates', async () => {
  const now = new Date('2026-12-08T03:00:00Z');
  const api = createMarketApi(universe, async url => {
    assert.match(url.pathname, /range\/1\/day\/2026-12-01\/2026-12-07$/);
    return Response.json({adjusted:true,results:[
      {t:Date.parse('2026-12-04T05:00:00Z'),c:100},
      {t:Date.parse('2026-12-05T05:00:00Z'),c:999},
      {t:Date.parse('2026-12-07T00:00:00Z'),c:998},
      {t:Date.parse('2026-12-07T05:00:00Z'),c:102}
    ]});
  });
  const response = await api(browserRequest('history',{ticker:'AAPL',from:'2026-12-01',to:'2026-12-07'}),env,now);
  assert.equal(response.status,200);
  assert.deepEqual(await response.json(),{bars:[{day:'2026-12-04',close:100},{day:'2026-12-07',close:102}]});
});
