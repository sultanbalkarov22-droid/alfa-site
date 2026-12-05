const works = [
 {
  "id": "5198",
  "title": "Медали для настольного тенниса",
  "category": "gift"
 },
 {
  "id": "5199",
  "title": "Визитки «Структура»",
  "category": "poly"
 },
 {
  "id": "5200",
  "title": "Фигурные открытки «МАМА»",
  "category": "poly"
 },
 {
  "id": "5201",
  "title": "Пакет ELBRUS CUP",
  "category": "pack"
 },
 {
  "id": "5202",
  "title": "Наградная плакетка",
  "category": "gift"
 },
 {
  "id": "5228",
  "title": "QR-табличка BUKA",
  "category": "sign"
 },
 {
  "id": "5229",
  "title": "QR-табличка PEAK",
  "category": "sign"
 },
 {
  "id": "5230",
  "title": "Ежедневник с гербом",
  "category": "gift"
 },
 {
  "id": "5234",
  "title": "Фирменный конверт STYLEMEN’S",
  "category": "pack"
 },
 {
  "id": "5235",
  "title": "Акриловая визитница MIRAI",
  "category": "sign"
 },
 {
  "id": "5236",
  "title": "Сертификаты «Происхождение»",
  "category": "poly"
 },
 {
  "id": "5237",
  "title": "QR-табличка для кофейни",
  "category": "sign"
 },
 {
  "id": "5238",
  "title": "Деревянный подарочный футляр",
  "category": "gift"
 },
 {
  "id": "5239",
  "title": "Вышивка PANORAMA",
  "category": "brand"
 },
 {
  "id": "5240",
  "title": "Вывеска SINDIKA PLUS",
  "category": "ad"
 },
 {
  "id": "5241",
  "title": "Табличка для отзывов",
  "category": "sign"
 },
 {
  "id": "5242",
  "title": "Пауэрбанк «Мой бизнес»",
  "category": "gift"
 },
 {
  "id": "5243",
  "title": "Красный фирменный ежедневник",
  "category": "gift"
 },
 {
  "id": "nfc-black",
  "title": "Чёрная NFC-табличка",
  "category": "sign"
 },
 {
  "id": "nfc-white",
  "title": "Белая NFC-табличка",
  "category": "sign"
 },
 {
  "id": "27",
  "title": "Презентационные папки",
  "category": "poly"
 },
 {
  "id": "18",
  "title": "Футболка с принтом",
  "category": "brand"
 },
 {
  "id": "14",
  "title": "Кубки и медали",
  "category": "gift"
 },
 {
  "id": "26",
  "title": "Меню ресторана",
  "category": "poly"
 },
 {
  "id": "02",
  "title": "Таблички с QR-кодом",
  "category": "sign"
 },
 {
  "id": "01",
  "title": "Подарочный набор",
  "category": "gift"
 },
 {
  "id": "30",
  "title": "Визитная карточка",
  "category": "poly"
 },
 {
  "id": "35",
  "title": "Фирменные фартуки",
  "category": "brand"
 },
 {
  "id": "36",
  "title": "Машинная вышивка",
  "category": "brand"
 },
 {
  "id": "08",
  "title": "Именные бейджи",
  "category": "sign"
 },
 {
  "id": "24",
  "title": "Рекламные буклеты",
  "category": "poly"
 },
 {
  "id": "12",
  "title": "Акриловая награда",
  "category": "gift"
 },
 {
  "id": "23",
  "title": "Изделие с гравировкой",
  "category": "gift"
 },
 {
  "id": "25",
  "title": "Подарочный сертификат",
  "category": "poly"
 },
 {
  "id": "21",
  "title": "Ручки с логотипом",
  "category": "gift"
 },
 {
  "id": "06",
  "title": "Настольная табличка",
  "category": "sign"
 },
 {
  "id": "11",
  "title": "Ежедневник с гравировкой",
  "category": "gift"
 },
 {
  "id": "28",
  "title": "Печатные карточки",
  "category": "poly"
 },
 {
  "id": "29",
  "title": "Блокнот и ручка",
  "category": "gift"
 },
 {
  "id": "34",
  "title": "Корпоративные подарки",
  "category": "gift"
 },
 {
  "id": "37",
  "title": "Интерьерные панели",
  "category": "ad"
 },
 {
  "id": "38",
  "title": "Ролл-ап для конференции",
  "category": "ad"
 },
 {
  "id": "09",
  "title": "Деревянная настенная ключница",
  "category": "gift"
 },
 {
  "id": "10",
  "title": "Сувенирная награда из акрила и дерева",
  "category": "gift"
 },
 {
  "id": "15",
  "title": "Кубок по теннису",
  "category": "gift"
 },
 {
  "id": "20",
  "title": "Спортивные вымпелы",
  "category": "brand"
 },
 {
  "id": "22",
  "title": "Вымпел с гербом и вышивкой",
  "category": "brand"
 },
 {
  "id": "39",
  "title": "Приглашения с золотистым оформлением",
  "category": "poly"
 }
];
// Original portfolio photographs remain unmodified; HD copies preserve the full frame.
const restoredWorks=new Set(["03","04","05","07","09","10","13","15","16","17","20","22","32","33"]);
const sourceQualityWorks=new Set(["02","03","04","39","40","41"]);
const retouchedWorks=new Set(['01','12','14','23','24','26','27','29','30','37','38']);
const originalFiles={'01':'webp','12':'jpg','14':'jpg','23':'jpg','24':'webp','26':'jpg','27':'jpg','29':'jpg','30':'webp','37':'png','38':'jpg'};
function originalPath(id){return './media/original/work-'+id+'.'+originalFiles[id]}
const imageWidths={"01":[800,1122],"02":[721,721],"03":[800,960],"04":[800,970],"05":[800,1200],"06":[800,1240],"07":[800,902],"08":[800,1650],"09":[800,1200],"10":[800,1200],"11":[800,1240],"12":[800,941],"13":[800,902],"14":[800,941],"15":[800,1200],"16":[800,1200],"17":[800,1200],"18":[800,1240],"19":[800,1240],"20":[800,902],"21":[800,1240],"22":[800,902],"23":[800,1086],"24":[800,1240],"25":[800,1238],"26":[800,941],"27":[800,1086],"28":[800,1650],"29":[800,1086],"30":[800,1240],"31":[800,1240],"32":[800,900],"33":[800,900],"34":[800,1238],"35":[800,1650],"36":[800,1650],"37":[800,1536],"38":[800,941],"39":[800,960],"40":[800,1280],"41":[720,720],"5198":[603,1157],"5199":[603,1157],"5200":[603,1157],"5201":[603,1157],"5202":[603,1157],"5228":[450,864],"5229":[450,864],"5230":[603,1157],"5234":[603,1157],"5235":[603,1157],"5236":[603,1157],"5237":[603,1157],"5238":[603,1157],"5239":[600,1152],"5240":[800,1536],"5241":[451,865],"5242":[451,865],"5243":[451,865],"nfc-black":[619,1125],"nfc-white":[619,1125]};
const imageDimensions={"01":[1122,1402],"02":[721,1280],"03":[960,1280],"04":[970,1280],"05":[1200,1600],"06":[1240,2200],"07":[902,1600],"08":[1650,2200],"09":[1200,674],"10":[1200,1600],"11":[1240,2200],"12":[941,1670],"13":[902,1600],"14":[941,1670],"15":[1200,1600],"16":[1200,1600],"17":[1200,1600],"18":[1240,2200],"19":[1240,2200],"20":[902,1600],"21":[1240,2200],"22":[902,1600],"23":[1086,1448],"24":[1240,2200],"25":[1238,2200],"26":[941,1672],"27":[1086,1448],"28":[1650,2200],"29":[1086,1448],"30":[1240,2200],"31":[1240,2200],"32":[900,1600],"33":[900,1600],"34":[1238,2200],"35":[1650,2200],"36":[1650,2200],"37":[1536,1024],"38":[941,1671],"39":[960,1280],"40":[1280,1280],"41":[720,1280],"5198":[1157,1536],"5199":[1157,1536],"5200":[1157,1536],"5201":[1157,1536],"5202":[1157,1536],"5228":[864,1536],"5229":[864,1536],"5230":[1157,1536],"5234":[1157,1536],"5235":[1157,1536],"5236":[1157,1536],"5237":[1157,1536],"5238":[1157,1536],"5239":[1152,1536],"5240":[1536,1152],"5241":[865,1536],"5242":[865,1536],"5243":[865,1536],"nfc-black":[1125,2000],"nfc-white":[1125,2000]};
function setPhotoDimensions(image,id,catalog=false){const dimensions=catalog&&catalogLandscape[id]?[1536,1024]:imageDimensions[id];if(dimensions){image.width=dimensions[0];image.height=dimensions[1];}}
function workPhotoPath(id,hd=false){
 const [small,full]=imageWidths[id];
 return './media/'+(hd||small===full?'hd/':'thumb/')+'work-'+id+'.webp?v='+(id==='24'?21:id==='30'?20:26);
}
function workSources(id){const [w,hd]=imageWidths[id];return w===hd?`${workPhotoPath(id,true)} ${hd}w`:`${workPhotoPath(id)} ${w}w, ${workPhotoPath(id,true)} ${hd}w`;}
// Separate full-frame landscape photography for products requiring a wider composition.
const catalogLandscape={"01":[1100,1536],"12":[1100,1536],"23":[1100,1536],"29":[1100,1536],"plotter":[1100,1536]};
function catalogPath(id,hd=false){return catalogLandscape[id]?'./media/'+(hd?'hd/':'')+'catalog-'+id+'.webp?v='+(id==='plotter'?10:['01','29'].includes(id)?6:5):workPhotoPath(id,hd)}
function catalogSources(id){if(!catalogLandscape[id])return workSources(id);const [w,hd]=catalogLandscape[id];return w===hd?`${catalogPath(id,true)} ${hd}w`:`${catalogPath(id)} ${w}w, ${catalogPath(id,true)} ${hd}w`}
const categories = {poly:'Полиграфия',brand:'Брендирование',gift:'Сувениры и награды',ad:'Реклама и интерьер',sign:'QR/NFC и таблички',pack:'Упаковка'};
const orderCategory = {poly:'Полиграфия',brand:'Брендирование',gift:'Сувениры и награды',ad:'Реклама и интерьер',sign:'Реклама и интерьер',pack:'Полиграфия'};
const canAnimate=!window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const revealObserver=canAnimate&&'IntersectionObserver' in window?new IntersectionObserver(entries=>{
 entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');revealObserver.unobserve(entry.target)}});
},{threshold:.08,rootMargin:'0px 0px -2% 0px'}):null;
function watchReveal(el){
 if(!revealObserver||el.classList.contains('will-reveal'))return;
 el.classList.add('will-reveal');revealObserver.observe(el);
}
document.querySelectorAll('.motion-reveal').forEach(watchReveal);
const gallery=document.querySelector('#gallery'), more=document.querySelector('#more-works'), count=document.querySelector('#gallery-count');
const pageSize=()=>12;
let filter='all',shown=pageSize();
function renderGallery(){
 const items=works.filter(w=>filter==='all'||w.category===filter);
 if(revealObserver)gallery.querySelectorAll(".work-card").forEach(el=>revealObserver.unobserve(el));
 gallery.replaceChildren();
 items.slice(0,shown).forEach((w,index)=>{
   const b=document.createElement('button');b.type='button';b.className='work-card motion-reveal';b.style.setProperty('--delay',(index%4)*55+'ms');b.setAttribute('aria-label','Открыть: '+w.title);
   const imgBox=document.createElement('div');imgBox.className='work-card-photo';
   const image=document.createElement('img');setPhotoDimensions(image,w.id);image.srcset=workSources(w.id);image.src=workPhotoPath(w.id);image.sizes='(max-width:760px) 46vw, (max-width:900px) 30vw, (max-width:1680px) 23vw, 375px';image.decoding='async';image.alt=w.title;image.loading='lazy';
   image.addEventListener('error',()=>{if(image.dataset.fallbackTried)return;image.dataset.fallbackTried='true';image.removeAttribute('srcset');image.src=workPhotoPath(w.id,true)});
   const zoom=document.createElement('span');zoom.className='work-zoom';zoom.setAttribute('aria-hidden','true');zoom.textContent='+';
   imgBox.append(image,zoom);
   const caption=document.createElement('div');caption.className='work-caption';
   const title=document.createElement('strong');title.textContent=w.title;
   const cat=document.createElement('span');cat.textContent=categories[w.category];caption.append(title,cat);b.append(imgBox,caption);
   b.addEventListener('click',()=>openWork(w));gallery.append(b);watchReveal(b);
 });
 more.hidden=shown>=items.length;more.textContent='Показать все работы ('+items.length+')';count.textContent='Показано '+Math.min(shown,items.length)+' из '+items.length;
}
function applyFilter(value){
 filter=value;shown=pageSize();
 document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===value)));
 renderGallery();
}
document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>applyFilter(button.dataset.filter)));
document.querySelectorAll('[data-jump-filter]').forEach(link=>link.addEventListener('click',()=>applyFilter(link.dataset.jumpFilter)));
more.addEventListener('click',()=>{shown=works.length;renderGallery()});renderGallery();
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
 const caption=button.dataset.caption;
 previewCaption.textContent=caption;catalogPhoto.alt=button.dataset.caption;
 catalogPlaceholder.hidden=true;catalogPhoto.hidden=false;catalogPhoto.classList.add('is-changing');
 const src=catalogPath(id),srcset=catalogSources(id);
 const loaded=new Image();loaded.onload=()=>{if(rev!==previewRevision)return;setPhotoDimensions(catalogPhoto,id,true);catalogPhoto.src=src;catalogPhoto.srcset=srcset;catalogPhoto.sizes='(max-width:760px) 1px, (max-width:1680px) 40vw, 580px';catalogPhoto.classList.remove('is-changing')};loaded.onerror=()=>{if(rev!==previewRevision)return;catalogPhoto.classList.remove('is-changing')};loaded.src=src;
 const figure=document.createElement('figure');figure.className='catalog-mobile-preview';figure.dataset.format=button.dataset.format||'square';
 const image=document.createElement('img');setPhotoDimensions(image,id,true);image.sizes='(max-width:760px) 90vw, 1px';image.srcset=srcset;image.src=src;image.alt=button.dataset.caption;image.loading='eager';image.decoding='async';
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
 if(window.matchMedia('(max-width:760px)').matches)requestAnimationFrame(()=>requestAnimationFrame(()=>{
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
function openWork(w){chosenWork=w;const i=document.getElementById('work-image');setPhotoDimensions(i,w.id);i.src=workPhotoPath(w.id,true);i.removeAttribute('srcset');i.removeAttribute('sizes');i.decoding='async';i.alt=w.title;document.getElementById('work-title').textContent=w.title;document.getElementById('work-category').textContent=categories[w.category];const original=document.getElementById('work-original-link');document.getElementById('work-retouch-note').hidden=!retouchedWorks.has(w.id);if(originalFiles[w.id]){original.href=originalPath(w.id);original.hidden=false}else{original.hidden=true;original.removeAttribute('href')}workDialog.showModal();}
document.getElementById('similar-order').addEventListener('click',()=>{if(!chosenWork)return;workDialog.close();openContact(orderCategory[chosenWork.category],'Хочу обсудить похожий заказ: '+chosenWork.title+'.')});
document.querySelectorAll('dialog').forEach(d=>{d.querySelector('[data-close]').addEventListener('click',()=>d.close());d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}});d.addEventListener('close',()=>{if(!contact.open&&!workDialog.open)document.body.style.overflow=''});});
const observer=new MutationObserver(()=>{document.body.style.overflow=contact.open||workDialog.open?'hidden':''});observer.observe(contact,{attributes:true,attributeFilter:['open']});observer.observe(workDialog,{attributes:true,attributeFilter:['open']});
