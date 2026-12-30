document.documentElement.classList.add('js');

const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Header : ombre au scroll */
const header=document.querySelector('.site-header');
const onScroll=()=>header?.classList.toggle('scrolled',window.scrollY>8);
window.addEventListener('scroll',onScroll,{passive:true});
onScroll();

/* Menu mobile */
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

const yearEl=document.querySelector('#year');
if(yearEl)yearEl.textContent=new Date().getFullYear();

/* Ancres douces */
document.querySelectorAll('a[href^="#"]').forEach(link=>link.addEventListener('click',event=>{
  const href=link.getAttribute('href');
  if(!href||href==='#')return;
  const target=document.querySelector(href);
  if(target){
    event.preventDefault();
    target.scrollIntoView({behavior:reduced?'auto':'smooth',block:'start'});
  }
}));

/* Apparition au scroll */
const reveals=[...document.querySelectorAll('.reveal')];
if(reveals.length){
  if(reduced||!('IntersectionObserver' in window)){
    reveals.forEach(el=>el.classList.add('is-visible'));
  }else{
    const groups=new Map();
    reveals.forEach(el=>{
      const parent=el.parentElement;
      const arr=groups.get(parent)||[];
      arr.push(el); groups.set(parent,arr);
    });
    groups.forEach(arr=>arr.forEach((el,i)=>el.style.setProperty('--reveal-delay',Math.min(i*0.07,0.35)+'s')));
    const io=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    },{threshold:0.12,rootMargin:'0px 0px -6% 0px'});
    reveals.forEach(el=>io.observe(el));
  }
}

/* Démo de conversation (accueil) */
const chat=document.querySelector('#hero-chat');
if(chat){
  const rows=[...chat.querySelectorAll('[data-chat-step]')];
  const replay=chat.querySelector('[data-chat-replay]');
  const delays={1:300,2:1100,3:2300,4:3000,5:3700,6:4700};
  let timers=[];
  const playChat=()=>{
    timers.forEach(clearTimeout); timers=[];
    rows.forEach(r=>r.classList.remove('is-shown'));
    if(reduced){
      rows.forEach(r=>r.classList.add('is-shown'));
      return;
    }
    rows.forEach(r=>{
      const step=Number(r.dataset.chatStep);
      timers.push(setTimeout(()=>r.classList.add('is-shown'),delays[step]||400));
    });
  };
  if('IntersectionObserver' in window){
    const chatIO=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){playChat();chatIO.disconnect();}
      });
    },{threshold:0.2});
    chatIO.observe(chat);
  }else{
    playChat();
  }
  replay?.addEventListener('click',playChat);
}

/* Étapes « Comment ça se passe » */
const stepsRoot=document.querySelector('[data-steps]');
if(stepsRoot){
  const steps=[...stepsRoot.querySelectorAll('.how-step')];
  const panels=[...stepsRoot.querySelectorAll('.how-panel')];
  let current=1, auto=true, timer=null;
  const setStep=n=>{
    current=n;
    steps.forEach(s=>{
      const on=s.dataset.stepTarget===String(n);
      s.classList.toggle('is-active',on);
      s.setAttribute('aria-current',on?'step':'false');
    });
    panels.forEach(p=>p.classList.toggle('is-active',p.dataset.stepPanel===String(n)));
  };
  const startAuto=()=>{
    if(reduced)return;
    clearInterval(timer);
    timer=setInterval(()=>{
      if(auto)setStep(current===steps.length?1:current+1);
    },5200);
  };
  steps.forEach(s=>{
    s.setAttribute('tabindex','0');
    s.setAttribute('role','button');
    const select=()=>{auto=false;setStep(Number(s.dataset.stepTarget));};
    s.addEventListener('click',select);
    s.addEventListener('keydown',e=>{
      if(e.key==='Enter'||e.key===' '){e.preventDefault();select();}
    });
  });
  setStep(1);
  startAuto();
}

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
  const closeGate=remember=>{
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
