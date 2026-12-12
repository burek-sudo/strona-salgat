/* Załączniki w formularzach Salgat: tylko zdjęcia, razem do 15 MB, każde można usunąć.
   Użycie: <input type="file" data-zdjecia multiple accept="image/*"> – skrypt sam dopisze listę pod polem. */
(function(){
  var MAX=15*1024*1024, OBRAZ=/\.(jpe?g|png|heic|heif|webp|bmp|gif|tiff?)$/i;
  var css=document.createElement('style');
  css.textContent='.pliki{list-style:none;margin:10px 0 0;padding:0;display:grid;gap:6px}'+
    '.pliki li{display:flex;align-items:center;gap:10px;padding:6px 6px 6px 8px;border:1px solid #e4ded6;border-radius:4px;background:#fff;font-size:14px}'+
    '.pliki img{width:44px;height:44px;object-fit:cover;border-radius:3px;flex:none;background:#f4efe9}'+
    '.pliki span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'+
    '.pliki small{color:#6b7278;white-space:nowrap}'+
    '.pliki button{flex:none;border:1px solid #e4ded6;background:#fff;color:#24282c;font:inherit;font-size:13.5px;font-weight:700;padding:0 12px;min-height:40px;border-radius:3px;cursor:pointer}'+
    '.pliki button:hover{border-color:#24282c}'+
    '.pl-info{font-size:13px;color:#6b7278;margin-top:6px}.pl-info.zle{color:#a3261b;font-weight:600;white-space:pre-line}';
  document.head.appendChild(css);
  var mb=function(b){return (b/1048576).toLocaleString('pl-PL',{maximumFractionDigits:1})+' MB'};
  document.querySelectorAll('input[type=file][data-zdjecia]').forEach(function(inp){
    var pliki=[], ul=document.createElement('ul'), info=document.createElement('p');
    ul.className='pliki';info.className='pl-info';
    inp.insertAdjacentElement('afterend',ul);ul.insertAdjacentElement('afterend',info);
    var opis=function(bledy){var s=pliki.reduce(function(a,f){return a+f.size},0);
      info.classList.toggle('zle',!!bledy.length);
      info.textContent=bledy.length?bledy.join('\n'):(pliki.length?'Razem '+mb(s)+' z 15 MB.':'Tylko zdjęcia (JPG, PNG, HEIC), razem do 15 MB.')};
    var odswiez=function(bledy){
      try{var dt=new DataTransfer();pliki.forEach(function(f){dt.items.add(f)});inp.files=dt.files}catch(e){}
      ul.querySelectorAll('img').forEach(function(i){URL.revokeObjectURL(i.src)});ul.innerHTML='';
      pliki.forEach(function(f,i){var li=document.createElement('li'),im=document.createElement('img'),n=document.createElement('span'),r=document.createElement('small'),b=document.createElement('button');
        im.alt='';im.src=URL.createObjectURL(f);n.textContent=f.name;r.textContent=mb(f.size);
        b.type='button';b.textContent='Usuń';b.setAttribute('aria-label','Usuń zdjęcie '+f.name);
        b.onclick=function(){pliki.splice(i,1);odswiez([])};
        li.append(im,n,r,b);ul.appendChild(li)});
      opis(bledy||[])};
    inp.addEventListener('change',function(){var bledy=[];
      Array.prototype.forEach.call(inp.files,function(f){
        if(pliki.some(function(x){return x.name===f.name&&x.size===f.size}))return;
        if(!(/^image\//.test(f.type)||OBRAZ.test(f.name))){bledy.push(f.name+' – można dodać tylko zdjęcia.');return}
        var s=pliki.reduce(function(a,x){return a+x.size},0);
        if(s+f.size>MAX){bledy.push(f.name+' – razem ponad 15 MB. Zmniejsz zdjęcie albo wyślij je mailem.');return}
        pliki.push(f)});
      odswiez(bledy)});
    opis([]);
  });
})();
