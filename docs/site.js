const menu=document.querySelector('#menu'), toggle=document.querySelector('#toggle');
const dropdowns=[...document.querySelectorAll('#menu .nav-dropdown')];
function expand(v){
  if(!v)dropdowns.forEach(d=>d.open=false);
  menu.classList.toggle('open',v);
  toggle.setAttribute('aria-expanded',String(v));
  toggle.textContent=v?'Close':'Menu';
}
toggle.onclick=()=>expand(!menu.classList.contains('open'));
document.addEventListener('keydown',e=>{
  if(e.key!=='Escape')return;
  const opened=dropdowns.find(d=>d.open);if(opened){opened.open=false;opened.querySelector('summary').focus();return}
  if(menu.classList.contains('open')){expand(false);toggle.focus()}
});
dropdowns.forEach(researchMenu=>{
  researchMenu.addEventListener('toggle',()=>{if(researchMenu.open)dropdowns.forEach(d=>{if(d!==researchMenu)d.open=false})});
  document.addEventListener('click',e=>{if(researchMenu.open && !researchMenu.contains(e.target))researchMenu.open=false});
  researchMenu.addEventListener('focusout',e=>{if(e.relatedTarget && !researchMenu.contains(e.relatedTarget))researchMenu.open=false});
  researchMenu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{researchMenu.open=false;if(menu.classList.contains('open'))expand(false)}));
});
const search=document.querySelector('#search');
if(search){
  const pubstatus=document.querySelector('#pubstatus'), kind=document.querySelector('#kind'), year=document.querySelector('#year');
  const papers=Array.from(document.querySelectorAll('.paper'));
  const clean=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
  const contents=papers.map(p=>clean(p.innerText || p.textContent));
  function filter(){
    let matches=0;
    const words=clean(search.value).split(' ');
    papers.forEach((p,i)=>{
      const show=(!pubstatus.value||pubstatus.value===p.dataset.status)&&(!year.value||p.dataset.year===year.value)&&(!kind.value||kind.value===p.dataset.kind)&&words.every(w=>contents[i].includes(w));
      p.hidden=!show;
      if(show)matches++;
    });
    document.querySelector('#count').textContent=matches+' of '+papers.length+' papers';
    document.querySelector('#empty').hidden=matches>0;
  }
  function clearFilters(){search.value=kind.value=pubstatus.value=year.value='';filter()}
  search.oninput=kind.onchange=pubstatus.onchange=year.onchange=filter;
  document.querySelector('#reset').onclick=()=>{clearFilters();search.focus()};
  window.addEventListener('pageshow',()=>{if(location.hash && document.querySelector('.paper:target'))clearFilters();else filter()});
  filter();
}
const c=document.querySelector('canvas'),g=c.getContext('2d'),v=Number(c.dataset.variant);
function draw(){
 const ratio=Math.min(window.devicePixelRatio||1,2);
 const w=c.width=Math.round(c.clientWidth*ratio),h=c.height=Math.round(c.clientHeight*ratio);
 for(let j=0;j<105;j++){
  const t=j/105;
  for(let i=0;i<330;i++){
   const x=i/330,a=9*x+3*t+v*.96,b=Math.exp(-9*(x-.64)**2);
   const y=.51+.27*b*Math.sin(a-1.3)+.13*Math.cos(a*1.8+2*t)*b+.32*(t-.5);
   g.fillStyle=j>73?'#ff883b':j>63?'#ffe3be':'#50bdff';
   g.globalAlpha=Math.min(1,x**2*6)*(.44+.5*Math.cos(t*8)**2);
   g.beginPath();g.arc(x*w,y*h,Math.max(.575*ratio,w/930)*(1+.42*Math.sin(a)),0,Math.PI*2);g.fill();
  }
 }
}
if(g){
 draw();let pending;
 window.addEventListener('resize',()=>{cancelAnimationFrame(pending);pending=requestAnimationFrame(draw)});
}
