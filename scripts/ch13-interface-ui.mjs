// Executes the current product UI module with a minimal DOM/event harness.
// This is a deterministic UI logic test, not real browser rendering/timing.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createMarketApi} from '../server/market-api.mjs';
import {universe} from '../website/research/universe.mjs';
import {configurationIdFor,readResearchContext,verifyResearchResponse,sameResearchContext} from '../website/research/request-context.mjs';
class E {
 constructor(tag='div'){this.tagName=tag;this.children=[];this.attrs={};this.events={};this.value='';this.hidden=false;this._text='';this.className='';this.classList={contains:x=>this.className.split(' ').includes(x)};}
 get textContent(){return this._text+this.children.map(c=>typeof c==='string'?c:c.textContent).join(' ')}
 set textContent(s){this._text=String(s??'');this.children=[]}
 append(...c){for(const x of c){if(typeof x!=='string')x.parentElement=this;this.children.push(x)}}
 prepend(...c){this.children.unshift(...c);}
 replaceChildren(...c){this.children=[];this._text='';this.append(...c)}
 add(x){this.append(x)}
 setAttribute(k,v){this.attrs[k]=String(v)}
 addEventListener(k,fn){(this.events[k]??=[]).push(fn)}
 async emit(k,event={}){for(const f of this.events[k]??[])await f({preventDefault(){},target:this,...event})}
 click(){return this.emit('click')}
 focus(){} scrollIntoView(){}
 all(){return [this,...this.children.filter(c=>typeof c!=='string').flatMap(c=>c.all())]}
 querySelectorAll(q){return this.all().filter(e=>q==='[aria-pressed="true"]'&&e.attrs['aria-pressed']==='true')}
}
const html=readFileSync(new URL('../website/index.html',import.meta.url),'utf8');
const ids=Object.fromEntries([...html.matchAll(/id="([^"]+)"/g)].map(x=>[x[1],new E()]));
const get=id=>{assert.ok(ids[id],id);return ids[id]};
globalThis.document={getElementById:get,createElement:t=>new E(t)};
globalThis.Option=class extends E{constructor(text,value){super('option');this.textContent=text;this.value=value}};
globalThis.IntersectionObserver=class{observe(){}unobserve(){}};
globalThis.requestAnimationFrame=()=>0; // no canvas rendering claim
globalThis.location={hash:'#news'}; globalThis.window=new E();window.scrollTo=()=>{};
let localReply='The stock rose 900% and this article caused the rise.';
globalThis.LanguageModel={availability:async()=> 'available',create:async()=>({prompt:async()=>localReply,destroy(){}})};
const rows=[];const rec=(id,status,details)=>rows.push({id,status,details});
const days=['2025-02-24','2025-02-25','2025-02-26','2025-02-27','2025-02-28'];
const price=(symbol,day)=>100+days.indexOf(day)*(symbol==='SPY'?1:2);
const news={id:'fixture-news',title:'Synthetic Apple issuer update',description:'Synthetic teaching article.',article_url:'https://example.com/fixture',published_utc:'2025-02-26T15:00:00Z',publisher:{name:'Synthetic fixture'},tickers:['AAPL']};
let mode='error';let fallbackCalls=0;let summaryAttempts=0;
const api=createMarketApi(universe,async(url,opts)=>{
 if(url.hostname==='generativelanguage.googleapis.com'){
  if (JSON.parse(opts.body).systemInstruction.parts[0].text.includes('Give a brief qualitative research summary')) summaryAttempts++;
  const e=JSON.parse(JSON.parse(opts.body).contents[0].parts[0].text);
  const analysis=mode==='error'?'The stock rose 900% and this article caused the rise.':'Synthetic explanation. The underlying event date is unconfirmed.';
  return Response.json({candidates:[{finishReason:'STOP',content:{parts:[{text:e.kind==='stock-period'?JSON.stringify({analysis,rankedNews:e.news.slice(0,1).map(x=>({id:x.id,reason:'Possible relevance.'}))}):analysis}]}}]});
 }
 if(url.pathname.includes('/reference/news'))return Response.json({results:[news]});
 if(url.pathname.includes('/grouped/')){
  const day=url.pathname.split('/').at(-1);
  return Response.json({adjusted:true,results:days.includes(day)?['SPY',...universe.map(s=>s.ticker)].map(T=>({T:T.replace('-','.'),c:price(T,day),v:100})):[]});
 }
 const [,ticker,from,to]=url.pathname.match(/ticker\/([^/]+)\/range\/1\/day\/([^/]+)\/([^/]+)/)||[];
 return Response.json({adjusted:true,results:days.filter(d=>d>=from&&d<=to).map(d=>({t:Date.parse(d+'T15:00:00Z'),c:price(ticker,d)}))});
});
const configId=configurationIdFor(universe);
const exchanges=[];
let tamperNextMarket=false;
globalThis.fetch=async(path,opts={})=>{
 const request=new Request('https://stocklens.example'+path,opts);
 const context=readResearchContext(request.headers,configId);
 assert.ok(context,'All product requests carry complete context');
 const response=await api(request,{MASSIVE_API_KEY:'synthetic-only',...(mode!=='missing'&&{GEMINI_API_KEY:'synthetic-only'})},new Date('2025-03-10T20:00:00Z'));
 verifyResearchResponse(response,context);
 exchanges.push({path,context,status:response.status});
 if(tamperNextMarket&&path.startsWith('/api/market-window')){tamperNextMarket=false;response.headers.set('X-StockLens-Request-ID','other-request');}
 return response;
};
function assertStamp(node,c){assert.equal(node.attrs['data-request-id'],c.requestId);assert.equal(node.attrs['data-configuration-id'],c.configurationId);assert.equal(node.attrs['data-analysis-date'],c.analysisDate);}
await import('../website/research/event-dashboard.mjs');
async function settled(fn){for(let i=0;i<100;i++){if(fn())return;await new Promise(r=>setTimeout(r,5))}throw Error('UI state did not settle');}
get('news-from').value='2025-02-26';get('news-date').value='2025-02-26';get('news-keyword').value='Apple';
await get('news-search').emit('submit');await settled(()=>get('news-list').children.length>0);
const newsContext=exchanges.at(-1).context;assertStamp(get('news-results'),newsContext);assertStamp(get('news-list'),newsContext);
await get('news-list').children[0].children[0].click();
await get('clear-stocks').click();
for(const ticker of ['AAPL','MSFT'])await get('stock-picker').emit('change',{target:{value:ticker,checked:true}});
get('horizon').value='1';await get('rank-button').click();
await settled(()=>get('ai-status').textContent.includes('could not be verified'));
assert.equal(get('rank-content').hidden,false);assert.equal(get('ai-result').hidden,true);assert.equal(get('ai-button').hidden,false);
assert.equal(get('news-evidence-details').open,true);
const eventContext=exchanges.find(x=>x.path.startsWith('/api/market-window')).context;
assert.notEqual(eventContext.requestId,newsContext.requestId);assert.equal(eventContext.configurationId,newsContext.configurationId);assert.equal(eventContext.analysisDate,'2025-02-26');
assertStamp(get('rank-content'),eventContext);assertStamp(get('reaction-rows'),eventContext);assertStamp(get('news-analysis-content'),eventContext);for(const row of get('reaction-rows').children)assertStamp(row,eventContext);
const before=get('reaction-rows').textContent;assert.match(before,/3\.92%/);assert.match(before,/AAPL/);assert.match(before,/MSFT/);
rec('IV-02A','PASS','UC.1 actual API 502: computed result state retained; invalid AI hidden; retry visible');
mode='valid';await get('ai-button').click();await settled(()=>get('ai-interpretation').textContent.includes('Synthetic explanation'));
assert.equal(summaryAttempts,1);assert.equal(get('reaction-rows').textContent,before);rec('IV-02B','PASS','UC.1 successful retry preserves price table text');
assertStamp(get('ai-result'),eventContext);assertStamp(get('ai-interpretation'),eventContext);
assert.ok(exchanges.filter(x=>x.path.startsWith('/api/event-analysis')).every(x=>sameResearchContext(x.context,eventContext)));
rec('CTX-UC1','PASS','News discovery and event analysis have different request IDs; market rows, evidence and AI retry share event ID, configuration and anchor date.');
mode='missing';await get('rank-button').click();await settled(()=>get('ai-status').textContent.includes('could not be verified'));
assert.equal(get('ai-result').hidden,true);assert.equal(get('ai-button').hidden,false);assert.equal(get('reaction-rows').textContent,before);
localReply='The article caused the stock price rise.';await get('ai-button').click();await settled(()=>get('ai-status').textContent.includes('could not be verified'));
assert.equal(get('ai-result').hidden,true);assert.equal(get('ai-button').hidden,false);
localReply='The stock rose 3.92%. The underlying event date is unconfirmed.';await get('ai-button').click();await settled(()=>get('ai-status').textContent.includes('On-device AI'));
assert.equal(get('ai-result').hidden,false);assert.match(get('ai-interpretation').textContent,/3\.92%/);assert.equal(get('reaction-rows').textContent,before);
rec('IV-05E','PASS','Mocked on-device 900% and direct causal claims rejected; valid retry displayed; calculated table retained');
const latestEvent=exchanges.filter(x=>x.path.startsWith('/api/market-window')).at(-1).context;assert.notEqual(latestEvent.requestId,eventContext.requestId);assertStamp(get('ai-result'),latestEvent);
const aiCount=exchanges.filter(x=>x.path.startsWith('/api/event-analysis')).length;tamperNextMarket=true;await get('rank-button').click();
assert.equal(get('rank-content').hidden,true);assert.equal(get('rank-content').attrs['data-request-id'],'');assert.equal(exchanges.filter(x=>x.path.startsWith('/api/event-analysis')).length,aiCount);
rec('CTX-MISMATCH','PASS','Mismatched response ID rejected by actual UI; previous ranking hidden and no AI call made.');
const stockStart=exchanges.length;mode='error';location.hash='#stocks';await window.emit('hashchange');await get('clear-stocks').click();await get('stock-picker').emit('change',{target:{value:'AAPL',checked:true}});
get('study-start').value='2025-02-24';get('study-end').value='2025-02-28';await get('study-button').click();
await settled(()=>get('study-rows').textContent.includes('AI news ranking is unavailable'));
const card=get('study-rows').children[0];assert.match(card.textContent,/8\.00%/);const retry=card.all().find(x=>x.tagName==='button'&&x.textContent==='Retry AI analysis');assert.equal(retry.hidden,false);
const result=card.all().find(x=>x.attrs['aria-label']==='Stock period analysis text');assert.equal(result.hidden,true);assert.ok(card.all().some(x=>x.tagName==='canvas'));
rec('IV-02C','PASS','UC.2 actual API 502: 8.00% result and chart element retained; AI hidden; retry visible (no canvas drawing)');
mode='valid';await retry.click();await settled(()=>result.textContent.includes('Synthetic explanation'));assert.equal(result.hidden,false);assert.match(card.textContent,/8\.00%/);assert.equal(card.all().find(x=>x.attrs['aria-label']==='Ranked news').hidden,false);
rec('IV-02D','PASS','UC.2 retry returned analysis and ranked news; period return unchanged');
const stockCalls=exchanges.slice(stockStart);
const stockContext=stockCalls[0].context;
assert.notEqual(stockContext.requestId,latestEvent.requestId);assert.equal(stockContext.configurationId,eventContext.configurationId);assert.equal(stockContext.analysisDate,'2025-02-28');
assert.ok(stockCalls.length>=6);assert.ok(stockCalls.every(x=>sameResearchContext(x.context,stockContext)));
for(const node of [get('study-results'),get('study-rows'),card,result,card.all().find(x=>x.attrs['aria-label']==='Ranked news')])assertStamp(node,stockContext);
rec('CTX-UC2','PASS','Stock period history, news, SPY and peer queries, AI retries, period card and ranked news retain identical ID, configuration and end date.');
console.log(JSON.stringify({scope:'Node minimal DOM/event harness; current UI and API modules; no real browser rendering or external calls',node:process.version,records:rows},null,2));

