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

// 3. Płynne przewijanie kółkiem myszy (komputer). Telefon, gładzik z dotykiem i ograniczenie ruchu – bez zmian.
(function(){
  if(matchMedia('(prefers-reduced-motion:reduce)').matches||matchMedia('(pointer:coarse)').matches)return;
  var cel=scrollY,poz=scrollY,leci=false,ost=0;
  var max=function(){return document.documentElement.scrollHeight-innerHeight};
  var przewijalny=function(el){for(;el&&el!==document.body&&el!==document.documentElement;el=el.parentElement){
    if(el.tagName==='DIALOG'||el.tagName==='CANVAS'||el.tagName==='IFRAME'||el.tagName==='TEXTAREA'||el.tagName==='SELECT')return true;
    var c=getComputedStyle(el);if(/(auto|scroll)/.test(c.overflowY)&&el.scrollHeight>el.clientHeight+1)return true}return false};
  var krok=function(){poz+=(cel-poz)*.11;if(Math.abs(cel-poz)<.5){poz=cel;leci=false}
    scrollTo({top:poz,behavior:'instant'});if(leci)requestAnimationFrame(krok)};
  addEventListener('wheel',function(e){
    if(e.defaultPrevented||e.ctrlKey||e.shiftKey||Math.abs(e.deltaX)>Math.abs(e.deltaY))return;
    if(document.documentElement.classList.contains('menu-blok')||document.documentElement.classList.contains('intro'))return;
    if(przewijalny(e.target))return;
    // gładzik daje drobne, częste kroki – zostawiamy go przeglądarce
    if(e.deltaMode===0&&Math.abs(e.deltaY)<40&&performance.now()-ost<60){ost=performance.now();if(!leci){cel=poz=scrollY}return}
    ost=performance.now();e.preventDefault();
    if(!leci){cel=poz=scrollY}
    var d=e.deltaMode===1?e.deltaY*40:e.deltaMode===2?e.deltaY*innerHeight:e.deltaY;
    cel=Math.max(0,Math.min(max(),cel+d*1.1));
    if(!leci){leci=true;requestAnimationFrame(krok)}
  },{passive:false});
  // kliknięcie, klawiatura, link do sekcji – przerywa i bierze aktualną pozycję
  ['mousedown','keydown','touchstart'].forEach(function(t){addEventListener(t,function(){leci=false;cel=poz=scrollY},{passive:true})});
  addEventListener('scroll',function(){if(!leci){cel=poz=scrollY}},{passive:true});
})();
