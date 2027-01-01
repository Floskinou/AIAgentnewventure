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

/* Vidéo (page agences) : lecteur YouTube chargé uniquement au clic */
document.querySelectorAll('.video-facade').forEach(link=>{
  link.addEventListener('click',event=>{
    const id=link.dataset.youtube;
    if(!id)return;
    event.preventDefault();
    const frame=document.createElement('iframe');
    frame.className='video-embed';
    frame.src='https://www.youtube-nocookie.com/embed/'+encodeURIComponent(id)+'?autoplay=1&rel=0&modestbranding=1&playsinline=1';
    frame.title=link.getAttribute('aria-label')||'Vidéo';
    frame.setAttribute('allow','accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share');
    frame.setAttribute('referrerpolicy','strict-origin-when-cross-origin');
    frame.setAttribute('allowfullscreen','');
    link.replaceWith(frame);
    frame.focus();
  });
});

/* Mesure GA4 (envoyée uniquement après consentement analytique) */
const track=(name,params)=>{
  try{
    if(window.gtag && window['ga-disable-G-4SFKBZC02Z']!==true && window.AutopilConsent && window.AutopilConsent.get && (window.AutopilConsent.get()||{}).analytics){
      window.gtag('event',name,params||{});
    }
  }catch(e){}
};

/* Clics de conversion : Calendly, téléphone, calculateur, formulaire */
document.addEventListener('click',event=>{
  const target=event.target&&event.target.closest?event.target:null;
  if(!target)return;
  const cal=target.closest('a[href*="calendly.com"]');
  if(cal){
    let content='';
    try{content=new URL(cal.href).searchParams.get('utm_content')||'';}catch(e){}
    track('click_calendly',{link_location:content||location.pathname,page_path:location.pathname});
    return;
  }
  const tel=target.closest('a[href^="tel:"]');
  if(tel)track('click_phone',{page_path:location.pathname});
});
document.querySelectorAll('[data-calc]').forEach(shell=>{
  let sent=false;
  shell.addEventListener('input',()=>{
    if(sent)return;
    sent=true;
    track('calculator_use',{calc_type:shell.dataset.calc||'',page_path:location.pathname});
  });
});
if(location.pathname.indexOf('/contact/merci')===0){
  track('generate_lead',{form_name:'contact',page_path:'/contact/'});
}
