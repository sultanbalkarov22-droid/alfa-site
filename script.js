const works = [
 {id:'27',title:'Презентационные папки',category:'poly'},
 {id:'18',title:'Футболка с принтом',category:'brand'},
 {id:'14',title:'Кубки и медали',category:'gift'},
 {id:'26',title:'Меню ресторана',category:'poly'},
 {id:'02',title:'Таблички с QR-кодом',category:'ad'},
 {id:'01',title:'Подарочный набор',category:'gift'},
 {id:'30',title:'Визитная карточка',category:'poly'},
 {id:'35',title:'Фирменные фартуки',category:'brand'},
 {id:'36',title:'Машинная вышивка',category:'brand'},
 {id:'08',title:'Именные бейджи',category:'ad'},
 {id:'24',title:'Рекламные буклеты',category:'poly'},
 {id:'12',title:'Акриловая награда',category:'gift'},
 {id:'23',title:'Изделие с гравировкой',category:'gift'},
 {id:'25',title:'Подарочный сертификат',category:'poly'},
 {id:'21',title:'Ручки с логотипом',category:'brand'},
 {id:'06',title:'Настольная табличка',category:'ad'},
 {id:'11',title:'Ежедневник с гравировкой',category:'gift'},
 {id:'28',title:'Печатные карточки',category:'poly'},
 {id:'19',title:'Футболка с принтом',category:'brand'},
 {id:'29',title:'Блокнот и ручка',category:'poly'},
 {id:'34',title:'Корпоративные подарки',category:'gift'},
 {id:'37',title:'Интерьерные панели',category:'ad'},
 {id:'38',title:'Ролл-ап для конференции',category:'ad'},
 {id:'03',title:'Карточка косметолога',category:'poly'},
 {id:'04',title:'Комплект карточек и упаковки',category:'poly'},
 {id:'05',title:'Изделие из дерева с лазерной гравировкой',category:'gift'},
 {id:'07',title:'Ролл-ап для конференции',category:'ad'},
 {id:'09',title:'Деревянная настенная ключница',category:'gift'},
 {id:'10',title:'Сувенирная награда из акрила и дерева',category:'gift'},
 {id:'13',title:'Кубок жилого комплекса «Квартал»',category:'gift'},
 {id:'15',title:'Кубок по теннису',category:'gift'},
 {id:'16',title:'Комплект спортивных наград',category:'gift'},
 {id:'17',title:'Медали для теннисного турнира',category:'gift'},
 {id:'20',title:'Спортивные вымпелы',category:'gift'},
 {id:'22',title:'Вымпел с гербом и вышивкой',category:'gift'},
 {id:'31',title:'Печатные материалы для конференции',category:'poly'},
 {id:'32',title:'Ролл-ап MissMira',category:'ad'},
 {id:'33',title:'Ролл-ап BALA HARA',category:'ad'},
 {id:'39',title:'Приглашения с золотистым оформлением',category:'poly'},
 {id:'40',title:'Фирменный подарочный набор в упаковке',category:'gift'},
 {id:'41',title:'Образец цветной печати',category:'poly'}
];
// Original portfolio photographs remain unmodified; HD copies preserve the full frame.
const restoredWorks=new Set(["03","04","05","07","09","10","13","15","16","17","20","22","32","33"]);
const sourceQualityWorks=new Set(["02","03","04","39","40","41"]);
const retouchedWorks=new Set(['01','12','14','23','26','27','29','37','38']);
const originalFiles={'01':'webp','12':'jpg','14':'jpg','23':'jpg','26':'jpg','27':'jpg','29':'jpg','37':'png','38':'jpg'};
function originalPath(id){return './media/original/work-'+id+'.'+originalFiles[id]}
const imageWidths={"10":[600,1200],"11":[705,1240],"12":[704,941],"13":[451,902],"14":[704,941],"15":[600,1200],"16":[600,1200],"17":[600,1200],"18":[705,1240],"19":[705,1240],"20":[451,902],"21":[705,1240],"22":[451,902],"23":[937,1086],"24":[705,1240],"25":[703,1238],"26":[703,941],"27":[900,1086],"28":[938,1650],"29":[937,1086],"30":[705,1240],"31":[705,1240],"32":[450,900],"33":[450,900],"34":[703,1238],"35":[938,1650],"36":[938,1650],"37":[1100,1536],"38":[704,941],"39":[960,960],"40":[1280,1280],"41":[720,720],"01":[1000,1122],"06":[705,1240],"08":[938,1650],"02":[721,721],"03":[960,960],"04":[970,970],"05":[600,1200],"07":[451,902],"09":[600,1200]};
const imageDimensions={"10":[1200,1600],"11":[1240,2200],"12":[941,1670],"13":[902,1600],"14":[941,1670],"15":[1200,1600],"16":[1200,1600],"17":[1200,1600],"18":[1240,2200],"19":[1240,2200],"20":[902,1600],"21":[1240,2200],"22":[902,1600],"23":[1086,1448],"24":[1240,2200],"25":[1238,2200],"26":[941,1672],"27":[1086,1448],"28":[1650,2200],"29":[1086,1448],"30":[1240,2200],"31":[1240,2200],"32":[900,1600],"33":[900,1600],"34":[1238,2200],"35":[1650,2200],"36":[1650,2200],"37":[1536,1024],"38":[941,1671],"39":[960,1280],"40":[1280,1280],"41":[720,1280],"01":[1122,1402],"02":[721,1280],"06":[1240,2200],"08":[1650,2200],"03":[960,1280],"04":[970,1280],"05":[1200,1600],"07":[902,1600],"09":[1200,674]};
function setPhotoDimensions(image,id,catalog=false){const dimensions=catalog&&catalogLandscape[id]?[1536,1024]:imageDimensions[id];if(dimensions){image.width=dimensions[0];image.height=dimensions[1];}}
function workPhotoPath(id,hd=false){if(sourceQualityWorks.has(id))return './media/hd/work-'+id+'.webp?v=15';if(!hd&&restoredWorks.has(id))return './assets/work-'+id+'.jpg';return './media/'+(hd?'hd/':'')+'work-'+id+'.webp'+(id==='27'?'?v=13':['01','29'].includes(id)?'?v=6':id==='23'?'?v=5':retouchedWorks.has(id)?'?v=4':'')}
function workSources(id){const [w,hd]=imageWidths[id];return w===hd?`${workPhotoPath(id,true)} ${hd}w`:`${workPhotoPath(id)} ${w}w, ${workPhotoPath(id,true)} ${hd}w`}
// Separate full-frame landscape photography for products requiring a wider composition.
const catalogLandscape={"01":[1100,1536],"12":[1100,1536],"23":[1100,1536],"29":[1100,1536],"plotter":[1100,1536]};
function catalogPath(id,hd=false){return catalogLandscape[id]?'./media/'+(hd?'hd/':'')+'catalog-'+id+'.webp?v='+(id==='plotter'?10:['01','29'].includes(id)?6:5):workPhotoPath(id,hd)}
function catalogSources(id){if(!catalogLandscape[id])return workSources(id);const [w,hd]=catalogLandscape[id];return w===hd?`${catalogPath(id,true)} ${hd}w`:`${catalogPath(id)} ${w}w, ${catalogPath(id,true)} ${hd}w`}
const categories = {poly:'Полиграфия',brand:'Брендирование',gift:'Сувениры и награды',ad:'Таблички и реклама'};
const orderCategory = {poly:'Полиграфия',brand:'Брендирование',gift:'Сувениры и награды',ad:'Реклама и интерьер'};
const gallery=document.querySelector('#gallery'), more=document.querySelector('#more-works'), count=document.querySelector('#gallery-count');
const pageSize=()=>works.length;
let filter='all',shown=pageSize();
function renderGallery(){
 const items=works.filter(w=>filter==='all'||w.category===filter);
 gallery.replaceChildren();
 items.slice(0,shown).forEach((w,index)=>{
   const b=document.createElement('button');b.type='button';b.className='work-card';b.setAttribute('aria-label','Открыть: '+w.title);
   const imgBox=document.createElement('div');imgBox.className='work-card-photo';
   const image=document.createElement('img');setPhotoDimensions(image,w.id);image.src=workPhotoPath(w.id,true);image.srcset=workSources(w.id);image.sizes='(max-width:720px) 46vw, (max-width:1100px) 30vw, 28vw';image.decoding='async';image.alt=w.title;image.loading=index<6?'eager':'lazy';image.fetchPriority=index<4?'high':'auto';
   image.addEventListener('error',()=>{if(image.dataset.fallbackTried)return;image.dataset.fallbackTried='true';image.removeAttribute('srcset');image.src=restoredWorks.has(w.id)?'./assets/work-'+w.id+'.jpg':'./media/work-'+w.id+'.webp'});
   const zoom=document.createElement('span');zoom.className='work-zoom';zoom.setAttribute('aria-hidden','true');zoom.textContent='+';
   imgBox.append(image,zoom);
   const caption=document.createElement('div');caption.className='work-caption';
   const title=document.createElement('strong');title.textContent=w.title;
   const cat=document.createElement('span');cat.textContent=categories[w.category];caption.append(title,cat);b.append(imgBox,caption);
   b.addEventListener('click',()=>openWork(w));gallery.append(b);
 });
 more.hidden=shown>=items.length;count.textContent=Math.min(shown,items.length)+' из '+items.length+' работ';
}
document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{
 filter=button.dataset.filter;shown=pageSize();document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));renderGallery();
}));
more.addEventListener('click',()=>{shown+=pageSize();renderGallery()});renderGallery();
// Accessible, single-open production catalogue. Each tab remembers its selected direction.
const catalogTabs=[...document.querySelectorAll('[data-catalog-tab]')];
const catalogTriggers=[...document.querySelectorAll('.catalog-trigger')];
const previewCount=document.querySelector('#catalog-preview-count'),previewTitle=document.querySelector('#catalog-preview-title'),previewCaption=document.querySelector('#catalog-photo-caption'),catalogPhoto=document.querySelector('#catalog-photo'),catalogPlaceholder=document.querySelector('.catalog-photo-placeholder');
function pluralPositions(n){const k=n%100;return n+' '+(k>=11&&k<=14?'позиций':n%10===1?'позиция':n%10>=2&&n%10<=4?'позиции':'позиций')}
let previewRevision=0;
function updateCatalogPreview(button){
 const rev=++previewRevision,id=button.dataset.image;
 previewCount.textContent=pluralPositions(Number(button.dataset.count));previewTitle.textContent=button.dataset.catalogTitle;
 const original=document.getElementById('catalog-original-link');original.hidden=!originalFiles[id];if(originalFiles[id])original.href=originalPath(id);
 const wrap=document.getElementById('catalog-preview-image');wrap.dataset.format=button.dataset.format||'square';
 document.querySelectorAll('.catalog-mobile-preview').forEach(el=>el.remove());
 if(!id){catalogPhoto.hidden=true;catalogPlaceholder.hidden=false;previewCaption.textContent='Уточним подходящий материал и исполнение';return}
 const caption=button.dataset.caption+(button.dataset.credit?'':' · пример работы');
 previewCaption.textContent=caption;catalogPhoto.alt=button.dataset.caption;
 catalogPlaceholder.hidden=true;catalogPhoto.hidden=false;catalogPhoto.classList.add('is-changing');
 const src=catalogPath(id),srcset=catalogSources(id);
 const loaded=new Image();loaded.onload=()=>{if(rev!==previewRevision)return;setPhotoDimensions(catalogPhoto,id,true);catalogPhoto.src=src;catalogPhoto.srcset=srcset;catalogPhoto.sizes='(max-width:820px) 1px, (max-width:1600px) 30vw, 530px';catalogPhoto.classList.remove('is-changing')};loaded.onerror=()=>{if(rev!==previewRevision)return;catalogPhoto.classList.remove('is-changing')};loaded.src=src;
 const figure=document.createElement('figure');figure.className='catalog-mobile-preview';figure.dataset.format=button.dataset.format||'square';
 const image=document.createElement('img');setPhotoDimensions(image,id,true);image.sizes='(max-width:820px) 90vw, 1px';image.srcset=srcset;image.src=src;image.alt=button.dataset.caption;image.loading='eager';image.decoding='async';
 const figcaption=document.createElement('figcaption');figcaption.textContent=caption;
 if(originalFiles[id]){const a=document.createElement('a');a.href=originalPath(id);a.target='_blank';a.rel='noopener noreferrer';a.textContent='Оригинал';figcaption.append(document.createElement('br'),a)}
 figure.append(image,figcaption);document.getElementById(button.getAttribute('aria-controls')).querySelector('p').after(figure);
}
updateCatalogPreview(catalogTriggers.find(b=>b.getAttribute('aria-expanded')==='true'));
function openDirection(button){
 const group=button.closest('.catalog-group');group.querySelectorAll('.catalog-trigger').forEach(b=>{const selected=b===button;b.setAttribute('aria-expanded',String(selected));b.closest('.catalog-item').classList.toggle('is-open',selected);document.getElementById(b.getAttribute('aria-controls')).hidden=!selected});updateCatalogPreview(button);
}
catalogTriggers.forEach(button=>button.addEventListener('click',()=>{
 if(button.getAttribute('aria-expanded')==='true'){button.setAttribute('aria-expanded','false');button.closest('.catalog-item').classList.remove('is-open');document.getElementById(button.getAttribute('aria-controls')).hidden=true;return}
 openDirection(button);
 // When the previous section collapses on a phone, keep the newly opened heading and picture in view.
 if(window.matchMedia('(max-width:820px)').matches)requestAnimationFrame(()=>requestAnimationFrame(()=>{
   const top=button.getBoundingClientRect().top;
   if(top<16||top>window.innerHeight*.55)button.scrollIntoView({block:'start',behavior:window.matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});
 }));
}));
function selectCatalogTab(button,focus=false){
 catalogTabs.forEach(b=>{const selected=b===button;b.setAttribute('aria-selected',String(selected));b.tabIndex=selected?0:-1;document.getElementById(b.getAttribute('aria-controls')).hidden=!selected});
 const group=document.getElementById(button.getAttribute('aria-controls'));const active=group.querySelector('.catalog-trigger[aria-expanded="true"]')||group.querySelector('.catalog-trigger');openDirection(active);if(focus)button.focus();
}
catalogTabs.forEach((b,i)=>{b.addEventListener('click',()=>selectCatalogTab(b));b.addEventListener('keydown',e=>{let next;if(e.key==='ArrowRight')next=(i+1)%catalogTabs.length;else if(e.key==='ArrowLeft')next=(i+catalogTabs.length-1)%catalogTabs.length;else if(e.key==='Home')next=0;else if(e.key==='End')next=catalogTabs.length-1;else return;e.preventDefault();selectCatalogTab(catalogTabs[next],true)})});
const menu=document.querySelector('.menu-toggle'), nav=document.querySelector('#nav');
function closeMenu(){menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Открыть меню');nav.classList.remove('open')}
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='true';if(open)closeMenu();else{menu.setAttribute('aria-expanded','true');menu.setAttribute('aria-label','Закрыть меню');nav.classList.add('open')}});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
const contact=document.getElementById('contact-dialog'),workDialog=document.getElementById('work-dialog'),context=document.getElementById('order-context'),copyTopic=document.getElementById('copy-order-topic'),copyStatus=document.getElementById('copy-order-status');
let chosenWork=null;
let orderTopic='';
function openContact(type='',description=''){
 closeMenu();
 orderTopic=description||type;
 context.textContent=orderTopic;
 context.hidden=!orderTopic;
 copyTopic.hidden=!orderTopic;
 copyStatus.textContent='';
 if(!contact.open)contact.showModal();
}
document.querySelectorAll('[data-contact]').forEach(b=>b.addEventListener('click',()=>openContact(b.dataset.service||'',b.dataset.description||'')));
copyTopic.addEventListener('click',async()=>{
 if(!orderTopic)return;
 try{await navigator.clipboard.writeText(orderTopic);copyStatus.textContent='Тема скопирована. Вставьте её в выбранном приложении.'}
 catch{copyStatus.textContent='Не удалось скопировать автоматически. Вы можете выделить тему и скопировать её вручную.'}
});
function openWork(w){chosenWork=w;const i=document.getElementById('work-image');setPhotoDimensions(i,w.id);i.src=workPhotoPath(w.id,true);i.srcset=workSources(w.id);i.sizes='(max-width:840px) 92vw, 60vw';i.decoding='async';i.alt=w.title;document.getElementById('work-title').textContent=w.title;document.getElementById('work-category').textContent=categories[w.category];const original=document.getElementById('work-original-link');document.getElementById('work-retouch-note').hidden=!retouchedWorks.has(w.id);if(originalFiles[w.id])original.href=originalPath(w.id);workDialog.showModal();}
document.getElementById('similar-order').addEventListener('click',()=>{if(!chosenWork)return;workDialog.close();openContact(orderCategory[chosenWork.category],'Хочу обсудить похожий заказ: '+chosenWork.title+'.')});
document.querySelectorAll('dialog').forEach(d=>{d.querySelector('[data-close]').addEventListener('click',()=>d.close());d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}});d.addEventListener('close',()=>{if(!contact.open&&!workDialog.open)document.body.style.overflow=''});});
const observer=new MutationObserver(()=>{document.body.style.overflow=contact.open||workDialog.open?'hidden':''});observer.observe(contact,{attributes:true,attributeFilter:['open']});observer.observe(workDialog,{attributes:true,attributeFilter:['open']});

// A short, motion-safe reveal on entry, plus subtle depth on the opening photograph.
const canAnimate=!window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if(canAnimate && 'IntersectionObserver' in window){
  const revealObserver=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');revealObserver.unobserve(entry.target)}});
  },{threshold:.12});
  document.querySelectorAll('.motion-reveal').forEach(el=>{el.classList.add('will-reveal');revealObserver.observe(el)});
}
if(canAnimate && window.matchMedia('(min-width: 900px) and (hover: hover)').matches){
 const hero=document.querySelector('.hero-full'), bg=document.querySelector('.hero-background');
 let queued=false;
 const update=()=>{queued=false;const y=Math.min(window.scrollY,hero.offsetHeight);bg.style.setProperty('--shift',Math.round(y*.11)+'px')};
 window.addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(update)}},{passive:true});
}
