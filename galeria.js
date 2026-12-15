/* Salgat – galeria na cały ekran (15.12): czarne tło, pasek miniatur, licznik, płynna zmiana zdjęcia.
   Działa na istniejącym oknie .lb z galerii (funkcja pokaz i przyciski zostają). */
(function(){
  var lb=document.querySelector('.lb'),gal=document.querySelector('.gal');
  if(!lb||!gal||typeof pokaz!=='function')return;
  var zd=[].slice.call(gal.querySelectorAll('button')),im=lb.querySelector('img'),nr=lb.querySelector('.nr');
  lb.classList.add('lb-pro');
  var tyt=document.querySelector('.intro h1'),top=document.createElement('div');
  top.className='lb-top';top.innerHTML='<span class="lb-t"></span><span class="lb-n"></span>';
  lb.appendChild(top);
  top.querySelector('.lb-t').textContent=tyt?tyt.textContent.trim():'Realizacje';
  var pas=document.createElement('div');pas.className='lb-pas';
  zd.forEach(function(b,i){var t=document.createElement('button');t.type='button';t.setAttribute('aria-label','Zdjęcie '+(i+1));
    var m=document.createElement('img');m.src=b.querySelector('img').getAttribute('src');m.alt='';m.loading='lazy';t.appendChild(m);
    t.addEventListener('click',function(){pokaz(i)});pas.appendChild(t)});
  lb.appendChild(pas);
  var miniatury=[].slice.call(pas.children);
  function zaznacz(){var i=(parseInt(nr.textContent,10)||1)-1;top.querySelector('.lb-n').textContent=nr.textContent;
    miniatury.forEach(function(t,j){t.classList.toggle('on',j===i)});
    var a=miniatury[i];if(a&&lb.open)a.scrollIntoView({block:'nearest',inline:'center',behavior:'smooth'})}
  new MutationObserver(zaznacz).observe(nr,{childList:true,characterData:true,subtree:true});
  im.addEventListener('load',function(){im.classList.remove('lb-w');void im.offsetWidth;im.classList.add('lb-w')});
  lb.addEventListener('close',function(){im.classList.remove('lb-w')});
})();
