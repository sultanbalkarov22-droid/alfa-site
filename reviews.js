(()=>{'use strict';
const section=document.querySelector('#reviews');if(!section)return;
const viewport=section.querySelector('.alfa-review-viewport');
const cards=Array.from(section.querySelectorAll('.alfa-review-card'));
const prev=section.querySelector('[data-review-prev]');
const next=section.querySelector('[data-review-next]');
const counter=section.querySelector('.alfa-review-counter');
const dots=section.querySelector('.alfa-review-dots');
if(!viewport||!cards.length||!prev||!next)return;
let index=0,raf=0,targetIndex=null;
const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const visible=()=>window.innerWidth<=640?1:window.innerWidth<=1000?2:3;
const maxIndex=()=>Math.max(0,cards.length-visible());
const gap=()=>parseFloat(getComputedStyle(section.querySelector('.alfa-review-track')).gap)||0;
const step=()=>cards[0].getBoundingClientRect().width+gap();
function render(){
  const limit=maxIndex();index=Math.min(index,limit);
  prev.disabled=index===0;next.disabled=index===limit;
  counter.textContent=(index+1)+'–'+Math.min(cards.length,index+visible())+' / '+cards.length;
  dots.replaceChildren();
  for(let i=0;i<=limit;i++){
    const dot=document.createElement('button');dot.type='button';
    dot.setAttribute('aria-label','Показать отзыв '+(i+1));
    dot.setAttribute('aria-current',String(i===index));
    dot.addEventListener('click',()=>go(i));dots.append(dot);
  }
}
function go(to){index=Math.max(0,Math.min(maxIndex(),to));targetIndex=index;viewport.scrollTo({left:Math.round(index*step()),behavior:reduce?'auto':'smooth'});render()}
prev.addEventListener('click',()=>go(index-1));next.addEventListener('click',()=>go(index+1));
viewport.addEventListener('scroll',()=>{
 if(raf)cancelAnimationFrame(raf);
 raf=requestAnimationFrame(()=>{const n=Math.min(maxIndex(),Math.max(0,Math.round(viewport.scrollLeft/Math.max(1,step()))));if(targetIndex!==null){if(Math.abs(viewport.scrollLeft-targetIndex*step())<3){targetIndex=null;}else return;}if(n!==index){index=n;render()}})
},{passive:true});
let lastVisible=visible();
window.addEventListener('resize',()=>{if(visible()!==lastVisible){lastVisible=visible();targetIndex=null;go(Math.min(index,maxIndex()))}else render()},{passive:true});
viewport.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();go(index+1)}else if(e.key==='ArrowLeft'){e.preventDefault();go(index-1)}});
render();

/* Web Animations API gives a measurable, replayable entrance independent of hash scroll timing. */
const mountain=section.querySelector('.alfa-reviews-mountain img');
const heading=section.querySelector('.alfa-reviews-heading');
const replay=section.querySelector('.alfa-review-replay');
let animations=[],seen=false,loading=false,lastStart=-99999;
function stopAnimations(){for(const a of animations){try{a.cancel()}catch{}}animations=[]}
async function runEntrance(force=false){
 if(reduce||!mountain||!heading)return;
 if(!force&&performance.now()-lastStart<1700)return;
 if(loading&&!force)return;
 loading=true;
 // Image is eagerly loaded, and decode() prevents invisible entrance frames.
 if(mountain.decode){try{await Promise.race([mountain.decode(),new Promise(resolve=>setTimeout(resolve,2000))])}catch{}}
 loading=false;
 if(reduce)return;
 stopAnimations();lastStart=performance.now();
 const ease='cubic-bezier(.16,.84,.18,1)';
 animations.push(mountain.animate([
   {transform:'translate3d(35%,55%,0) scale(.84)',opacity:0,filter:'blur(8px) contrast(1.035)'},
   {transform:'translate3d(0,0,0) scale(1)',opacity:.98,filter:'blur(0px) contrast(1.035)'}
 ],{duration:1900,easing:ease,fill:'none'}));
 animations.push(heading.animate([
   {transform:'translate3d(-44px,14px,0)',opacity:0},
   {transform:'translate3d(0,0,0)',opacity:1}
 ],{duration:830,delay:170,easing:ease,fill:'none'}));
 cards.forEach((card,i)=>animations.push(card.animate([
   {transform:'translate3d(0,100px,0) scale(.93)',opacity:0},
   {transform:'translate3d(0,0,0) scale(1)',opacity:1}
 ],{duration:910,delay:550+i*145,easing:ease,fill:'none'})));
 section.dataset.reviewMotion='playing';
 Promise.allSettled(animations.map(a=>a.finished)).then(()=>{section.dataset.reviewMotion='played'});
}
if(replay)replay.addEventListener('click',()=>runEntrance(true));
if('IntersectionObserver'in window){
 const io=new IntersectionObserver(entries=>{
   for(const entry of entries){
     if(entry.isIntersecting&&entry.intersectionRatio>=.12&&!seen){seen=true;runEntrance()}
     if(!entry.isIntersecting)seen=false;
   }
 },{threshold:[0,.12,.3]});
 io.observe(section);
}else runEntrance();
const navReviews=document.querySelector('a.nav-reviews[href="#reviews"]');
if(navReviews)navReviews.addEventListener('click',()=>setTimeout(()=>runEntrance(true),380));
window.addEventListener('hashchange',()=>{if(location.hash==='#reviews')setTimeout(()=>runEntrance(true),350)});
if(location.hash==='#reviews')setTimeout(()=>runEntrance(true),460);
})();
