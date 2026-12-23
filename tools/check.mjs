import {existsSync,readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {runInNewContext} from 'node:vm';

const read=file=>readFileSync(file,'utf8');
const base='https://espresso-a6v.pages.dev/';
const {podData,podSources}=runInNewContext(read('data.js')+';({podData,podSources})');
const podIds=new Set(podData.map(p=>p.id));
assert.equal(podIds.size,podData.length);
const urls=[...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(x=>new URL(x[1]));
const pages=new Map();
const titles=new Set();
for(const u of urls){
  assert(u.href.startsWith(base)&&u.href.endsWith('/')&&!pages.has(u.pathname));
  const html=read(u.pathname.slice(1)+'index.html');
  const ids=[...html.matchAll(/ id="([^"]+)"/g)].map(x=>x[1]);
  assert.equal(new Set(ids).size,ids.length,u.pathname+' duplicate id');
  assert(html.includes('rel="canonical" href="'+u.href+'"'));
  assert(!/noindex|undefined|NaN mg|null mg/.test(html),u.pathname);
  const title=html.match(/<title>(.+)<\/title>/)[1];
  assert(!titles.has(title));
  titles.add(title);
  const schema=JSON.parse(html.match(/<script type="application\/ld\+json">(.+)<\/script>/)[1]);
  assert.equal(schema.url,u.href);
  const og=new URL(html.match(/property="og:image" content="([^"]+)"/)[1]);
  assert(existsSync(og.pathname.slice(1)));
  pages.set(u.pathname,{html,ids:new Set(ids),links:new Set()});
}
let checks=0;
for(const [page,{html,links}] of pages){
  for(const [,target] of html.matchAll(/ (?:href|src)="([^"]+)"/g)){
    const u=new URL(target,new URL(page,base));
    if(u.origin!==new URL(base).origin)continue;
    checks++;
    if(!u.pathname.endsWith('/')){
      assert(existsSync(u.pathname.slice(1)),target);
      continue;
    }
    const destination=pages.get(u.pathname);
    assert(destination,page+' to '+target);
    links.add(u.pathname);
    if(!u.hash)continue;
    const id=u.hash.slice(1);
    if(u.pathname==='/nespresso-caffeine-calculator/'){
      for(const v of id.split(','))assert(podIds.has(v),v);
    }else assert(destination.ids.has(id)||(u.pathname==='/'&&podIds.has(id)),page+' to '+target);
  }
}
const reachable=new Set(['/']);
for(const page of reachable)for(const link of pages.get(page).links)reachable.add(link);
assert.equal(reachable.size,pages.size);
for(const p of podData){
  assert(podSources[p.source]&&p.brews.includes(p.ml)&&existsSync(p.image),p.id);
  assert(p.mg===null||Number.isFinite(p.mg)&&p.mg>0,p.id);
  const machine=pages.get('/nespresso-'+p.line.toLowerCase()+'-caffeine/');
  assert(machine.ids.has(p.id),p.id);
  if(p.previous){
    assert(pages.get('/nespresso-caffeine-changes/').ids.has(p.id),p.id);
    assert(p.previous.grams>0&&p.previous.mg>0&&p.mg!==null,p.id);
  }
}
assert.equal(read('pod-scout-caffeine.csv').trim().split('\n').length,podData.length+1);
console.log('Verified',pages.size,'reachable pages,',checks,'internal references and',podData.length,'capsules.');
