// Sharing always uses the production hostname, even from a local preview.
document.addEventListener('click',async event=>{
  const button=event.target.closest('[data-share]');
  if(!button)return;
  const url=new URL(button.dataset.share||location.pathname+location.hash,'https://espresso-a6v.pages.dev/').href;
  const title=button.dataset.title||document.title;
  try {
    if(navigator.share){
      await navigator.share({title,text:title,url});
    } else {
      await navigator.clipboard.writeText(url);
      const label=button.textContent;
      button.disabled=true;
      button.textContent='Link copied';
      setTimeout(()=>{button.textContent=label;button.disabled=false},1800);
    }
  } catch(error) {
    if(error.name!=='AbortError')window.prompt('Copy this link',url);
  }
});
