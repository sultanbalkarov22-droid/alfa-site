(() => {
  'use strict';
  const main=document.querySelector('.contact-finale-main');
  const marker=document.querySelector('.contact-summit');
  const img=main?.querySelector('.contact-mountain img');
  if(!main||!marker||!img) return;

  const locate=()=>{
    const picture=img.closest('picture');
    const metrics=getComputedStyle(picture);
    const width=img.getBoundingClientRect().width;
    const height=img.getBoundingClientRect().height;
    if(!width||!height)return;
    const right=parseFloat(metrics.right)||0;
    const left=main.clientWidth-right-width;
    const top=window.matchMedia('(max-width:760px)').matches
      ? main.clientHeight-(parseFloat(metrics.bottom)||0)-height
      : (parseFloat(metrics.top)||main.clientHeight/2)-height/2;
    const x=left+width*.495;
    const y=top+height*.067;
    marker.style.setProperty('--summit-x',Math.round(x)+'px');
    marker.style.setProperty('--summit-y',Math.round(y)+'px');
  };
  locate();
  window.addEventListener('load',locate,{once:true});
  img.addEventListener('load',locate,{once:true});
  if('ResizeObserver'in window){const ro=new ResizeObserver(locate);ro.observe(main);ro.observe(img)}
  else window.addEventListener('resize',locate,{passive:true});

  const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
  if(motion.matches)return;
  main.classList.add('peak-ready');
  let playToken=0;
  const enter=()=>{
    const token=++playToken;
    main.classList.remove('peak-in');
    requestAnimationFrame(()=>requestAnimationFrame(()=>{
      if(token===playToken){locate();main.classList.add('peak-in')}
    }));
  };
  const leave=()=>{++playToken;main.classList.remove('peak-in')};
  if('IntersectionObserver'in window){
    const io=new IntersectionObserver(entries=>{
      for(const entry of entries){
        if(entry.isIntersecting) {
          if(!main.classList.contains('peak-in'))enter();
        }else leave();
      }
    },{threshold:.18,rootMargin:'0px 0px -2% 0px'});
    io.observe(main);
  }else enter();
  document.querySelectorAll('a[href="#contacts"]').forEach(a=>a.addEventListener('click',()=>{
    leave();setTimeout(enter,280);
  }));
  window.addEventListener('hashchange',()=>{
    if(location.hash==='#contacts'){leave();setTimeout(enter,320)}
  });
  if(location.hash==='#contacts')setTimeout(enter,420);
})();