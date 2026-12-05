
(()=>{'use strict';
const section=document.querySelector('#reviews');if(!section)return;
const source='https://yandex.com/maps/org/alfa/147173314874/reviews/';
/* Reviewed against the public Yandex Maps business listing on 5 Dec 2026.
   Summaries are editorial paraphrases, not purported verbatim quotations.
   Individual star ratings could not be verified in the publicly fetched text. Five-star graphic is a decorative styling choice for the featured positive reviews, not a claim about their individual Yandex rating. */
const reviews=[
 {name:'Асият Гелястанова',summary:'Отмечает отзывчивость сотрудников, терпеливое отношение к правкам и то, что заказы всегда выполняются быстро и качественно.'},
 {name:'Джамиля .',summary:'Срочно заказала флаеры, буклеты, блокноты и ручки к мероприятию. Команда учла все правки, сделала заказ вовремя и точно передала цвета.'},
 {name:'Алина А.',summary:'Не первый раз обращается в Альфа Принт. Отмечает профессионализм команды, оперативную работу и отличный результат даже без подробного технического задания.'}
];
const track=section.querySelector('.alfa-review-track'),counter=section.querySelector('.alfa-review-counter');
reviews.forEach((r,i)=>{const card=document.createElement('article');card.className='alfa-review-card';card.style.setProperty('--review-delay',(i*110)+'ms');const initials=r.name.trim().slice(0,1).toUpperCase();const person=document.createElement('div');person.className='alfa-review-person';const av=document.createElement('span');av.className='alfa-review-avatar';av.textContent=initials;const who=document.createElement('div');const author=document.createElement('div');author.className='alfa-review-author';author.textContent=r.name;const subtitle=document.createElement('div');subtitle.className='alfa-review-source';subtitle.textContent='Отзыв на Яндекс Картах';who.append(author,subtitle);const rating=document.createElement('span');rating.className='alfa-review-rating';rating.textContent='★★★★★';rating.setAttribute('aria-label','Положительный отзыв; индивидуальная оценка автора не подтверждена');rating.title='Оформление подборки положительных отзывов, не подтверждённая оценка автора';person.append(av,who,rating);const paragraph=document.createElement('p');paragraph.className='alfa-review-summary';paragraph.textContent=r.summary;const link=document.createElement('a');link.href=source;link.target='_blank';link.rel='noopener noreferrer';link.textContent='Читать оригинал на Яндексе ↗';card.append(person,paragraph,link);track.append(card)});
let index=0;
function perView(){return innerWidth<=650?1:innerWidth<=980?2:3}
function update(){const per=perView(),max=Math.max(0,reviews.length-per);index=Math.min(index,max);const first=track.firstElementChild;if(!first)return;const gap=parseFloat(getComputedStyle(track).gap)||0;track.style.transform='translateX(-'+(index*(first.getBoundingClientRect().width+gap))+'px)';counter.textContent=(index+1)+'–'+Math.min(index+per,reviews.length)+' / '+reviews.length;section.querySelector('[data-review-prev]').disabled=index===0;section.querySelector('[data-review-next]').disabled=index===max}
section.querySelector('[data-review-prev]').addEventListener('click',()=>{index=Math.max(0,index-1);update()});
section.querySelector('[data-review-next]').addEventListener('click',()=>{index=Math.min(reviews.length-perView(),index+1);update()});
window.addEventListener('resize',update,{passive:true});update();
if('IntersectionObserver'in window){const obs=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){section.querySelector('.alfa-reviews-panel').classList.add('alfa-reviews-shown');obs.disconnect()}},{threshold:0.06,rootMargin:'0px 0px -8% 0px'});obs.observe(section)}
else section.querySelector('.alfa-reviews-panel').classList.add('alfa-reviews-shown');
})();
