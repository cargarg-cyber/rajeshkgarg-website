document.addEventListener("DOMContentLoaded",()=>{
 const menu=document.querySelector(".menu"), links=document.querySelector(".links");
 if(menu&&links){menu.addEventListener("click",()=>{const open=links.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));});links.addEventListener("click",()=>{links.classList.remove("open");menu.setAttribute("aria-expanded","false");});}
 const hero=document.querySelector(".hero"), slides=[...document.querySelectorAll(".slide")], dots=[...document.querySelectorAll(".dot")];
 if(hero&&slides.length){
  let index=0,timer=null,paused=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const pause=document.querySelector("#pause-slide");
  function show(i){index=(i+slides.length)%slides.length; slides.forEach((s,k)=>{s.hidden=k!==index;s.setAttribute("aria-hidden",String(k!==index));});dots.forEach((d,k)=>{if(k===index)d.setAttribute("aria-current","true");else d.removeAttribute("aria-current");});}
  function stop(){clearInterval(timer);timer=null;}
  function start(){stop();if(!paused&&!document.hidden)timer=setInterval(()=>show(index+1),7500);}
  function go(i){show(i);start();}
  function updatePause(){pause.textContent=paused?"▶":"Ⅱ";pause.setAttribute("aria-label",paused?"Play slideshow":"Pause slideshow");}
  dots.forEach((d,k)=>d.addEventListener("click",()=>go(k)));
  document.querySelector("#prev-slide").addEventListener("click",()=>go(index-1));
  document.querySelector("#next-slide").addEventListener("click",()=>go(index+1));
  pause.addEventListener("click",()=>{paused=!paused;updatePause();start();});
  hero.addEventListener("focusin",stop);hero.addEventListener("focusout",e=>{if(!hero.contains(e.relatedTarget))start();});
  let touch=null,hide;
  function reveal(){
    hero.classList.add("peek");
    clearTimeout(hide);
    hide=setTimeout(()=>hero.classList.remove("peek"),2300);
  }
  hero.addEventListener("touchstart",e=>{
    touch=e.touches.length===1?e.touches[0]:null;
    reveal();
  },{passive:true});
  hero.addEventListener("touchend",e=>{
    if(!touch)return;
    const dx=e.changedTouches[0].clientX-touch.clientX,dy=e.changedTouches[0].clientY-touch.clientY;
    touch=null;
    if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.6)go(index+(dx<0?1:-1));
  },{passive:true});
  hero.addEventListener("touchcancel",()=>touch=null);
  hero.addEventListener("keydown",e=>{
    if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();go(index+(e.key==="ArrowLeft"?-1:1));}
  });
  document.addEventListener("visibilitychange",start);show(0);updatePause();start();
 }
 const search=document.querySelector("#resource-search");
 if(search){const sections=[...document.querySelectorAll(".resource-category")];search.addEventListener("input",()=>{let total=0;const q=search.value.toLowerCase().trim();sections.forEach(s=>{let count=0;s.querySelectorAll(".resource-card").forEach(c=>{const match=(s.querySelector("h2").textContent+" "+c.textContent).toLowerCase().includes(q);c.hidden=!match;count+=Number(match);});s.hidden=!count;total+=count;});document.querySelector("#empty-resources").hidden=total!==0;});}
});

const mast=document.querySelector('.header');
function compact(){mast.classList.toggle('compact',scrollY>100)}
compact();
addEventListener('scroll',compact,{passive:true});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.querySelector('.links.open')){document.querySelector('.menu').click();document.querySelector('.menu').focus()}});
const grid=document.querySelector('.news-grid');
if(grid){
 const buttons=[...document.querySelectorAll('.filters button')];
 const saved=[...grid.children].map(node=>({node,topic:node.dataset.topic,title:node.querySelector('h3').textContent,date:Date.parse(node.querySelector('.meta').textContent.split('·')[1].trim()+' GMT')}));
 const note=document.querySelector('.news-note');
 let topic='All',list=saved;
 const home=!!document.querySelector('.hero');
 function render(){
  let shown=list.filter(x=>topic==='All'||x.topic===topic);
  if(home&&topic==='All'){
   const top=[];for(const kind of ['GST','Income Tax','Company Law']){const row=shown.find(x=>x.topic===kind);if(row)top.push(row)}
   for(const row of shown){if(top.length>=3)break;if(!top.includes(row))top.push(row)}
   shown=top.sort((a,b)=>b.date-a.date);
  }
  grid.replaceChildren(...shown.slice(0,home?3:shown.length).map(x=>{if(Number.isFinite(x.date))x.node.dataset.day=new Date(x.date+19800000).toISOString().slice(0,10);return x.node}));
  buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.textContent===topic)));
 }
 buttons.forEach(b=>b.onclick=()=>{topic=b.textContent;render()});
 const dateFmt=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kolkata',day:'2-digit',month:'short',year:'numeric'});
 function card(x){
  const node=document.createElement('article');
  node.className='news-card';node.dataset.topic=x.topic;
  const meta=document.createElement('div'),title=document.createElement('h3'),link=document.createElement('a');
  meta.className='meta';meta.textContent=x.topic+' · '+dateFmt.format(x.date);
  title.textContent=x.title;
  link.className='source-link';link.href=x.url;link.target='_blank';link.rel='noopener noreferrer';link.textContent=x.source+' ↗';
  node.append(meta,title,link);return {...x,node};
 }
 async function update(){
  try{
   const r=await fetch('/updates.js',{cache:'no-store'});
   if(!r.ok)return;
   const rows=(await r.json()).filter(x=>/^https:\/\//.test(x.url)&&Number.isFinite(x.date));
   if(!rows.length)return;
   const seen=new Set();
   list=[...rows.map(card),...saved.filter(s=>!rows.some(x=>x.topic===s.topic && Math.abs(x.date-s.date)<86400000))].sort((a,b)=>b.date-a.date).filter(x=>{
    const k=x.title.toLowerCase().replace(/[^a-z0-9]/g,'').slice(0,80);
    if(seen.has(k))return false;seen.add(k);return true;
   });
   const last=Math.max(...rows.map(x=>Number(x.checked)||x.date));
   note.textContent='Headlines updated · '+new Date(last).toLocaleString('en-IN',{timeZone:'Asia/Kolkata',day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'})+' IST. Sources include official portals and press coverage. Confirm deadlines with the department.';
   render();
  }catch{ /* Retain the last readable edition. */ }
 }
 render();update();setTimeout(update,18000);setInterval(update,900000);
}
