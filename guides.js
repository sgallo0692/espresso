(() => {
  document.querySelector('.print').addEventListener('click',()=>window.print());
  const search=document.querySelector('.refine input');
  if(!search)return;
  const normalize=s=>s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase();
  const groups=document.querySelectorAll('.group');
  const entries=Array.from(document.querySelectorAll('.entry'),node=>({
    node,text:normalize(node.textContent+' '+node.dataset.search)
  }));
  function filter(){
    const words=normalize(search.value).trim().split(/\s+/);
    let count=0;
    for (const {node,text} of entries){
      node.hidden=!words.every(word=>text.includes(word));
      if(!node.hidden)count++;
    }
    for(const section of groups)section.hidden=!section.querySelector('.entry:not([hidden])');
    document.querySelector('.refine span').textContent=count+(count===1?' pod':' pods');
    document.getElementById('noMatch').hidden=count!==0;
  }
  search.addEventListener('input',filter);
  document.querySelector('.jumps')?.addEventListener('click',e=>{
    if(e.target.closest('a')){search.value='';filter()}
  });
  window.addEventListener('hashchange',()=>{
    const target=document.getElementById(location.hash.slice(1));
    if(target?.closest('[hidden]')){search.value='';filter();target.scrollIntoView()}
  });
  filter();
})();
