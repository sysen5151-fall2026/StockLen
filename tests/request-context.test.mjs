import test from 'node:test';
import assert from 'node:assert/strict';
import {createMarketApi} from '../server/market-api.mjs';
import {universe} from '../website/research/universe.mjs';
import {configurationIdFor,newResearchContext,researchHeaders,readResearchContext,verifyResearchResponse,bindResearchResponse,sameResearchContext} from '../website/research/request-context.mjs';
import {hydrateSessions,rankReaction} from '../website/research/event-ranking.mjs';
const now = new Date('2025-03-10T20:00:00Z');
const env = {MASSIVE_API_KEY:'fixture', GEMINI_API_KEY:'fixture'};
const cfg = configurationIdFor(universe);
const context = (symbol='AAPL',date='2025-02-26',workflow='event') => newResearchContext(universe,{analysisDate:date,workflow,symbols:[symbol],horizon:1,from:'2025-02-24',to:date,articleId:'fixture'});
const req = (route,params,c,opts={}) => new Request('https://stocklens.example/api/'+route+'?'+new URLSearchParams(params),{...opts,headers:{...(c?researchHeaders(c):{}),...opts.headers}});
const days=['2025-02-24','2025-02-25','2025-02-26','2025-02-27','2025-02-28'];
const fixture = (calls) => createMarketApi(universe,async(url,opts)=>{
  const headers=new Headers(opts.headers);
  for(const h of Object.keys(researchHeaders(context()))) assert.equal(headers.has(h),false,'Internal metadata must stay internal');
  assert.doesNotMatch(url.href,/StockLens-Request-ID|StockLens-Configuration-ID/i);
  assert.doesNotMatch(opts.body??'',/requestId|configurationId/);
  calls.push(url.href);
  await new Promise(r=>setTimeout(r,3));
  if(url.hostname==='generativelanguage.googleapis.com') return Response.json({candidates:[{finishReason:'STOP',content:{parts:[{text:JSON.stringify({analysis:'The underlying event date is unconfirmed.',rankedNews:[]})}]}}]});
  if(url.pathname.includes('/grouped/')) {const d=url.pathname.split('/').at(-1);return Response.json({adjusted:true,results:days.includes(d)?['SPY','AAPL','MSFT'].map(T=>({T,c:100+days.indexOf(d),v:100})):[]});}
  if(url.pathname.includes('/reference/news')) return Response.json({results:[]});
  const [,ticker,from,to]=url.pathname.match(/ticker\/([^/]+)\/range\/1\/day\/([^/]+)\/([^/]+)/)||[];
  assert.ok(ticker);
  return Response.json({adjusted:true,results:days.filter(d=>d>=from&&d<=to).map(d=>({t:Date.parse(d+'T15:00:00Z'),c:ticker==='AAPL'?101:202}))});
});
test('V-115: accepted configuration identity is deterministic, changes with scope and is immutable',()=>{
  assert.equal(cfg,configurationIdFor([...universe].reverse()));
  assert.notEqual(cfg,configurationIdFor(universe.slice(0,99)));
  assert.notEqual(cfg,configurationIdFor(universe.map((s,i)=>i? s:{...s,name:'Changed'})));
  const a=context(),b=context(); assert.notEqual(a.requestId,b.requestId); assert.equal(a.configurationId,b.configurationId);
  assert.ok(Object.isFrozen(a));assert.ok(Object.isFrozen(a.symbols));
  assert.ok(sameResearchContext(readResearchContext(new Headers(researchHeaders(a)),cfg),a));
  assert.throws(()=>context('NOT-ELIGIBLE'));assert.throws(()=>context('AAPL','2025-02-31'));
});
test('V-IF-01 / V-115: 40 interleaved calls retain independent request IDs even on shared cached data',async()=>{
  const calls=[];const api=fixture(calls);
  const cases=Array.from({length:40},(_,i)=>{const symbol=i%2?'MSFT':'AAPL';const date=i%4<2?'2025-02-26':'2025-02-27';return {symbol,date,c:context(symbol,date),route:i%5===0?'market-window':i%5===1?'news':'history'};});
  assert.equal(new Set(cases.map(x=>x.c.requestId)).size,40);
  const results=await Promise.all(cases.map(async({symbol,date,c,route})=>{
    const params=route==='market-window'?{date,horizon:1,symbols:symbol}:route==='news'?{date,ticker:symbol}:{ticker:symbol,from:'2025-02-24',to:date};
    const response=await api(req(route,params,c),env,now);
    assert.equal(response.status,200);verifyResearchResponse(response,c);assert.equal(response.headers.get('Cache-Control'),'no-store');
    const data=await response.json();
    if(route==='history'){assert.ok(data.bars.length);assert.ok(data.bars.every(x=>x.close===(symbol==='AAPL'?101:202)&&x.day<=date));}
    if(route==='market-window')assert.ok(data.sessions.every(s=>s.stocks.every(s=>[symbol,'SPY'].includes(s.ticker))));
    if(route==='news') assert.deepEqual(data.articles,[]);
    return response.headers.get('X-StockLens-Request-ID');
  }));
  assert.equal(new Set(results).size,40);assert.ok(calls.length<40,'provider request cache/deduplication exercised');
});
test('V-IF-01 / V-SWR-05: partial, stale or mismatched context and tampered responses rejected',async()=>{
  const calls=[];const api=fixture(calls);const c=context();const params={ticker:'AAPL',from:'2025-02-24',to:'2025-02-26'};
  for(const headers of [{'X-StockLens-Configuration-ID':cfg},{...researchHeaders(c),'X-StockLens-Configuration-ID':'stale'},{...researchHeaders(c),'X-StockLens-Request-ID':'invalid'},{...researchHeaders(c),'X-StockLens-Analysis-Date':'2025-02-31'},{...researchHeaders(c),'X-StockLens-Analysis-Date':'2025-02-27'}]) {
    const r=await api(req('history',params,null,{headers}),env,now);assert.equal(r.status,400);
  }
  assert.equal(calls.length,0);
  for(const key of Object.keys(researchHeaders(c))) {const response=bindResearchResponse(Response.json({}),c);response.headers.set(key,'tampered');assert.throws(()=>verifyResearchResponse(response,c));}
  assert.throws(()=>verifyResearchResponse(Response.json({}),c));
  const error=await api(req('history',params,c),{},now);assert.equal(error.status,503);verifyResearchResponse(error,c);
  const legacy=await api(req('history',params,null),env,now);assert.equal(legacy.status,200);assert.equal(legacy.headers.has('X-StockLens-Request-ID'),false);
});
test('V-SWR-05: AI accepts matching date, rejects mismatch, preserves request metadata without sending IDs upstream',async()=>{
  const calls=[];const api=fixture(calls);const c=context('AAPL','2025-02-26','stock-period');
  const evidence={kind:'stock-period',ticker:'AAPL',from:'2025-02-24',to:'2025-02-26',closes:[{day:'2025-02-24',close:100},{day:'2025-02-26',close:101}],periodReturn:'1.00%',news:[]};
  const submit=(e,ctx)=>api(req('event-analysis',{},ctx,{method:'POST',body:JSON.stringify(e)}),env,now);
  const good=await submit(evidence,c);assert.equal(good.status,200);verifyResearchResponse(good,c);
  const bad=await submit({...evidence,to:'2025-02-27'},c);assert.equal(bad.status,400);verifyResearchResponse(bad,c);assert.equal(calls.length,1);
});
test('V-IF-01: rank accepts matching date, selected stock and event window, refuses crossed context',()=>{
  const c=context();const chosen=universe.filter(x=>x.ticker==='AAPL');const market=hydrateSessions(['2025-02-25','2025-02-27'].map((day,i)=>({day,stocks:['AAPL','SPY'].map(ticker=>({ticker,close:100+i}))})));
  assert.equal(rankReaction(chosen,market,c.analysisDate,1,c).requestContext,c);
  assert.throws(()=>rankReaction(chosen,market,'2025-02-25',1,c));
  assert.throws(()=>rankReaction(chosen,market,c.analysisDate,3,c));
  assert.throws(()=>rankReaction(chosen,market,c.analysisDate,1,context('MSFT')));
});
