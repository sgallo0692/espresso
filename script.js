'use strict';

const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const escapeText = value => String(value).replace(/[&<>"']/g, c => ({
  '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
})[c]);
const icon = name => `<svg class="icon" aria-hidden="true"><use href="#${name}"/></svg>`;
const normalize = text => text.normalize('NFKD').toLowerCase()
  .replace(/[\u0300-\u036f]/g,'').replace(/(\d)mg\b/g,'$1 mg')
  .replace(/[^a-z0-9]+/g,' ').trim();
const read = (key, fallback) => {
  try {return JSON.parse(localStorage.getItem(key)) ?? fallback} catch {return fallback}
};
function persist(key, value) {
  try {localStorage.setItem(key, JSON.stringify(value))} catch { /* In-memory use still works. */ }
}

// These bands are for comparing servings, independent of Nespresso's taste scale.
const bands = [
  {id:'decaf', title:'Very low', range:'Under 15 mg', limit:15},
  {id:'low', title:'Low', range:'15–79 mg', limit:80},
  {id:'medium', title:'Medium', range:'80–129 mg', limit:130},
  {id:'high', title:'High', range:'130–179 mg', limit:180},
  {id:'very', title:'Very high', range:'180+ mg', limit:Infinity}
];
const unknown = {id:'unknown', title:'Unknown'};
const band = p => p.mg === null ? unknown : bands.find(b => p.mg < b.limit);
const cupNames = {25:'Ristretto',40:'Espresso',80:'Double espresso',110:'Lungo',150:'Gran lungo',230:'Coffee',355:'Alto',414:'Alto',535:'Carafe'};
const ounces = {25:'0.85',40:'1.35',80:'2.7',110:'3.7',150:'5',230:'7.77',355:'12',414:'14',535:'18'};
const featured = [
  'vertuo-melozio','original-firenze-arpeggio','vertuo-stormio-boost',
  'vertuo-double-espresso-chiaro','vertuo-odacio','original-volluto',
  'vertuo-altissio','original-palermo-kazaar','vertuo-mexico',
  'vertuo-stormio','original-napoli','vertuo-half-caffeinato',
  'vertuo-fortado','original-roma','vertuo-double-espresso-scuro',
  'original-ristretto-italiano','vertuo-melozio-decaffeinato','vertuo-sweet-vanilla',
  'original-lisboa-bica','vertuo-blueberry-cheesecake','original-crystal-spark-espresso',
  'original-hazelnut-brownie','vertuo-ice-leggero','vertuo-voltesso'
];
const byId = new Map(podData.map(p => [p.id,p]));
const index = new Map(podData.map(p => {
  const position = featured.indexOf(p.id);
  const rank = position >= 0 ? position : 100 + 10 * Number(!!p.archive) + Number(p.mg === null);
  const name = normalize(p.name);
  const fields = [name,p.alias,p.line,p.line+'Line',p.aroma,p.type,p.collection,
    /cocoa|chocolate/i.test(p.aroma)?'cocoa chocolate':'',
    p.ml+' ml',ounces[p.ml]+' oz',
    ...p.brews.map(ml => cupNames[ml]),p.year,band(p).title,p.mg !== null ? p.mg+' mg' : '',
    p.xl ? 'xl next pop' : '',p.robusta ? 'robusta' : '',name.includes('decaf')?'decaf decaffeinated':''];
  return [p.id,{name,rank,text:normalize(fields.join(' '))}];
}));
const pageSize = 24;
const query = $('#query'), order = $('#order'), results = $('#results');
const criteria = $('#criteria'), filters = $('#filters'), detail = $('#detail'), guide = $('#guide');
const stored = read('podScout:saved',[]);
const saved = new Set(Array.isArray(stored) ? stored.filter(id => byId.has(id)) : []);
const preferences = read('podScout:settings',{});
let line = $$('[data-line]').some(b=>b.dataset.line===preferences.line) ? preferences.line : '';
let applied = {}, savedOnly = false, visible = pageSize, beforeSaved;
if ([...order.options].some(o=>o.value===preferences.order)) order.value=preferences.order;
function saveSettings() {
  const prefs=savedOnly?beforeSaved:{line,applied};
  persist('podScout:settings',{line:prefs.line,applied:prefs.applied,order:order.value});
}

function choices(container, key, options) {
  $(container).innerHTML=options.map(([value, text, cls]) =>
    `<label class="${cls||''}"><input type="radio" name="${key}" value="${value}">${cls?icon('bolt'):''}${text}</label>`
  ).join('');
}
choices('#levels','level',[['','Any amount'],...bands.map(b=>[b.id,b.range,b.id]),['onlyDecaf','Decaf only'],['unknown','Unknown']]);
choices('#sizes','size',[['','All sizes'],...Object.entries(cupNames).map(([ml,title])=>[ml,`${title} · ${ounces[ml]} oz`])]);
function addOptions(key,values) {
  for (const text of new Set(values)) if (text) criteria.elements[key].add(new Option(text,text));
}
addOptions('collection',podData.flatMap(p=>[p.type,p.collection]).filter(Boolean).sort());
addOptions('year',podData.map(p=>p.year).filter(Boolean).sort((a,b)=>b-a));
const badge = b => `<span class="badge">${icon('bolt')}${b.title}</span>`;
$('#scale').innerHTML=bands.map(b=>`<div class="${b.id}">${badge(b)}<span>${b.range}</span></div>`).join('');

function setDraft(values) {
  criteria.reset();
  for(const el of criteria.elements) {
    if(!el.name) continue;
    const value=String(values?.[el.name]||'');
    if(el.type==='checkbox') el.checked=value==='on';
    else if(el.type==='radio') el.checked=value===el.value;
    else if(el.tagName==='SELECT') el.value=[...el.options].some(o=>o.value===value)?value:'';
    else el.value=value.slice(0,64);
  }
}
function getDraft() {
  return Object.fromEntries([...new FormData(criteria)].map(([key,v])=>[key,v.trim()]).filter(([,v])=>v));
}
setDraft(preferences.applied);
applied=getDraft();

const alpha=(a,b)=>a.name.localeCompare(b.name,'en',{sensitivity:'base'})||a.line.localeCompare(b.line);
function numeric(field, direction) {
  return (a,b) => {
    if (a[field]===null || b[field]===null) return Number(a[field]===null)-Number(b[field]===null)||alpha(a,b);
    return direction*(a[field]-b[field])||alpha(a,b);
  };
}
function selectPods(f) {
  const term=normalize(query.value).replace(/\bnespresso\b/g,'').trim(), words=term.split(/\s+/);
  const aroma=normalize(f.aroma||'').split(' ');
  const matches=podData.filter(p=>{
    if (line && p.line!==line || savedOnly && !saved.has(p.id)) return false;
    if (f.level==='onlyDecaf' ? !/decaf/i.test(p.name) : f.level && band(p).id!==f.level) return false;
    if (f.known && p.mg===null || f.xl && !p.xl || f.hideArchive && p.archive) return false;
    if (f.collection && ![p.type,p.collection].includes(f.collection)) return false;
    if (f.size && !p.brews.includes(+f.size) || f.year && p.year!==+f.year) return false;
    if (f.intensity && (!p.intensity || p.intensity<+f.intensity || p.intensity>({1:5,6:8,9:13})[f.intensity])) return false;
    if (f.aroma && !aroma.every(word=>normalize(p.aroma).includes(word))) return false;
    return words.every(word=>index.get(p.id).text.includes(word));
  });
  const rank=p=>{
    const entry=index.get(p.id);
    if (!term) return entry.rank;
    if (term===entry.name) return -3000;
    if (entry.name.startsWith(term)) return -2000+entry.rank;
    if (entry.name.includes(term)) return -1000+entry.rank;
    return entry.rank;
  };
  const sorts={featured:(a,b)=>rank(a)-rank(b)||alpha(a,b),high:numeric('mg',-1),low:numeric('mg',1),name:alpha,intensity:numeric('intensity',-1)};
  return matches.sort(sorts[order.value]);
}

function meter(p) {
  const b=band(p);
  const value=p.mg===null?'<strong>Unknown</strong>':`<strong><b>${p.mg}</b> mg</strong>`;
  const percent=(100*p.mg/260).toFixed(2);
  return `<div class="meter ${b.id}">
    <div class="amount">${value}<span>caffeine</span>${p.mg===null?'':badge(b)}</div>
    <span class="track" aria-hidden="true">${p.mg===null?'':`<i style="--pct:${percent}%"></i>`}</span>
  </div>`;
}
function photo(p,loading='eager') {
  return `<img class="photo" src="${p.image}" alt="" loading="${loading}" decoding="async" width="100" height="100">`;
}
function saveButton(p,expanded=false) {
  const active=saved.has(p.id);
  return `<button class="save" data-save="${p.id}" aria-label="Save ${escapeText(p.name)}" aria-pressed="${active}">${icon('heart')}${expanded?(active?'Saved':'Save'):''}</button>`;
}
function card(p,i) {
  const caffeine=p.mg===null?'caffeine unknown':p.mg+' mg caffeine, '+band(p).title;
  return `<article class="card">
    <div class="identity">
      ${photo(p,i<6?'eager':'lazy')}
      <div>
        <a class="open" href="${podLink(p)}" data-open="${p.id}" aria-haspopup="dialog" aria-label="${escapeText(p.name)}, ${p.line}, ${ounces[p.ml]} oz, ${caffeine}">${escapeText(p.name)}</a>
        <div class="meta">${p.line}<span>${ounces[p.ml]} oz</span></div>
      </div>
    </div>
    ${saveButton(p)}
    ${meter(p)}
  </article>`;
}
function filterSummary() {
  const labels={xl:'Vertuo XL',known:'Known caffeine',hideArchive:'No archived releases'};
  return Object.entries(applied).map(([k,v])=>{
    const field=criteria.elements[k];
    const name=labels[k]|| (k==='aroma'?v:field.tagName==='SELECT'?[...field.options].find(o=>o.value===v)?.text:[...field].find(el=>el.value===v)?.parentElement.textContent);
    return `<button data-remove="${k}" aria-label="Remove ${escapeText(name)}">${escapeText(name)}${icon('close')}</button>`;
  }).join('');
}
function updateSaved() {
  $('#savedBtn').setAttribute('aria-pressed',String(savedOnly));
  $('#savedCount').hidden=!saved.size;
  $('#savedCount').textContent=saved.size;
}
function render(append=false) {
  const pods=selectPods(applied);
  if(!append)visible=pageSize;
  const numFilters=Object.keys(applied).length;
  const count=pods.length;
  const filtering=numFilters||line||query.value||savedOnly;
  updateSaved();
  for(const button of $$('[data-line]')) button.setAttribute('aria-pressed',String(button.dataset.line===line));
  $('#filterCount').hidden=!numFilters;
  $('#filterCount').textContent=numFilters;
  $('#sortLabel').textContent=order.selectedOptions[0].text;
  $('#clearSearch').hidden=!query.value;
  $('kbd').hidden=!!query.value;
  $('#applied').innerHTML=filterSummary();
  $('#reset').hidden=!filtering;
  $('#summary').textContent=`${count} ${savedOnly?'saved ':''}${count===1?'pod':'pods'}`;
  if (append) {
    const start=visible;
    visible+=pageSize;
    results.insertAdjacentHTML('beforeend',pods.slice(start,visible).map(card).join(''));
    results.children[start]?.querySelector('.open').focus({preventScroll:true});
  } else results.innerHTML=pods.slice(0,visible).map(card).join('');
  $('#more').hidden=count<=visible;
  $('#more').textContent=`Show more pods (${Math.max(0,count-visible)} left)`;
  $('#empty').hidden=count>0;
  if(!count){
    const emptySaved=savedOnly&&!saved.size;
    $('#empty h2').textContent=emptySaved?'No saved pods yet':'No matching pods';
    $('#empty p').textContent=emptySaved?'Open a pod and tap the heart to save it on this device.':'Try a shorter name or clear your filters.';
  }
}
function resetAll() {
  query.value='';line='';applied={};savedOnly=false;saveSettings();render();
}
function toggleSave(id) {
  if(saved.has(id))saved.delete(id);else saved.add(id);
  persist('podScout:saved',[...saved]);
  updateSaved();
  for(const button of $$(`[data-save="${id}"]`)){
    button.setAttribute('aria-pressed',String(saved.has(id)));
    if(detail.contains(button))button.innerHTML=icon('heart')+(saved.has(id)?'Saved':'Save');
  }
  if(savedOnly&&!detail.open)render();
}
function openDialog(dialog) {
  if(!dialog.open)dialog.showModal();
  dialog.querySelector('.scroll').scrollTop=0;
}
function showDetail(p) {
  const stats=[
    ['Taste intensity',p.intensity?`${p.intensity} / 13`:'Unrated'],
    ['Coffee weight',p.grams?p.grams+' g':'Unknown'],
    ['Flavor notes',p.aroma],['Collection',p.collection||p.type],
    ['Brew sizes',p.brews.map(ml=>`${cupNames[ml]} · ${ounces[ml]} oz (${ml} ml)`).join(' / ')],
    ['Introduced',p.year],['Beans',p.robusta?'Includes Robusta':'']
  ];
  const ratings=[['Bitterness',p.bitterness],['Acidity',p.acidity],['Body',p.body],['Roast',p.roast]].filter(([,v])=>v);
  const sheet='chart'+(p.archive?(p.line==='Original'?4:3):['Original','Vertuo','Professional'].indexOf(p.line));
  const urls=[...new Set([p.source,sheet])].map(key=>podSources[key]);
  if(p.id==='professional-ristretto-intenso') urls.push(['Nespresso USA · Caffeine FAQ','https://www.contact.nespresso.com/faq-3/us/en/?query=caffeine']);
  const info = p.mg===null?'No verified caffeine amount for this pod.':
    p.grams ? `About ${p.mg} mg per ${p.ml} ml brew from a ${p.grams} g capsule.` : `About ${p.mg} mg per ${p.ml} ml brew.`;
  detail.innerHTML=`
    <div class="sheetHeader">${saveButton(p,true)}<button class="close" aria-label="Close pod details" autofocus>${icon('close')}</button></div>
    <div class="scroll">
      ${photo(p)}
      <h2 id="detailName">${escapeText(p.name)}</h2>
      <div class="meta">${p.line}<span>${ounces[p.ml]} oz (${p.ml} ml)</span>${p.archive?'<span>Archive</span>':''}</div>
      ${meter(p)}
      <div class="detailActions">
        <button type="button" data-share="/#${p.id}" data-title="${escapeText(p.name)} · ${p.line}${p.mg===null?'':' · '+p.mg+' mg'} | Pod Scout">Share pod</button>
        <a href="./nespresso-caffeine-calculator/#${p.id}">Add to calculator</a>
      </div>
      <p class="info">${info} ${escapeText(p.info||'')}</p>
      ${p.xl?'<p class="info">XL capsule. Check your machine’s compatibility before brewing.</p>':''}
      <dl class="stats">${stats.filter(([,v])=>v).map(([k,v])=>`<div class="${k==='Brew sizes'?'wide':''}"><dt>${k}</dt><dd>${escapeText(v)}</dd></div>`).join('')}</dl>
      ${ratings.map(([label,v])=>`<div class="ratings">${label}<span class="rating" role="img" aria-label="${v} out of 5">${[1,2,3,4,5].map(i=>`<i class="${i<=v?'filled':''}"></i>`).join('')}</span></div>`).join('')}
      <div class="links"><a href="${podLink(p)}">Compare ${escapeText(p.name)} with other pods</a>${urls.map(([label,url])=>`<a href="${escapeText(url)}" target="_blank" rel="noopener">${escapeText(label)}</a>`).join('')}</div>
    </div>`;
  openDialog(detail);
}
function handleHash() {
  const pod=byId.get(location.hash.slice(1));
  if (pod) showDetail(pod);
  else if (detail.open) detail.close();
}
function closeDetail() {
  if(history.state?.pod===location.hash.slice(1))history.back();
  else {
    history.replaceState(null,'',location.pathname+location.search);
    detail.close();
  }
}
window.addEventListener('hashchange',handleHash);
detail.addEventListener('cancel',e=>{e.preventDefault(); closeDetail()});
detail.addEventListener('close',()=>{if(savedOnly) render()});
function podLink(p) {
  return './nespresso-'+p.line.toLowerCase()+'-caffeine/#'+p.id;
}
document.addEventListener('click',e=>{
  const button=e.target.closest('button, a[data-open]');
  if(button?.dataset.open){
    if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return;
    e.preventDefault();
    history.pushState({pod:button.dataset.open},'','#'+button.dataset.open);
    handleHash();
  }
  else if(button?.dataset.save)toggleSave(button.dataset.save);
  else if(button?.dataset.line!==undefined){line=button.dataset.line;saveSettings();render()}
  else if(button?.dataset.remove){delete applied[button.dataset.remove];saveSettings();render()}
  else if(button?.classList.contains('close')||e.target.tagName==='DIALOG'){
    const dialog=e.target.closest('dialog');
    if(!button){
      const r=dialog.getBoundingClientRect();
      if(e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom)return;
    }
    if(dialog===detail) closeDetail(); else dialog.close();
  }
});
$('#query').addEventListener('input',()=>render());
$('#searchForm').addEventListener('submit',e=>{e.preventDefault();query.blur()});
$('#clearSearch').onclick=()=>{query.value='';render();query.focus()};
function toSearch() {
  query.focus({preventScroll:true});
  query.select();
  $('#searchForm').scrollIntoView({block:'center'});
}
$('#back').onclick=toSearch;
new IntersectionObserver(([entry])=>{$('#back').hidden=entry.isIntersecting||entry.boundingClientRect.top>=0},
  {rootMargin:'240px 0px 0px'}).observe($('#searchForm'));
window.addEventListener('keydown',e=>{
  if(e.key==='/'&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&!$('dialog[open]')&&document.activeElement!==query){
    e.preventDefault();toSearch();
  }
});
$('#more').onclick=()=>render(true);
$('#reset').onclick=$('#empty button').onclick=resetAll;
$('#savedBtn').onclick=()=>{
  savedOnly=!savedOnly;
  if(savedOnly){
    beforeSaved={query:query.value,line,applied};
    query.value='';line='';applied={};
  } else {
    query.value=beforeSaved.query;line=beforeSaved.line;applied=beforeSaved.applied;
  }
  render();
};
order.onchange=()=>{saveSettings();render()};
$('#sources').onclick=()=>openDialog(guide);
function draftCount() {
  const count=selectPods(getDraft()).length;
  $('#apply').textContent=`Show ${count} ${count===1?'pod':'pods'}`;
}
$('#filterBtn').onclick=()=>{setDraft(applied);draftCount();openDialog(filters)};
criteria.addEventListener('input',draftCount);
$('#resetDraft').onclick=()=>{setDraft({});draftCount()};
criteria.onsubmit=e=>{e.preventDefault();applied=getDraft();saveSettings();render();filters.close()};

render();
handleHash();
