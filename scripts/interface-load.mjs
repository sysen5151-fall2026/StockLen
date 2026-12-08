import assert from 'node:assert/strict';
import { performance } from 'node:perf_hooks';
import { createMarketApi } from '../server/market-api.mjs';
import { universe } from '../website/research/universe.mjs';
import { hydrateSessions, rankReaction } from '../website/research/event-ranking.mjs';
const now = new Date('2025-03-10T20:00:00Z');
const env = { MASSIVE_API_KEY:'fixture', GEMINI_API_KEY:'fixture' };
const symbols = universe.map(s=>s.ticker);
const articles = Array.from({length:200},(_,i)=>({id:String(i),title:'Issuer update '+i,article_url:'https://example.com/'+i,published_utc:'2025-02-26T15:00:00Z',publisher:{name:'Fixture'},tickers:['AAPL']}));
let vendorCalls=0;
const api = createMarketApi(universe, async url=>{
  vendorCalls++;
  if(url.hostname==='generativelanguage.googleapis.com')return Response.json({candidates:[{finishReason:'STOP',content:{parts:[{text:JSON.stringify({analysis:'The stock rose 1.00%.',rankedNews:[{id:'0',reason:'An issuer update may help explain the move.'}]})}]}}]});
  if(url.pathname.includes('/reference/news'))return Response.json({results:articles});
  if(url.pathname.includes('/grouped/'))return Response.json({adjusted:true,results:['SPY',...symbols].map(T=>({T:T.replace('-','.'),c:url.pathname.endsWith('2025-02-25')?100:101,v:200}))});
  return Response.json({results:[{t:Date.parse('2025-02-25T15:00:00Z'),c:100},{t:Date.parse('2025-02-27T15:00:00Z'),c:101}]});
});
const req=(route,p)=>new Request('https://stocklens.example/api/'+route+'?'+new URLSearchParams(p));
const cases=[
  ['news-200',()=>req('news',{date:'2025-02-26',keyword:'Issuer'}),x=>assert.equal(x.articles.length,200)],
  ['window-100',()=>req('market-window',{date:'2025-02-26',horizon:1,symbols:symbols.join(',')}),x=>{assert.equal(x.sessions[0].stocks.length,101);assert.equal(rankReaction(universe,hydrateSessions(x.sessions),'2025-02-26',1).covered.length,100)}],
  ['history',()=>req('history',{ticker:'AAPL',from:'2025-02-25',to:'2025-02-27'}),x=>assert.equal(x.bars.length,2)],
  ['ai-200',()=>new Request('https://stocklens.example/api/event-analysis',{method:'POST',body:JSON.stringify({kind:'stock-period',ticker:'AAPL',closes:[{day:'2025-02-25',close:100},{day:'2025-02-27',close:101}],periodReturn:'1.00%',dailyMoves:[],news:articles.map(a=>({id:a.id,title:a.title}))})}),x=>assert.equal(x.rankedNews[0].id,'0')]
];
for(const [name,request,check] of cases){
  const times=[];let failures=0;let bytes=0;const before=vendorCalls;
  for(let i=0;i<6;i++)await Promise.all(Array.from({length:10},async()=>{
    const start=performance.now();
    try{const res=await api(request(),env,now);assert.equal(res.status,200);const raw=await res.text();check(JSON.parse(raw));bytes=Math.max(bytes,Buffer.byteLength(raw));}catch(e){failures++;console.error(name,e.message);}
    times.push(performance.now()-start);
  }));
  times.sort((a,b)=>a-b);
  console.log(JSON.stringify({interface:name,trials:60,concurrency:10,failures,median_ms:+((times[29]+times[30])/2).toFixed(3),p95_ms:+times[56].toFixed(3),max_response_bytes:bytes,fixture_provider_calls:vendorCalls-before}));
  assert.equal(failures,0);
}
