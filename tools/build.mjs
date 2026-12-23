// Run from the repository root with node tools/build.mjs after updating the catalog.
import {mkdirSync,readFileSync,writeFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import assert from 'node:assert/strict';
import comparisons from './comparisons.mjs';

const read=file=>readFileSync(file,'utf8');
const write=(file,text)=>writeFileSync(file,text.trim().replace(/[ \t]+$/gm,'')+'\n');
const {podData:pods,podSources:sources}=runInNewContext(read('data.js')+';({podData,podSources})');
const base='https://espresso-a6v.pages.dev/';
const chart='nespresso-caffeine-chart',calc='nespresso-caffeine-calculator',changes='nespresso-caffeine-changes';
const lineSlug=line=>'nespresso-'+line.toLowerCase()+'-caffeine';
const clean=value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const sizes={25:'Ristretto',40:'Espresso',80:'Double espresso',110:'Lungo',150:'Gran lungo',230:'Coffee',355:'Alto',414:'Alto',535:'Carafe'};
const oz={25:0.85,40:1.35,80:2.7,110:3.7,150:5,230:7.77,355:12,414:14,535:18};
const byID=new Map(pods.map(p=>[p.id,p]));
const item=id=>{assert(byID.has(id),id);return byID.get(id)};
const sorted=ps=>ps.slice().sort((a,b)=>(b.mg??-1)-(a.mg??-1)||a.name.localeCompare(b.name,'en'));
const lines=['Vertuo','Original','Professional'];
const linePods=line=>pods.filter(p=>p.line===line);
const known=p=>p.mg!==null;
const decaf=p=>/decaf/i.test(p.name);
const previous=pods.filter(p=>p.previous);
const link=(url,text)=>`<a href="${clean(url)}">${clean(text)}</a>`;
const chartSource=line=>sources[{Original:'chart0',Vertuo:'chart1',Professional:'chart2'}[line]][1];
const podImg=(p,dim=52)=>`<img src="/${p.image}" width="${dim}" height="${dim}" alt="" loading="lazy">`;
const strength=p=>!known(p)?'unknown':p.mg<15?'decaf':p.mg<80?'low':p.mg<130?'medium':p.mg<180?'high':'very';
const mg=p=>known(p)?p.mg+' mg':'Unknown';
const machineInfo={
  Vertuo:['Melozio has about 145 mg in a 230 ml mug. A smaller Double Espresso Scuro packs 170 mg in 80 ml. Compare Vertuo pods by brew size and check your sleeve weight for older recipes.','vertuo-melozio','vertuo-double-espresso-scuro','vertuo-fortado'],
  Original:['Palermo Kazaar has about 113 mg per 25 ml ristretto, while Volluto has 60 mg per 40 ml espresso. A 110 ml Cape Town Envivo Lungo has 110 mg. Use the brew size next to each amount.','original-firenze-arpeggio','original-palermo-kazaar','original-volluto'],
  Professional:['Forte Extra has about 115 mg per 40 ml espresso. The same size of Forte has 64 mg. Compare office capsules by espresso, lungo and ristretto serving sizes.','professional-forte-extra','professional-intenso','professional-finezzo']
};
const lineLink=(p)=>`/${lineSlug(p.line)}/#${p.id}`;
const source=p=>link(sources[p.source][1],known(p)?'Source':'Pod info');
const numbers=pods.filter(known);
const chartIntro=`Compare ${numbers.length} published caffeine amounts across ${pods.length} Nespresso pods. Start with your machine, then match your pod name and brew size. Amounts are approximate milligrams per full capsule.`;
const descriptions=new Map();
const pages=[];
function add(slug,short,title,answer,images,body,related=[],type=''){
  assert(!descriptions.has(slug),slug);
  const props={slug,short,title,answer,images:images.map(item),body,related,type};
  descriptions.set(slug,props);
  pages.push(props);
}
function topics(slugs) {
  return '<div class="topicList">'+slugs.map(slug=>{
    const page=descriptions.get(slug);
    assert(page,slug);
    return `<a href="/${slug}/">${podImg(page.images[0],42)}${clean(page.short)}</a>`;
  }).join('')+'</div>';
}
function rows(list,{old=false,forLine=false}={}) {
  return `<div class="list">${list.map(p=>{
    const current=known(p);
    const id=forLine||old?` id="${p.id}"`:'';
    const more=forLine?'/#'+p.id:lineLink(p);
    const context=forLine?`${p.ml} ml · ${oz[p.ml]} oz`:`${p.line} · ${p.ml} ml`;
    const diff=old?+(p.mg-p.previous.mg).toFixed(1):0;
    return `<div class="entry ${strength(p)}"${id} data-search="${clean([p.alias,p.aroma,p.line,p.type].join(' '))}">
      <div class="podTitle">${podImg(p)}<div><a href="${more}">${clean(p.name)}</a>
      <span>${context}${p.archive?' · Archive':''}${!old&&p.grams?' · '+p.grams+' g':''}</span></div></div>
      ${old?`<div class="versions"><span>Old · ${p.previous.grams} g<b>${p.previous.mg} mg</b></span><span>New · ${p.grams} g<b>${p.mg} mg</b></span><strong>${diff>0?'+':''}${diff} mg</strong></div>`:
      `<div class="taste">${clean(p.aroma)}<span>${p.intensity?'Intensity '+p.intensity+'/13':'Unrated'}</span></div>
      <div class="dose"><b>${mg(p)}</b>${current?`<span class="track"><i style="--pct:${(p.mg/2.6).toFixed(2)}%"></i></span>`:''}</div>`}
      <div class="cite">${source(p)}${forLine&&p.previous?link('/'+changes+'/#'+p.id,'Earlier recipe'):''}</div>
    </div>`;
  }).join('')}</div>`;
}
function group(title,ps,options={},id='') {
  return ps.length?`<section class="group" ${id?'id="'+id+'"':''}><h2>${clean(title)}</h2>${rows(ps,options)}</section>`:'';
}
function finder(count){
  return `<div class="refine"><input type="search" aria-label="Search this chart" placeholder="Search this chart" autocomplete="off"><span role="status">${count} pods</span></div>
  <p id="noMatch" hidden>No matches in this chart. <a href="/">Search every pod</a></p>`;
}
const qs=(q,a)=>`<section class="answer"><h2>${clean(q)}</h2><p>${clean(a)}</p></section>`;
const action=(url,label)=>`<a class="primary" href="${url}">${clean(label)}</a>`;
const callout=(ps,title)=>`<div class="actionRow">${action('/'+calc+'/#'+ps.map(p=>p.id).join(','),title)}</div>`;
const getDownload=()=>`<div class="tools"><a download href="/images/nespresso-caffeine-chart.png">Save phone chart</a><a download href="/pod-scout-caffeine.csv">Download full CSV</a></div>`;
function badges(links){
  return `<div class="jumps">${links.map(([url,name])=>link(url,name)).join('')}</div>`;
}
function compareWeights(list) {
  const entries=list.filter(p=>p.previous);
  if(!entries.length)return '';
  return `<section><h2>Earlier and newer sleeves</h2><p>Each pair shows the earlier capsule first, then the newer capsule. Weights are grams of ground coffee per pod. The change is in milligrams of caffeine per brew.</p>${rows(entries,{old:true})}<p>${link('/'+changes+'/','See all '+previous.length+' recipe comparisons')}</p></section>`;
}
const spotlight='vertuo-melozio original-firenze-arpeggio vertuo-double-espresso-chiaro vertuo-stormio-boost original-palermo-kazaar vertuo-half-caffeinato'.split(' ').map(item);
const keyTopics=['strongest-nespresso-pods','nespresso-decaf-caffeine',changes,calc];
add(chart,'All caffeine charts','Nespresso caffeine chart',chartIntro,['vertuo-melozio','original-firenze-arpeggio','vertuo-odacio'],()=>`
  ${getDownload()}
  <section><h2>Choose your machine</h2>${topics(lines.map(lineSlug))}</section>
  <section><h2>What’s in one pod?</h2>${rows(sorted(spotlight))}</section>
  <section><h2>Find a caffeine range</h2>${topics(keyTopics)}</section>
  <section><h2>Compare specific coffees</h2>${topics([...comparisons.map(c=>c.slug),'starbucks-nespresso-caffeine'])}</section>
  ${qs('Does a higher intensity mean more caffeine?','Intensity describes taste. Stormio is an 8 out of 13 with about 130 mg, while Melozio is a 6 with about 145 mg. Use the milligrams to compare caffeine and intensity to compare the flavor.')}
  ${qs('Why do some capsules have two values?','The amount of ground coffee in a capsule can change. For a ten-pod sleeve marked 108 g, divide by ten to get 10.8 g per pod. Look for a matching weight on the chart.')}
  ${qs('How much caffeine is in two pods?','Add the caffeine from each capsule. A 145 mg Melozio and a 115 mg Double Espresso Chiaro total about 260 mg. The calculator can also handle earlier recipes.')}
  ${callout([item('vertuo-melozio'),item('vertuo-double-espresso-chiaro')],'Try this in the calculator')}
  <section><h2>How the chart works</h2><p>The numbers refer to the whole brew at the size shown. For Original pods with several compatible sizes, we show one reference brew. Dividing a carafe into two equal servings halves the amount in each serving. Adding plain milk or ice spreads the same caffeine over a larger volume.</p>
  <p>The machine charts include archived and seasonal releases. ${pods.length-numbers.length} entries have no confirmed amount and are labeled “Unknown.” The calculator and rankings exclude those from totals. Each chart links to its sources.</p></section>`);
for(const line of lines){
  const ps=linePods(line);
  const groups=Object.keys(sizes).map(ml=>[ml,sorted(ps.filter(p=>p.ml===+ml&&!p.archive))]).filter(([,list])=>list.length);
  const archive=sorted(ps.filter(p=>p.archive));
  const [description,...images]=machineInfo[line];
  const related=line==='Vertuo'?['double-espresso-caffeine','stormio-vs-melozio','fortado-caffeine']:line==='Original'?['nespresso-original-espresso-caffeine','nespresso-lungo-caffeine','nespresso-flavored-pods']:['starbucks-nespresso-caffeine','nespresso-decaf-caffeine',calc];
  add(lineSlug(line),line+' · '+ps.length+' pods','Nespresso '+line+' caffeine chart',description,images,()=>
    badges([...groups.map(([ml])=>['#size-'+ml,sizes[ml]+' · '+oz[ml]+' oz']),...(archive.length?[['#archive','Archive']]:[])])+
    finder(ps.length)+
    groups.map(([ml,list])=>group(sizes[ml]+' · '+ml+' ml',list,{forLine:true},'size-'+ml)).join('')+
    group('Archived releases',archive,{forLine:true},'archive')+
    qs('How to read this chart',`The chart includes ${ps.filter(known).length} numerical values across ${ps.length} ${line} capsules. Each size starts with the most caffeine per brew. A missing value stays unknown. Select a coffee name for the full profile.`),related);
}
const ranked=sorted(pods.filter(p=>!p.archive&&known(p)));
const top=(line,ml)=>ranked.filter(p=>p.line===line&&p.ml===ml).slice(0,3);
add('strongest-nespresso-pods','Most caffeine by size','Which Nespresso pods have the most caffeine?',
  'Carafe Pour-Over Style Mild leads at 257 mg for the full 535 ml brew. For a 230 ml mug, Melozio Boost and Stormio Boost each have about 200 mg. Among the non-archived Original pods, Palermo Kazaar leads at 113 mg.',
  ['vertuo-melozio-boost','vertuo-stormio-boost','original-palermo-kazaar'],()=>
    '<p>These rankings compare known amounts within a serving size. They exclude archive entries. Packs and availability vary by country.</p>'+
    group('Vertuo mugs · 230 ml',top('Vertuo',230))+group('Double espresso · 80 ml',top('Vertuo',80))+
    group('Vertuo espresso · 40 ml',top('Vertuo',40))+group('Original ristretto · 25 ml',top('Original',25))+
    group('Original espresso · 40 ml',top('Original',40))+group('Original lungo · 110 ml',top('Original',110))+
    group('Vertuo carafes · 535 ml',top('Vertuo',535))+
    qs('Which is the most concentrated?','A 25 ml Palermo Kazaar delivers about 4.52 mg per ml. A 230 ml Melozio Boost delivers about 0.87 mg per ml. The smaller drink has more caffeine per sip, while the full mug has more in total.'),
    ['vertuo-espresso-caffeine','nespresso-original-espresso-caffeine','double-espresso-caffeine']);
const acrossLines=(list)=>lines.map(line=>group(line,sorted(list.filter(p=>p.line===line)))).join('');
add('nespresso-decaf-caffeine','Decaf & half-caf','How much caffeine is in Nespresso decaf?',
  'Known decaf figures in this catalog range from 1 to 11 mg per pod. Vertuo Melozio Decaffeinato has about 11 mg, Double Espresso Chiaro Decaffeinato has 3 mg and Original Volluto Decaffeinato has 2 mg.',
  ['vertuo-melozio-decaffeinato','original-volluto-decaffeinato','vertuo-altissio-decaffeinato'],()=>
    acrossLines(pods.filter(decaf))+
    qs('How does half-caf compare?','Half Caffeinato has about 83 mg in a 230 ml cup. That is more than seven times the caffeine of a same-size Melozio Decaffeinato. Look for Decaffeinato or Decaf on the sleeve if that is the category you want.'),
    ['half-caffeinato-caffeine','melozio-caffeine','nespresso-flavored-pods']);
add('starbucks-nespresso-caffeine','Starbucks by Nespresso','Starbucks by Nespresso caffeine chart',
  'A Starbucks Pike Place Roast capsule has about 170 mg as a 230 ml Vertuo coffee and 71.6 mg as a 40 ml Original espresso. Check your machine line before comparing blends.',
  ['vertuo-starbucks-pike-place-roast','vertuo-starbucks-blonde-espresso-roast','vertuo-starbucks-caffe-verona'],()=>
    acrossLines(pods.filter(p=>p.name.includes('Starbucks')))+
    qs('Do the numbers apply to Starbucks café drinks?','The values here are for the listed Nespresso capsules and their brew sizes. A drink ordered in a café can use a different recipe, shot count and volume.'),
    ['nespresso-vertuo-caffeine','nespresso-original-caffeine','nespresso-professional-caffeine']);
const sortedChanges=previous.slice().sort((a,b)=>Math.abs(b.mg-b.previous.mg)-Math.abs(a.mg-a.previous.mg));
add(changes,'Old vs. new sleeves','Nespresso caffeine changes by sleeve weight',
  `We compared ${previous.length} pairs of earlier and newer pods. ${previous.filter(p=>p.mg<p.previous.mg).length} list less caffeine in the newer recipe. Fortado has the largest drop at 70 mg, while Double Espresso Scuro increased by 20 mg.`,
  ['vertuo-fortado','vertuo-double-espresso-scuro','vertuo-melozio'],()=>
    '<p>Divide the sleeve’s net coffee weight by the pod count. Read each row from the earlier recipe to the newer one. The last number is the change in caffeine per brew.</p>'+
    '<div class="tools"><a href="/images/nespresso-recipe-changes.png" download>Save phone chart</a><a href="/pod-scout-caffeine.csv" download>Download figures</a></div>'+
    finder(previous.length)+['Vertuo','Original'].map(line=>group(line,sortedChanges.filter(p=>p.line===line),{old:true})).join('')+
    qs('What does Project Olympus mean here?','Coffee drinkers use the name Project Olympus when discussing the lighter capsules. The chart compares the available figures by weight, regardless of the reason for a recipe change. The figures come from published sources. We have not tested these batches in a lab.')+
    `<p>${link('https://alvinbunk.wordpress.com/2026/11/01/nespresso-project-olympus/','Background on the sleeve changes')} · ${link(chartSource('Vertuo'),'Earlier values in the capsule chart')}</p>`,
    ['melozio-caffeine','fortado-caffeine','double-espresso-caffeine']);
for(const c of comparisons){
  const list=c.ids.split(' ').map(item);
  add(c.slug,c.short,c.title,c.answer,list.slice(0,3).map(p=>p.id),()=>
    group('Caffeine per pod',list)+qs(c.question,c.tip)+compareWeights(list)+
    callout(list.slice(0,2),'Compare the first two in the calculator'),c.related);
}

add(calc,'Caffeine calculator','Nespresso caffeine calculator',
  'Add your pods to compare caffeine per cup and total the milligrams in a drink or a day. Choose the weight on your sleeve when two recipes are listed.',
  ['vertuo-melozio','original-firenze-arpeggio','vertuo-ice-leggero'],()=>
  `<section id="calculator">
    <div class="totalBox"><div><span id="totalLabel">Total caffeine</span><strong id="total" role="status">0 mg</strong></div><button type="button" id="resetMix">Start over</button></div>
    <div id="selection"></div>
    <p id="mixNote">Choose a pod below to get started.</p>
    <button class="shareLink" type="button" data-share id="shareMix" hidden>Share this combination</button>
    <label class="lookup">Add a pod<input type="search" id="findCoffee" placeholder="Search by pod or machine" autocomplete="off"></label>
    <div id="suggestions" class="list"></div>
    <button id="showNext" class="shareLink" hidden>More matches</button>
    <noscript>JavaScript is required for automatic totals. Use the <a href="/nespresso-caffeine-chart/">caffeine charts</a> to add your amounts manually.</noscript>
  </section>`+
  qs('How do I count two shots?','For two separate pods, use the plus button to set the quantity to two. A single Double Espresso capsule counts as one pod. Brewing more water through the same capsule does not equal using a second pod.')+
  qs('Can I split a carafe?','The calculator totals whole pods. For two equal portions of a 230 mg carafe, divide by two for about 115 mg in each. Plain milk and ice add volume without adding caffeine. Count any extra coffee separately.'),
  [changes,'double-espresso-caffeine','nespresso-decaf-caffeine']);

const sourceBlock=`<aside class="method"><h2>Sources and serving sizes</h2>
<p>Checked in December 2026. Pod Scout is an independent guide. We use
${link('https://www.nespresso.com/tw/en/faq-product-information','Nespresso’s serving labels')},
${link(chartSource('Original'),'Alvin Bunk’s capsule charts')} and the additional references linked on individual entries. Values can vary by market, sleeve weight and brewing method.</p>
<p>Milligrams measure approximate caffeine in the listed brew. Intensity rates taste on a scale of 1 to 13. “Unknown” means we could not verify an amount.</p></aside>`;
function frame(page){
  const {slug,title,answer,images,body,related}=page;
  const url=base+slug+'/';
  const description=answer.length<162?answer:answer.slice(0,158).replace(/\s+\S*$/,'')+'…';
  const titleTag=title.includes('Nespresso')?title:`Nespresso ${title}`;
  const trail=[['Pod Scout',base],['Caffeine chart',base+chart+'/']];
  if(slug!==chart)trail.push([title,url]);
  const schema={
    '@context':'https://schema.org','@type':'WebPage',name:titleTag,description,url,inLanguage:'en',
    isPartOf:{'@type':'WebSite',name:'Pod Scout',url:base},
    breadcrumb:{'@type':'BreadcrumbList',itemListElement:trail.map(([name,item],i)=>({'@type':'ListItem',position:i+1,name,item}))}
  };
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${clean(titleTag)} | Pod Scout</title>
  <meta name="description" content="${clean(description)}">
  <meta name="theme-color" content="#fff4df">
  <link rel="canonical" href="${url}">
  <link rel="icon" href="/images/mark.svg" type="image/svg+xml">
  <link rel="stylesheet" href="/styles.css">
  <link rel="stylesheet" href="/guides.css">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${clean(titleTag)}">
  <meta property="og:description" content="${clean(description)}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${base}images/${slug===changes?'recipe-guide':'coffee-guide'}.jpg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <script type="application/ld+json">${JSON.stringify(schema).replaceAll('<','\\u003c')}</script>
  <script defer src="/share.js"></script>
  ${slug===calc?'<script defer src="/data.js"></script><script defer src="/calculator.js"></script>':''}
  <script defer src="/guides.js"></script>
</head>
<body class="guidePage">
  <header><nav class="wrap" aria-label="Main">
    <a class="brand" href="/"><img src="/images/mark.svg" width="39" height="39" alt="">Pod Scout</a>
    ${link('/','Pod finder')}${slug===calc?link('/'+chart+'/','Charts'):link('/'+calc+'/','Calculator')}
  </nav>
  <div class="wrap lead"><div>
    ${slug===chart?'<span>Independent coffee guide</span>':link('/'+chart+'/','Nespresso caffeine chart')}
    <h1>${clean(title)}</h1>
    <p>${clean(answer)}</p>
  </div><div class="podStack" aria-hidden="true">${images.map(p=>`<img width="112" height="112" src="/${p.image}" alt="">`).join('')}</div></div></header>
  <main class="wrap guideMain">
    <div class="toolRow"><button class="shareLink" data-share>Share link</button><button class="print">Print</button>${slug===chart?link('/'+changes+'/','Compare sleeve weights'):link('/'+chart+'/','All charts')}</div>
    ${body()}
    ${related.length?'<section><h2>More comparisons</h2>'+topics(related)+'</section>':''}
    ${sourceBlock}
    <footer>${link('/','Search all pods')}${link('/'+chart+'/','Caffeine chart')}${link('/'+calc+'/','Calculator')}</footer>
  </main>
</body></html>`;
}
for(const page of pages){
  mkdirSync(page.slug,{recursive:true});
  write(page.slug+'/index.html',frame(page));
}
const home=read('index.html');
const discovery=`<!-- guides:start -->
    <section class="reading">
      <h2><a href="/${chart}/">Nespresso caffeine charts</a></h2>
      <p>Compare ${numbers.length} caffeine amounts across ${pods.length} capsules. Choose your machine or check the weight printed on your sleeve.</p>
      ${topics([...lines.map(lineSlug),changes,calc])}
      <h3>How much caffeine is in one pod?</h3>
      <p>One 10.8 g Melozio has about 145 mg in a 230 ml mug. The 8.8 g Double Espresso Scuro has about 170 mg in 80 ml. Even a small cup can contain more caffeine than a full mug.</p>
      <div class="textLinks">${['melozio-caffeine','double-espresso-caffeine','strongest-nespresso-pods','nespresso-decaf-caffeine','starbucks-nespresso-caffeine',chart].map(s=>link('/'+s+'/',descriptions.get(s).short)).join('')}</div>
    </section>
    <!-- guides:end -->`;
const starter=spotlight.map(p=>`<article class="card"><div class="identity">${podImg(p)}<div><a class="open" href="${lineLink(p)}" data-open="${p.id}">${clean(p.name)}</a><div class="meta">${p.line} · ${oz[p.ml]} oz</div></div></div><strong>${mg(p)}</strong></article>`).join('');
write('index.html',home.replace(/<!-- guides:start -->[\s\S]*?<!-- guides:end -->/,discovery)
  .replace(/(<section aria-label="Pod results" id="results">)[\s\S]*?<\/section>/,'$1'+starter+'</section>'));
write('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${['',...pages.map(p=>p.slug+'/')].map(path=>'  <url><loc>'+base+path+'</loc></url>').join('\n')}
</urlset>`);
const csvField=v=>'"'+String(v??'').replaceAll('"','""')+'"';
write('pod-scout-caffeine.csv',[
 ['Machine','Pod','Brew ml','Approx caffeine mg','Coffee g','Taste intensity / 13','Earlier caffeine mg','Earlier coffee g','Archived','Reference','Pod Scout'],
 ...pods.map(p=>[p.line,p.name,p.ml,p.mg,p.grams,p.intensity,p.previous?.mg,p.previous?.grams,!!p.archive,sources[p.source][1],base+lineLink(p).slice(1)])
].map(r=>r.map(csvField).join(',')).join('\n'));
console.log('Built',pages.length,'guides and tools for',pods.length,'pods including',previous.length,'recipe changes');
