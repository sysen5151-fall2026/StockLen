// SYSEN 5151 supplemental verification. No live providers or credentials.
// IO.10/IF.01: request association; IO.05/09: boundary/error behavior;
// IO.06: no-key operational status. Diagnostic gaps are not acceptance passes.
import assert from 'node:assert/strict';
import { createMarketApi } from '../server/market-api.mjs';
import { universe } from '../website/research/universe.mjs';
const now = new Date('2025-03-10T20:00:00Z');
const env = {MASSIVE_API_KEY:'synthetic-only', GEMINI_API_KEY:'synthetic-only'};
const origin = 'https://stocklens.example';
const get = (route,params={}) => new Request(origin+'/api/'+route+'?'+new URLSearchParams(params));
const post = (obj,headers={}) => new Request(origin+'/api/event-analysis',{method:'POST',headers,body:JSON.stringify(obj)});
const period = {kind:'stock-period',ticker:'AAPL',from:'2025-02-24',to:'2025-02-25',
  closes:[{day:'2025-02-24',close:100},{day:'2025-02-25',close:101}],periodReturn:'1.00%',dailyMoves:[{day:'2025-02-25',return:'1.00%'}],references:[],news:[{id:0,title:'Synthetic issuer update'}],newsAvailable:true};
const responseFor = text => Response.json({candidates:[{finishReason:'STOP',content:{parts:[{text}]}}]});
const good = JSON.stringify({analysis:'The stock rose 1.00%.',rankedNews:[{id:0,reason:'Possible relevance.'}]});
const rows = [];
function record(id,status,details){rows.push({id,status,details});}
// Reorder provider completion while preserving URL-specific payloads.
let calls = 0;
const api = createMarketApi(universe,async(url,opts)=>{
  calls++;
  assert.equal(url.hostname,'api.massive.com');
  assert.equal(opts.headers.Authorization,'Bearer synthetic-only');
  const [,ticker,from,to]=url.pathname.match(/ticker\/([^/]+)\/range\/1\/day\/([^/]+)\/([^/]+)/)||[];
  const isA=ticker==='AAPL';
  await new Promise(r=>setTimeout(r,isA?12:2));
  return Response.json({adjusted:true,results:[{t:Date.parse(from+'T15:00:00Z'),c:isA?101:202},{t:Date.parse(to+'T15:00:00Z'),c:isA?103:207}]});
});
for(let round=0;round<10;round++){
 const a={ticker:'AAPL',from:'2025-02-24',to:'2025-02-25'}, b={ticker:'MSFT',from:'2025-02-26',to:'2025-02-27'};
 const responses=await Promise.all([api(get('history',a),env,now),api(get('history',b),env,now)]);
 for(const [i,r] of responses.entries()){
  assert.equal(r.status,200);
  assert.deepEqual((await r.json()).bars,i===0?[{day:a.from,close:101},{day:a.to,close:103}]:[{day:b.from,close:202},{day:b.to,close:207}]);
 }
}
record('IV-10A','PASS','20 interleaved history responses; distinct tickers/date ranges/values retained; '+calls+' upstream fixture calls with cache reuse');
// Market window grouped-provider cache is shared, but projection must be request-specific.
const grouped=createMarketApi(universe,async url=>{
 await new Promise(r=>setTimeout(r,3));
 return Response.json({adjusted:true,results:[{T:'SPY',c:100,v:50},{T:'AAPL',c:101,v:100},{T:'MSFT',c:202,v:200},{T:'NVDA',c:303,v:300}]});
});
for(let round=0;round<10;round++){
 const [a,b]=await Promise.all([
 grouped(get('market-window',{date:'2025-02-26',horizon:'1',symbols:'AAPL'}),env,now),
 grouped(get('market-window',{date:'2025-02-26',horizon:'1',symbols:'MSFT,NVDA'}),env,now)]);
 for(const [r,expected] of [[a,['AAPL','SPY']],[b,['MSFT','NVDA','SPY']]]){
  assert.equal(r.status,200);const v=await r.json();
  assert.deepEqual(v.sessions.map(x=>x.day),['2025-02-25','2025-02-27']);
  for(const s of v.sessions)assert.deepEqual(s.stocks.map(x=>x.ticker).sort(),expected);
 }
}
record('IV-10B','PASS','20 concurrent grouped-window responses; scopes did not leak between 1- and 2-stock selections');
let outbound;
const ai=createMarketApi(universe,async(url,options)=>{
 assert.equal(url.hostname,'generativelanguage.googleapis.com');assert.equal(options.headers['x-goog-api-key'],'synthetic-only');
 outbound=JSON.parse(JSON.parse(options.body).contents[0].parts[0].text);
 return responseFor(good);
});
assert.equal((await ai(post(period),env,now)).status,200);
assert.deepEqual(outbound,period);
record('IV-05A','PASS','Expected period fixture transmitted unchanged to mocked Gemini; server-side header and host confirmed');
const unapproved={...period,syntheticUnapprovedField:'NOT-A-SECRET',
  closes:period.closes.map(b=>({...b,unknown:'SENTINEL'})),
  news:period.news.map(n=>({...n,unknown:'SENTINEL'})),
  references:[{ticker:'SPY',bars:[{day:'2025-02-24',close:100,unknown:'SENTINEL'}],unknown:'SENTINEL'}]};
assert.equal((await ai(post(unapproved),env,now)).status,200);
assert.equal(Object.hasOwn(outbound,'syntheticUnapprovedField'),false);
assert.equal(JSON.stringify(outbound).includes('SENTINEL'),false);
assert.deepEqual(outbound.closes,period.closes);
assert.deepEqual(outbound.news,period.news);
assert.deepEqual(outbound.references,[{ticker:'SPY',bars:[{day:'2025-02-24',close:100}]}]);
record('IV-05B','PASS','Unknown top-level, nested bar, news and reference fields stripped; valid evidence retained');
for(const [name,req,e,expected] of [
 ['cross-origin',post(period,{'Origin':'https://other.example'}),env,403],
 ['wrong method',get('event-analysis'),env,405],
 ['unknown ticker',post({...period,ticker:'INVALID'}),env,400],
 ['excessive body',post({...period,padding:'x'.repeat(180001)}),env,413],
 ['missing key',post(period),{},503]
]){
 let invoked=0;const guarded=createMarketApi(universe,async()=>{invoked++;return responseFor(good)});
 const r=await guarded(req,e,now);assert.equal(r.status,expected,name);assert.equal(invoked,0,name);
}
record('IV-05C','PASS','5 preflight errors returned 403/405/400/413/503 and invoked no provider');
for(const [upstream,expected] of [[429,429],[401,502],[500,502]]){
 const handler=createMarketApi(universe,async()=>Response.json({}, {status:upstream}));
 assert.equal((await handler(post(period),env,now)).status,expected);
}
record('IV-05D','PASS','Gemini simulated 429/401/500 mapped to 429/502/502');
let invoked=0;const noKey=createMarketApi(universe,async()=>{invoked++;throw Error('unexpected provider call')});
for(const req of [get('news',{date:'2025-02-26'}),get('history',{ticker:'AAPL',from:'2025-02-24',to:'2025-02-25'}),get('market-window',{date:'2025-02-26',horizon:'1',symbols:'AAPL'}),post(period)]){
 assert.equal((await noKey(req,{},now)).status,503);
}
assert.equal(invoked,0);
record('IV-06A','PASS','All four routes returned 503 without keys; no supplier requests');
record('IV-06B','OPEN','HTTP errors are operational evidence only; dedicated maintainer status channel not implemented');
console.log(JSON.stringify({scope:'controlled synthetic providers, no network egress',node:process.version,records:rows},null,2));
