(() => {
  const el=id=>document.getElementById(id);
  const normalize=s=>s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase();
  const featured=['vertuo-melozio','vertuo-double-espresso-chiaro','original-firenze-arpeggio','vertuo-stormio','original-palermo-kazaar'];
  const priority=p=>featured.includes(p.id)?featured.indexOf(p.id):p.archive?9:8;
  const catalog=podData.slice().sort((a,b)=>priority(a)-priority(b)||a.name.localeCompare(b.name,'en'))
    .flatMap(p=>p.previous?[p,{...p,...p.previous,id:p.id+'-earlier',earlier:true}]:[p]);
  const byId=new Map(catalog.map(p=>[p.id,p]));
  const selected=new Map();
  const mg=p=>p.mg===null?'Unknown':p.mg+' mg';
  const search=el('findCoffee'),selection=el('selection'),suggestions=el('suggestions');
  let limit=8;
  function make(tag,cls,text){
    const node=document.createElement(tag);
    if(cls)node.className=cls;
    if(text!==undefined)node.textContent=text;
    return node;
  }
  function title(p){
    const wrap=make('div','podTitle'),img=make('img'),text=make('div','',p.name);
    img.width=img.height=46;img.alt='';img.src='/'+p.image;
    const recipe=p.earlier?'Earlier':p.previous?'Newer':p.archive?'Archive':'';
    text.append(make('span','',[p.line,p.ml+' ml',p.grams?p.grams+' g':'',recipe].filter(Boolean).join(' · ')));
    wrap.append(img,text);
    return wrap;
  }
  function find(){
    const words=normalize(search.value).trim().split(/\s+/);
    const matches=catalog.filter(p=>{
      const text=normalize([p.name,p.alias,p.line,p.type,p.aroma,p.grams,p.earlier?'earlier old':''].join(' '));
      return words.every(word=>text.includes(word));
    });
    suggestions.replaceChildren();
    for(const p of matches.slice(0,limit)){
      const btn=make('button','suggest');
      btn.dataset.id=p.id;
      btn.append(title(p),make('b','',mg(p)),make('span','plus','+'));
      btn.setAttribute('aria-label','Add '+p.name+', '+p.line+', '+(p.grams?p.grams+' g, ':'')+mg(p));
      suggestions.append(btn);
    }
    if(!matches.length)suggestions.append(make('p','','No matches. Try a shorter name or a machine line.'));
    el('showNext').hidden=matches.length<=limit;
  }
  function render(){
    selection.replaceChildren();
    let count=0,unknown=0,sum=0;
    const parts=[];
    for(const [id,qty] of selected){
      const p=byId.get(id);
      count+=qty;
      if(p.mg===null)unknown+=qty;
      else sum+=Math.round(p.mg*100)*qty;
      parts.push(qty===1?id:id+'*'+qty);
      const row=make('div','picked'),name=title(p),steps=make('div','stepper');
      name.lastChild.append(make('span','',mg(p)+' per pod'));
      for(const change of [-1,1]){
        const button=make('button','',change===1?'+':'−');
        button.dataset.id=id;
        button.dataset.change=change;
        button.setAttribute('aria-label',(change>0?'Add one ':'Remove one ')+p.name);
        if(change>0)steps.append(make('b','',qty));
        button.disabled=change>0&&qty>=99;
        steps.append(button);
      }
      row.append(name,steps);
      selection.append(row);
    }
    const result=count&&unknown===count?'Unknown':sum/100+' mg';
    el('totalLabel').textContent=unknown?'Known subtotal':'Total caffeine';
    el('total').textContent=result;
    el('mixNote').textContent=unknown?
      unknown+' of '+count+' pods excluded because the amount is unknown.':
      count?('Approximate caffeine for '+count+(count===1?' pod.':' pods.')):'Choose a pod below to get started.';
    el('resetMix').disabled=!count;
    el('shareMix').hidden=!count;
    el('shareMix').dataset.title='My Nespresso pods · '+result+(unknown?' (incomplete)':'')+' | Pod Scout';
    history.replaceState(null,'',location.pathname+location.search+(parts.length?'#'+parts.join(','):''));
  }
  function change(id,delta){
    const qty=Math.min(99,(selected.get(id)||0)+delta);
    if(qty>0)selected.set(id,qty);else selected.delete(id);
  }
  function restore(){
    selected.clear();
    for(const token of location.hash.slice(1).split(',')){
      const [id,n='1']=token.split('*');
      if(byId.has(id)&&/^[1-9]\d?$/.test(n))change(id,Number(n));
    }
    render();
  }
  search.addEventListener('input',()=>{limit=8;find()});
  el('showNext').addEventListener('click',()=>{limit+=16;find()});
  suggestions.addEventListener('click',e=>{
    const button=e.target.closest('button');
    if(!button)return;
    change(button.dataset.id,1);
    render();
    el('calculator').scrollIntoView({block:'start'});
  });
  selection.addEventListener('click',e=>{
    const button=e.target.closest('button');
    if(!button)return;
    const {id,change:delta}=button.dataset;
    change(id,Number(delta));
    render();
    const next=selection.querySelector('button[data-id="'+id+'"][data-change="'+delta+'"]');
    (next||search).focus({preventScroll:true});
  });
  el('resetMix').addEventListener('click',()=>{selected.clear();search.value='';limit=8;render();find()});
  window.addEventListener('hashchange',restore);
  restore();
  find();
})();
