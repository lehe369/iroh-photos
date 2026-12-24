/* Tea buy block. Interaction patterns adapted from github.com/21ar/open-ui (see design/open-ui/README.md).
   Code and visuals are IROH's own; only the behaviour was used as reference. */
(function(){
  var root=document.querySelector('.irohEnd .buy');if(!root)return;
  var css=''
  /* 1. size selector: one highlight that slides (refs 1304148941, 1084764030) */
  +'.irohEnd .sizes{position:relative}'
  +'.irohEnd .sizes .szThumb{position:absolute;left:0;top:0;bottom:0;width:50%;background:rgba(239,235,227,.1);transition:transform .42s cubic-bezier(.22,.9,.28,1);pointer-events:none}'
  +'.irohEnd .sizes.is100 .szThumb{transform:translateX(100%)}'
  +'.irohEnd .sizes input:checked+span{background:none}'
  /* 2. quantity: evenly spaced, price follows it */
  +'.irohEnd .qty{justify-content:space-between}.irohEnd .qty button{text-align:center;padding:0;transition:opacity .2s}.irohEnd .qty button:active{opacity:.45}.irohEnd .qty button[aria-disabled=true]{opacity:.3}'
  +'.irohEnd .amt .rollv{display:inline-flex;overflow:hidden;white-space:pre}'
  +'.irohEnd .amt .rollv i{font-style:normal;display:inline-block}'
  +'.irohEnd .amt .rollt{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}'
  /* 3. main button: press state and soft label change (ref 1266376332) */
  +'.irohEnd .cta{transition:opacity .2s,transform .18s ease}.irohEnd .cta:active{transform:scale(.985)}'
  +'@media (prefers-reduced-motion:reduce){.irohEnd .sizes .szThumb,.irohEnd .cta{transition:none}.irohEnd .cta:active{transform:none}}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  var still=matchMedia('(prefers-reduced-motion:reduce)');

  function init(){
    var sizes=root.querySelector('.sizes'),amt=document.getElementById('amt'),per=document.getElementById('per'),
        qN=document.getElementById('qN'),bbp=document.getElementById('bbp'),minus=document.getElementById('qMinus'),plus=document.getElementById('qPlus');
    if(!sizes||!amt||!qN||sizes.querySelector('.szThumb'))return;
    var th=document.createElement('b');th.className='szThumb';th.setAttribute('aria-hidden','true');sizes.insertBefore(th,sizes.firstChild);
    var shown='',lastVal=0;

    function roll(text,up){
      var old=shown;shown=text;
      amt.innerHTML='<span class="rollt" role="status"></span><span class="rollv" aria-hidden="true"></span>';
      amt.firstChild.textContent=text;var v=amt.lastChild;
      var pad=text.length-old.length;
      text.split('').forEach(function(ch,i){
        var c=document.createElement('i');c.textContent=ch;v.appendChild(c);
        if(old&&ch!==old[i-pad]&&!still.matches&&c.animate)
          c.animate([{transform:'translateY('+(up?70:-70)+'%)',opacity:0},{transform:'none',opacity:1}],{duration:380,delay:i*22,easing:'cubic-bezier(.22,.9,.28,1)',fill:'backwards'});
      });
    }
    function render(){
      var r=sizes.querySelector('input:checked');if(!r)return;
      var unit=parseFloat((r.getAttribute('data-price')||'').replace(/[^\d,.]/g,'').replace(',','.'));
      if(!unit)return;
      var q=parseInt(qN.textContent,10)||1,sum=Math.round(unit*100)*q/100,t=sum.toFixed(2).replace('.',',')+' €';
      sizes.classList.toggle('is100',r.value==='100');
      var what=(q>1?q+' × ':'')+r.value+' g';
      if(t!==shown||!amt.querySelector('.rollv'))roll(t,sum>=lastVal);
      lastVal=sum;if(per)per.textContent=what;if(bbp)bbp.textContent=t+' · '+what;
      if(minus)minus.setAttribute('aria-disabled',q<=1);if(plus)plus.setAttribute('aria-disabled',q>=20);
    }
    render();
    document.addEventListener('change',function(e){if(e.target.name==='size')render();});
    new MutationObserver(render).observe(qN,{childList:true,characterData:true,subtree:true});

    document.querySelectorAll('#cta,#cta2').forEach(function(b){
      var last=b.textContent;
      new MutationObserver(function(){
        if(b.textContent===last)return;last=b.textContent;
        if(b.animate&&!still.matches)b.animate([{color:'transparent'},{color:getComputedStyle(b).color}],{duration:420,easing:'ease-out'});
      }).observe(b,{childList:true,characterData:true,subtree:true});
    });
  }
  if(document.readyState==='complete')init();else window.addEventListener('load',function(){setTimeout(init,0);});
})();
