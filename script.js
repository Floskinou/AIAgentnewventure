const menuButton=document.querySelector('.menu-toggle');
const menu=document.querySelector('.nav-links');
menuButton?.addEventListener('click',()=>{
  const open=menu.classList.toggle('open');
  menuButton.setAttribute('aria-expanded',String(open));
});
menu?.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{
  menu.classList.remove('open');
  menuButton?.setAttribute('aria-expanded','false');
}));

document.querySelector('#year')?.append(new Date().getFullYear());

const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;

document.querySelectorAll('a[href^="#"]').forEach(link=>link.addEventListener('click',event=>{
  const target=document.querySelector(link.getAttribute('href'));
  if(target){
    event.preventDefault();
    target.scrollIntoView({behavior:reduced?'auto':'smooth',block:'start'});
  }
}));

/* Écran d'entrée : agence ou annonceur (page d'accueil uniquement) */
const gate=document.querySelector('.audience-gate');
if(gate){
  const KEY='escale-audience';
  const safe=(store,action,k,v)=>{
    try{return action==='get'?store.getItem(k):store.setItem(k,v);}catch(e){return null;}
  };
  const storedChoice=safe(localStorage,'get',KEY);
  const skipped=safe(sessionStorage,'get',KEY+'-skip')==='1';
  let lastFocus=null;

  const focusables=()=>[...gate.querySelectorAll('.gate-choice,[data-gate-close],.gate-hermes')];
  const openGate=()=>{
    lastFocus=document.activeElement;
    gate.classList.add('is-open');
    document.body.classList.add('gate-open');
    setTimeout(()=>gate.querySelector('.gate-choice')?.focus({preventScroll:true}),80);
  };
  const closeGate=(remember)=>{
    gate.classList.remove('is-open');
    document.body.classList.remove('gate-open');
    if(remember)safe(sessionStorage,'set',KEY+'-skip','1');
    lastFocus?.focus?.({preventScroll:true});
  };

  if(!storedChoice && !skipped && !location.hash)openGate();

  gate.querySelectorAll('[data-gate-close]').forEach(btn=>{
    btn.addEventListener('click',()=>closeGate(true));
  });

  gate.querySelectorAll('.gate-choice').forEach(link=>{
    link.addEventListener('click',event=>{
      const href=link.getAttribute('href');
      if(!href)return;
      event.preventDefault();
      safe(localStorage,'set',KEY,link.dataset.audience||'');
      gate.classList.add('is-leaving');
      setTimeout(()=>{window.location.href=href;},reduced?0:280);
    });
  });

  document.addEventListener('keydown',event=>{
    if(!gate.classList.contains('is-open'))return;
    if(event.key==='Escape'){
      event.preventDefault();
      closeGate(true);
      return;
    }
    if(event.key==='Tab'){
      const items=focusables();
      if(!items.length)return;
      const first=items[0],last=items[items.length-1];
      if(event.shiftKey && document.activeElement===first){event.preventDefault();last.focus();}
      else if(!event.shiftKey && document.activeElement===last){event.preventDefault();first.focus();}
    }
  });

  window.addEventListener('pageshow',event=>{
    if(event.persisted && safe(localStorage,'get',KEY)){
      gate.classList.remove('is-open','is-leaving');
      document.body.classList.remove('gate-open');
    }
  });
}
