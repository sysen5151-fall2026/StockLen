import assert from 'node:assert/strict';
import { performance } from 'node:perf_hooks';
import { setTimeout as sleep } from 'node:timers/promises';
import { createMarketApi } from '../server/market-api.mjs';
import { universe } from '../website/research/universe.mjs';
import { hydrateSessions, rankReaction } from '../website/research/event-ranking.mjs';
const now=new Date('2025-03-10T20:00:00Z');
const env={MASSIVE_API_KEY:'fixture',GEMINI_API_KEY:'fixture'};
const tickers=universe.map(s=>s.ticker);
const request=(route,p)=>new Request('https://stocklens.example/api/'+route+'?'+new URLSearchParams(p));
const post=body=>new Request('https://stocklens.example/api/event-analysis',{method:'POST',body:JSON.stringify(body)});
const scenarios=['news','market-window','history','event-analysis'];
const percentile=(sorted,p)=>sorted[Math.ceil(sorted.length*p)-1];
for(const name of scenarios){
  const times=[]; let calls=0,failures=0,bytes=0;
  for(const concurrency of [1,5,10]){
    const group=[];
    for(let batch=0;batch<10/concurrency;batch++){
      await Promise.all(Array.from({length:concurrency},async(_,i)=>{
        const n=group.length+i+concurrency*10+batch*concurrency;
        const size=[1,2,10,50,100][n%5];
        const selected=Array.from({length:size},(_,k)=>tickers[(k+n)%tickers.length]);
        const items=Array.from({length:200},(_,k)=>({id:String(k),title:'Issuer case '+n+' article '+k,article_url:'https://example.com/'+k,published_utc:'2025-02-26T15:00:00Z',publisher:{name:'Fixture'}}));
        const api=createMarketApi(universe,async(url)=>{
          calls++; await sleep(25);
          if(url.hostname==='generativelanguage.googleapis.com')return Response.json({candidates:[{finishReason:'STOP',content:{parts:[{text:JSON.stringify({analysis:'The stock rose 1.00%.',rankedNews:[{id:'0',reason:'Possible relevance.'}]})}]}}]});
          if(url.pathname.includes('/reference/news'))return Response.json({results:items});
          if(url.pathname.includes('/grouped/'))return Response.json({adjusted:true,results:['SPY',...tickers].map(T=>({T:T.replace('-','.'),c:url.pathname.endsWith('2025-02-25')?100:101,v:200}))});
          return Response.json({adjusted:true,results:[{t:Date.parse('2025-02-25T15:00:00Z'),c:100},{t:Date.parse('2025-02-27T15:00:00Z'),c:101}]});
        });
        let req,check;
        if(name==='news'){req=request(name,{date:'2025-02-26',keyword:'Issuer case '+n});check=d=>assert.equal(d.articles.length,200);}
        if(name==='market-window'){req=request(name,{date:'2025-02-26',horizon:1,symbols:selected.join(',')});check=d=>{assert.equal(d.sessions[0].stocks.length,size+1);assert.equal(rankReaction(selected.map(ticker=>({ticker})),hydrateSessions(d.sessions),'2025-02-26',1).covered.length,size);};}
        if(name==='history'){req=request(name,{ticker:tickers[n%100],from:'2025-02-25',to:'2025-02-27'});check=d=>assert.equal(d.bars.length,2);}
        if(name==='event-analysis'){req=post({kind:'stock-period',ticker:tickers[n%100],closes:[{day:'2025-02-25',close:100},{day:'2025-02-27',close:101}],periodReturn:'1.00%',dailyMoves:[],news:items.map(a=>({id:a.id,title:a.title}))});check=d=>assert.equal(d.rankedNews[0].id,'0');}
        const start=performance.now();
        try{const res=await api(req,env,now);assert.equal(res.status,200);const raw=await res.text();check(JSON.parse(raw));bytes=Math.max(bytes,Buffer.byteLength(raw));}catch(e){failures++;console.error(name,e.message);}
        const elapsed=performance.now()-start;times.push(elapsed);group.push(elapsed);
      }));
    }
    group.sort((a,b)=>a-b);
    console.log(JSON.stringify({route:name,concurrency,trials:group.length,p95_ms:+percentile(group,.95).toFixed(3)}));
  }
  times.sort((a,b)=>a-b);
  console.log(JSON.stringify({route:name,trials:times.length,failures,median_ms:+((times[14]+times[15])/2).toFixed(3),p95_ms:+percentile(times,.95).toFixed(3),max_response_bytes:bytes,fixture_provider_calls:calls}));
  assert.equal(failures,0);assert.equal(calls,name==='market-window'?60:30);
}
// Actual handler cooldown: first provider response is 429, second request is blocked,
// then one request after the specified one-second interval succeeds.
let calls=0; const throttle=createMarketApi(universe,async()=>{calls++;return calls===1?Response.json({}, {status:429,headers:{'Retry-After':'1'}}):Response.json({adjusted:true,results:[]});});
const hist=t=>request('history',{ticker:t,from:'2025-02-25',to:'2025-02-27'});
const first=await throttle(hist('AAPL'),env,now);assert.equal(first.status,429);assert.equal(first.headers.get('Retry-After'),'1');
const blocked=await throttle(hist('MSFT'),env,now);assert.equal(blocked.status,429);assert.equal(calls,1);
await sleep(1100);const recovered=await throttle(hist('MSFT'),env,now);assert.equal(recovered.status,200);assert.equal(calls,2);
console.log(JSON.stringify({cooldown:'passed',statuses:[first.status,blocked.status,recovered.status],fixture_provider_calls:calls}));
