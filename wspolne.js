/* Wspólne zachowania strony Salgat na telefonie */
(function(){
  // 1. Stuknięcie poza polem formularza chowa klawiaturę
  var x0=0,y0=0,pole=/^(INPUT|TEXTAREA|SELECT)$/;
  document.addEventListener('touchstart',function(e){var t=e.touches[0];x0=t.clientX;y0=t.clientY},{passive:true});
  document.addEventListener('touchend',function(e){
    var a=document.activeElement;if(!a||!pole.test(a.tagName))return;
    var t=e.changedTouches[0];if(Math.abs(t.clientX-x0)>10||Math.abs(t.clientY-y0)>10)return;
    if(e.target.closest&&e.target.closest('input,textarea,select,label,button,[contenteditable]'))return;
    a.blur()},{passive:true});

  // 2. Pasek menu na podstronach: chowa się przy przewijaniu w dół, wraca w górę; menu zamyka się po stuknięciu obok
  var h=document.querySelector('.sg-h')||document.querySelector('body>header');
  if(!h||h.id==='top')return; // strona główna ma własną obsługę
  var m=h.querySelector('.sg-menu,.menu'),b=h.querySelector('.sg-bg,.burger');
  var css=document.createElement('style');
  css.textContent='@media(max-width:680px){.sg-h,body>header{transition:transform .3s cubic-bezier(.2,.7,.2,1)}.sg-h.ukryj,body>header.ukryj{transform:translateY(-100%)}}';
  document.head.appendChild(css);
  var zamknij=function(){if(m)m.classList.remove('open');if(b)b.setAttribute('aria-expanded','false');h.classList.remove('menu-on');document.documentElement.classList.remove('menu-blok')};
  if(b&&m)b.addEventListener('click',function(){var o=m.classList.contains('open');document.documentElement.style.setProperty('--hh',h.getBoundingClientRect().bottom+'px');h.classList.toggle('menu-on',o);h.classList.remove('ukryj');document.documentElement.classList.toggle('menu-blok',o)});
  var last=scrollY;
  addEventListener('scroll',function(){var y=scrollY;
    if(innerWidth>680){h.classList.remove('ukryj');last=y;return}
    if(m&&m.classList.contains('open')){if(Math.abs(y-last)>40){zamknij();last=y}return}
    h.classList.toggle('ukryj',y>last&&y>140);last=y},{passive:true});
  document.addEventListener('click',function(e){if(m&&m.classList.contains('open')&&!h.contains(e.target))zamknij()});
  if(m)m.querySelectorAll('a').forEach(function(a){a.addEventListener('click',zamknij)});
})();

// 3. Płynne przewijanie (komputer: kółko i gładzik) – miękki dojazd niezależny od odświeżania ekranu. Telefon – natywnie.
(function(){
  if(matchMedia('(prefers-reduced-motion:reduce)').matches||matchMedia('(hover:none)').matches)return;
  var root=document.documentElement,cel=scrollY,poz=scrollY,leci=false,t0=0,LERP=.1;
  var max=function(){return root.scrollHeight-innerHeight};
  var blok=function(el){for(;el&&el!==document.body&&el!==root;el=el.parentElement){
    var n=el.tagName;if(n==='DIALOG'||n==='CANVAS'||n==='IFRAME'||n==='TEXTAREA'||n==='SELECT'||el.hasAttribute('data-bez-wygladzania'))return true;
    var c=getComputedStyle(el);if(/(auto|scroll)/.test(c.overflowY)&&el.scrollHeight>el.clientHeight+1)return true}return false};
  var klatka=function(t){var dt=t0?Math.min((t-t0)/1000,.05):1/60;t0=t;
    poz+=(cel-poz)*(1-Math.exp(-60*LERP*dt));
    if(Math.abs(cel-poz)<.3){poz=cel;leci=false;t0=0}
    root.style.scrollBehavior='auto';scrollTo(0,poz);
    if(leci)requestAnimationFrame(klatka);else root.style.scrollBehavior=''};
  addEventListener('wheel',function(e){
    if(e.defaultPrevented||e.ctrlKey)return;
    var dx=Math.abs(e.deltaX),dy=Math.abs(e.deltaY);if(dx>dy||e.shiftKey)return;
    if(root.classList.contains('menu-blok')||root.classList.contains('intro')||blok(e.target))return;
    e.preventDefault();
    if(!leci){cel=poz=scrollY}
    var d=e.deltaMode===1?e.deltaY*40:e.deltaMode===2?e.deltaY*innerHeight:e.deltaY;
    cel=Math.max(0,Math.min(max(),cel+d));
    if(!leci){leci=true;t0=0;requestAnimationFrame(klatka)}
  },{passive:false});
  var stop=function(){if(leci){leci=false;t0=0;root.style.scrollBehavior=''}cel=poz=scrollY};
  addEventListener('mousedown',stop,{passive:true});addEventListener('keydown',stop,{passive:true});
  document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('a[href*="#"]'))stop()},true);
  addEventListener('scroll',function(){if(!leci){cel=poz=scrollY}},{passive:true});
  addEventListener('resize',function(){cel=Math.min(cel,max())});
})();
