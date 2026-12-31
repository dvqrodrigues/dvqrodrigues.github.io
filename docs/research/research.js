(() => {
 if(location.hash==='#fluids'){location.replace('../publications/#c21');return}
 const list = document.querySelector('.topic-links');
 const tabs = Array.from(list.querySelectorAll('a'));
 const panels = tabs.map(tab => document.getElementById(tab.hash.slice(1)));
 const nav = document.querySelector('.topics-border');
 if (panels.some(panel => !panel)) return;
 list.setAttribute('role','tablist');
 function select(index,focus=false){
  tabs.forEach((tab,i)=>{
   tab.setAttribute('aria-selected',String(index === i));
   tab.tabIndex = index === i ? 0 : -1;
   panels[i].hidden = index !== i;
  });
  if(focus) tabs[index].focus({preventScroll:true});
 }
 function activate(i){
  if(location.hash !== tabs[i].hash) history.pushState(null,'',tabs[i].hash);
  select(i,true);
  if(nav.getBoundingClientRect().top<0)nav.scrollIntoView({block:'start'});
 }
 function sync(initial=false){
  const index=tabs.findIndex(t=>t.hash===location.hash);
  if(index<0 && location.hash && !initial)return;
  select(Math.max(0,index));
  if(index>=0 && initial)requestAnimationFrame(()=>nav.scrollIntoView({block:'start'}));
 }
 tabs.forEach((tab,i)=>{
  tab.setAttribute('role','tab');
  tab.setAttribute('aria-controls',panels[i].id);
  panels[i].setAttribute('role','tabpanel');
  panels[i].setAttribute('aria-labelledby',tab.id);
  panels[i].tabIndex=0;
  tab.addEventListener('click',event=>{
   if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
   event.preventDefault();activate(i);
  });
  tab.addEventListener('keydown',event=>{
   const keys={ArrowUp:(i+tabs.length-1)%tabs.length,ArrowDown:(i+1)%tabs.length,ArrowLeft:(i+tabs.length-1)%tabs.length,ArrowRight:(i+1)%tabs.length,Home:0,End:tabs.length-1,' ':i};
   if(Object.prototype.hasOwnProperty.call(keys,event.key)){
    event.preventDefault();activate(keys[event.key]);
   }
  });
 });
 sync(true);
 window.addEventListener('hashchange',()=>sync());
 window.addEventListener('popstate',()=>sync());
})();
