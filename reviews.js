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

/* Reproducible CSS animation. Motion remains visible while image and cards fly in. */
const replay=section.querySelector('.alfa-review-replay');
let hasEntered=false,completedTimer=null,lastPlayed=0;
function playReviews(force=false){
 if(reduce&&!force)return;
 if(!force&&performance.now()-lastPlayed<1200)return;
 lastPlayed=performance.now();
 if(completedTimer)clearTimeout(completedTimer);
 // Removing the class, forcing layout, and restoring it reliably restarts CSS keyframes.
 section.classList.remove('reviews-playing');
 void section.offsetWidth;
 section.classList.add('reviews-playing');
 section.dataset.reviewMotion='playing';
 completedTimer=setTimeout(()=>{
   section.classList.remove('reviews-playing');
   section.dataset.reviewMotion='complete';
 },3600);
}
if(replay)replay.addEventListener('click',()=>playReviews(true));
if('IntersectionObserver'in window){
 const io=new IntersectionObserver(entries=>{
   for(const entry of entries){
     if(entry.isIntersecting&&entry.intersectionRatio>=.12&&!hasEntered){hasEntered=true;playReviews()}
     else if(!entry.isIntersecting){hasEntered=false;}
   }
 },{threshold:[0,.12,.3]});
 io.observe(section);
}else playReviews();
const navReviews=document.querySelector('a.nav-reviews[href="#reviews"]');
if(navReviews)navReviews.addEventListener('click',()=>setTimeout(()=>playReviews(true),420));
window.addEventListener('hashchange',()=>{if(location.hash==='#reviews')setTimeout(()=>playReviews(true),400)});
if(location.hash==='#reviews')setTimeout(()=>playReviews(true),480);
})();
