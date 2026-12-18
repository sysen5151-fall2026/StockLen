// Offline teaching fixture. Never deployed, never calls a real provider.
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { createMarketApi } from '../server/market-api.mjs';
import { universe } from '../website/research/universe.mjs';
const port=Number(process.env.PORT||8081);
const host='127.0.0.1';
const days=['2025-02-24','2025-02-25','2025-02-26','2025-02-27','2025-02-28','2025-03-03','2025-03-04','2025-03-05','2025-03-06'];
const price=(symbol,day)=>100+days.indexOf(day)*(symbol==='SPY'?1:2);
const news={id:'fixture-news',title:'Synthetic Apple issuer update',description:'Synthetic teaching article, not a market fact.',article_url:'https://example.com/fixture',published_utc:'2025-02-26T15:00:00Z',publisher:{name:'Synthetic fixture'},tickers:['AAPL']};
const api=createMarketApi(universe,async(url,options)=>{
 if(url.hostname==='generativelanguage.googleapis.com'){
   const evidence=JSON.parse(JSON.parse(options.body).contents[0].parts[0].text);
   const analysis='Synthetic explanation only. The supplied closing prices are illustrative. The underlying event date is unconfirmed.';
   const value=evidence.kind==='stock-period'?JSON.stringify({analysis,rankedNews:evidence.news.slice(0,1).map(x=>({id:x.id,reason:'Synthetic issuer article for demonstration only.'}))}):analysis;
   return Response.json({candidates:[{finishReason:'STOP',content:{parts:[{text:value}]}}]});
 }
 if(url.pathname.includes('/reference/news'))return Response.json({results:[news]});
 if(url.pathname.includes('/grouped/')){
   const day=url.pathname.split('/').at(-1);
   return Response.json({adjusted:true,results:days.includes(day)?['SPY',...universe.map(s=>s.ticker)].map(T=>({T:T.replace('-','.'),c:price(T,day),v:100})):[]});
 }
 const [,ticker,from,to]=url.pathname.match(/ticker\/([^/]+)\/range\/1\/day\/([^/]+)\/([^/]+)/)||[];
 return Response.json({adjusted:true,results:days.filter(d=>d>=from&&d<=to).map(d=>({t:Date.parse(d+'T15:00:00Z'),c:price(ticker,d)}))});
});
const assets=new Set(['index.html','research/dashboard.css','research/event-dashboard.mjs','research/event-ranking.mjs','research/market-csv.mjs','research/news-ai.mjs','research/request-context.mjs','research/universe.mjs']);
http.createServer(async(req,res)=>{
 try{
  const url=new URL(req.url,`http://${host}:${port}`);
  const body=['GET','HEAD'].includes(req.method)?undefined:Buffer.concat(await Array.fromAsync(req));
  const response=await api(new Request(url,{method:req.method,body,headers:req.headers}),{MASSIVE_API_KEY:'fixture',GEMINI_API_KEY:'fixture'},new Date('2025-03-10T20:00:00Z'));
  if(response){res.writeHead(response.status,Object.fromEntries(response.headers));res.end(Buffer.from(await response.arrayBuffer()));return;}
  const path=url.pathname==='/'?'index.html':url.pathname.slice(1);
  if(!assets.has(path)){res.writeHead(404);res.end();return;}
  let content=await readFile(new URL('../website/'+path,import.meta.url),'utf8');
  if(path==='index.html')content=content.replace(/<body[^>]*>/,m=>m+'<p role="status" style="background:#ffc;padding:12px;color:#222">OFFLINE SYNTHETIC FIXTURE — not real market prices, news or Gemini output. Use February 24–28, 2025.</p>');
  res.writeHead(200,{'Content-Type':path.endsWith('.html')?'text/html':path.endsWith('.css')?'text/css':'text/javascript'});res.end(content);
 }catch(e){res.writeHead(500);res.end('Fixture service error');}
}).listen(port,host,()=>console.log(`Synthetic fixture: http://${host}:${port}`));
