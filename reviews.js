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
if(reduce){section.classList.add('reviews-inview');return}
section.classList.add('reviews-prep');
let shown=false;const show=()=>{if(shown)return;shown=true;requestAnimationFrame(()=>requestAnimationFrame(()=>section.classList.add('reviews-inview')))};
if('IntersectionObserver'in window){const obs=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){obs.disconnect();show()}},{threshold:.35,rootMargin:'0px 0px -4% 0px'});obs.observe(section)}
else show();
if(location.hash==='#reviews')setTimeout(show,440);
const navLink=document.querySelector('a.nav-reviews[href="#reviews"]');
if(navLink)navLink.addEventListener('click',()=>{if(reduce)return;shown=false;section.classList.remove('reviews-inview');setTimeout(show,320)});
window.addEventListener('hashchange',()=>{if(location.hash==='#reviews'&&!reduce){shown=false;section.classList.remove('reviews-inview');setTimeout(show,260)}});
window.addEventListener('pageshow',()=>{if(location.hash==='#reviews')show()},{once:true});
})();