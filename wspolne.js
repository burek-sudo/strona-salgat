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
