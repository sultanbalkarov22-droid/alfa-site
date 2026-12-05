
(()=>{'use strict';
const section=document.querySelector('#reviews');if(!section)return;
const source='https://yandex.com/maps/org/alfa/147173314874/reviews/';
/* Reviewed against the public Yandex Maps business listing on 5 Dec 2026.
   Summaries are editorial paraphrases, not purported verbatim quotations.
   Individual star ratings are not displayed because source extraction did not verify them. */
const reviews=[
 {name:'Залим Бекулов',summary:'Дизайн, согласование макета и изготовление 50 экземпляров за один день. Автор особо отметил оперативность и сервис.'},
 {name:'Джамиля .',summary:'Для мероприятия срочно подготовили флаеры, буклеты, блокноты и ручки. Автор отмечает точную цветопередачу и учтённые правки.'},
 {name:'Мадина Чеченова',summary:'Заказывала наклейки, шоколадки и ленты. Осталась довольна скоростью работы, общением и помощью дизайнера.'},
 {name:'Zuz',summary:'Заказывала таблички для сбора отзывов. Особенно понравились быстрая доставка, удобство использования и оплата при получении.'},
 {name:'Анжела Жеттеева',summary:'Заказывала меню и визитки с дизайном в короткие сроки. Подчеркнула качество продукции и внимательное обслуживание.'},
 {name:'Хетаг',summary:'Для собственной игры изготовили карточки и банкноты. Автор высоко оценил заинтересованность сотрудников и соблюдение сроков.'}
];
const track=section.querySelector('.alfa-review-track'),counter=section.querySelector('.alfa-review-counter');
reviews.forEach(r=>{const card=document.createElement('article');card.className='alfa-review-card';const initials=r.name.trim().slice(0,1).toUpperCase();const person=document.createElement('div');person.className='alfa-review-person';const av=document.createElement('span');av.className='alfa-review-avatar';av.textContent=initials;const who=document.createElement('div');const author=document.createElement('div');author.className='alfa-review-author';author.textContent=r.name;const subtitle=document.createElement('div');subtitle.className='alfa-review-source';subtitle.textContent='Отзыв на Яндекс Картах';who.append(author,subtitle);person.append(av,who);const paragraph=document.createElement('p');paragraph.className='alfa-review-summary';paragraph.textContent=r.summary;const link=document.createElement('a');link.href=source;link.target='_blank';link.rel='noopener noreferrer';link.textContent='Читать оригинал на Яндексе ↗';card.append(person,paragraph,link);track.append(card)});
let index=0;
function perView(){return innerWidth<=650?1:innerWidth<=980?2:3}
function update(){const per=perView(),max=Math.max(0,reviews.length-per);index=Math.min(index,max);const first=track.firstElementChild;if(!first)return;const gap=parseFloat(getComputedStyle(track).gap)||0;track.style.transform='translateX(-'+(index*(first.getBoundingClientRect().width+gap))+'px)';counter.textContent=(index+1)+'–'+Math.min(index+per,reviews.length)+' / '+reviews.length;section.querySelector('[data-review-prev]').disabled=index===0;section.querySelector('[data-review-next]').disabled=index===max}
section.querySelector('[data-review-prev]').addEventListener('click',()=>{index=Math.max(0,index-1);update()});
section.querySelector('[data-review-next]').addEventListener('click',()=>{index=Math.min(reviews.length-perView(),index+1);update()});
window.addEventListener('resize',update,{passive:true});update();
if('IntersectionObserver'in window){const obs=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){section.querySelector('.alfa-reviews-panel').classList.add('alfa-reviews-shown');obs.disconnect()}},{threshold:.13});obs.observe(section)}
else section.querySelector('.alfa-reviews-panel').classList.add('alfa-reviews-shown');
})();
