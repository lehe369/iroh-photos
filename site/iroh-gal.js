/* IROH site fixes – runs before the main bundle on every page */
(function(){
  var s=document.createElement('style');
  s.textContent='html,body{touch-action:pan-x pan-y}'
   +'.irohEnd{overflow-x:clip!important;overflow-y:visible!important}'
   +'.irohEnd .lab-wrap{z-index:3}'
   +'[class*="header_lang"]{visibility:hidden!important;pointer-events:none!important}'
   +'.aside_scroll{white-space:nowrap}';
  document.head.appendChild(s);
  ['gesturestart','gesturechange'].forEach(function(e){document.addEventListener(e,function(ev){ev.preventDefault();},{passive:false});});
  /* "harvest" links (menu + footer) go to the old philosophy page, now at /harvest/ */
  document.querySelectorAll('a[href="/philosophy/"]').forEach(function(a){if(/harvest/i.test(a.textContent))a.setAttribute('href','/harvest/');});
})();

/* ---------- /philosophy/ page ---------- */
(function(){
  if(!/^\/philosophy\/?$/.test(location.pathname))return;
  var H=document.querySelector('.projectsHeader');if(!H)return;
  var IMG='/assets/img/';
  document.title='Philosophy | IROH';
  var md=document.querySelector('meta[name=description]');
  if(md)md.setAttribute('content','Peace. Love. Unity. The three pillars of IROH: a way to calm the mind and open the heart.');
  var css=''
   +'.loader{display:none!important}'
   +'.footer_head{display:none!important}'
   +'.projectsHeader .phTitle{color:#efebe3!important;opacity:0;animation:phIn 1.6s .3s ease forwards;position:relative;z-index:2}@keyframes phIn{to{opacity:1}}'
   +'.projectsHeader .projectsHeader_contents{z-index:3!important}.projectsHeader .projectsHeader_bg{z-index:1!important}'
   +'.projectsHeader_bg::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(10,9,6,.55),rgba(10,9,6,.35) 45%,rgba(10,9,6,.8));pointer-events:none}'
   +'.projectsSection_description strong{font-weight:700;letter-spacing:.08em}'
   +'.projectsSection_texts.phBody{margin-top:32px!important}'
   +'.projectsSection .phQuote{font-size:26px!important;line-height:1.35!important;letter-spacing:.01em}'
   +'@media (min-width:768px){.projectsSection .phQuote{font-size:40px!important}}'
   +'.projectsSection_imgs.phImgs{display:block!important;position:relative!important;width:100%!important;height:auto!important;transform:none!important;margin-left:0!important;margin-right:0!important;left:auto!important;overflow:hidden}'
   +'.phFig{margin:0;position:relative;overflow:hidden;background:#0f0e0b}'
   +'.phFig img{display:block;width:100%;height:100%;object-fit:cover;opacity:0;transform:scale(1.05);transition:opacity 1.4s ease,transform 2.2s cubic-bezier(.2,.7,.2,1)}'
   +'.phFig.in img{opacity:1;transform:none}'
   +'.phOne{aspect-ratio:4/5}'
   +'.phGrid{display:grid;grid-template-columns:1fr 1fr;gap:8px}'
   +'.phGrid .phFig{aspect-ratio:1}'
   +'.phFig figcaption{position:absolute;left:12px;bottom:10px;font-size:10px;letter-spacing:.22em;color:rgba(239,235,227,.92);text-transform:uppercase;text-shadow:0 1px 8px rgba(0,0,0,.6)}'
   +'@media (min-width:768px){.projectsSection.-reverse .phImgs{padding-left:8vw!important;box-sizing:border-box!important}}'
   +'@media (max-width:767px){.projectsSection_block{display:flex!important;flex-direction:column!important}.projectsSection_block>.projectsSection_imgs{order:2;margin-top:48px!important}}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

  var q=function(r,c){return r.querySelector(c)};
  var rm=function(e){if(e&&e.parentNode)e.parentNode.removeChild(e)};

  /* header */
  var L=q(H,'.projectsHeader_label');if(L)L.textContent='philosophy';
  var sp=H.querySelectorAll('.projectsHeader_text .paragraph_text');
  if(sp[0]){sp[0].textContent='Peace. Love. Unity.';sp[0].style.whiteSpace='nowrap';sp[0].removeAttribute('data-mesh-manager');sp[0].removeAttribute('data-fv-in-view');sp[0].classList.add('phTitle');var pp=sp[0].parentNode;
    for(var k=1;k<sp.length;k++)rm(sp[k]);
    [].slice.call(pp.childNodes).forEach(function(n){if(n.nodeType===3)pp.removeChild(n)});}
  var hd=q(H,'.projectsHeader_description');
  if(hd)hd.innerHTML='These three pillars hold the essence of IROH.<br aria-hidden="true">Our purpose is simple: to offer you a way to calm the mind and open the heart.';
  H.querySelectorAll('[data-pc-img-path]').forEach(function(e){e.setAttribute('data-pc-img-path',IMG+'land-rain.webp');e.setAttribute('data-sp-img-path',IMG+'land-rain.webp');});

  var D=[
   {label:'the source',title:['Return to','the source'],
    body:'Beneath every thought lies a stillness you were born from. It was never lost, only buried under noise and hurry. A cup of tea, made slowly and drunk with attention, is a small way back. You don’t travel somewhere new to return to the source. You come home to what was always there, and in a single sip you find a taste of light.',
    img:[['land-ancient.webp','Old roots of a tree in the forest']]},
   {label:'wisdom',quote:'Wisdom should be gathered from many places.',
    texts:['Drawn from only one, it hardens. Learn to understand others, and you become whole.'],
    img:[['ritual-monks.jpg','Two figures sharing tea at a low table over still water']]},
   {label:'elements',title:['Tea holds all','four elements'],html:true,
    texts:['<strong>WATER</strong> awakens the leaf and carries its flavour into the cup.','<strong>EARTH</strong> is the leaf itself, grown slowly in Sri Lankan soil.','<strong>FIRE</strong> gives warmth to the water and patience to the brew.','<strong>AIR</strong> cools the cup, carries the aroma, and holds the words shared over tea.','Our process ideology is simple: quality over quantity. We let the leaf set the pace. Every leaf is picked, rolled and dried by hand, slowly, the way tea was made long before machines. We are not here to sell as much tea as possible. We are here to respect the plant and keep the essence of the leaf.'],
    grid:[['land-gravity.webp','water','A hand resting in still water'],['land-gem.webp','earth','Hands in red earth'],['home_philosophy_img03.webp','fire','Hot tea poured into a cup, steam rising'],['land-sunset.jpg','air','Mist over the hills at sunset']]},
   {label:'why iroh',title:['Why IROH'],lead:'IROH is named after an old teacher who found wisdom in a simple cup of tea.',
    texts:['To him, every cup was a moment of peace, a chance to listen and a gift to share. He never drank tea carelessly. Neither do we.'],
    img:[['leaf-macro.jpg','Tea leaves on the bush']]}
  ];

  var secs=[].slice.call(document.querySelectorAll('.projectsSection'));if(!secs.length)return;
  while(secs.length<D.length){var last=secs[secs.length-1];var c=last.cloneNode(true);c.classList.toggle('-reverse');last.parentNode.insertBefore(c,last.nextSibling);secs.push(c);}

  var fig=function(src,alt,cap,cls){return '<figure class="phFig '+cls+'"><img src="'+IMG+src+'" alt="'+alt+'" loading="lazy" decoding="async">'+(cap?'<figcaption>'+cap+'</figcaption>':'')+'</figure>'};

  secs.forEach(function(s,i){
    var d=D[i];if(!d){rm(s);return;}
    var lb=q(s,'.projectsSection_label');if(lb)lb.textContent=d.label;
    var n=q(s,'.projectsSection_titleNumber');if(n)n.textContent=('0'+(i+1)).slice(-2);
    var h=q(s,'h2.paragraph');
    if(h){if(d.title)h.innerHTML=d.title.map(function(t){return '<span class="paragraph_text" data-mesh-manager="common-text-mesh">'+t+'</span>'}).join(' ');else rm(h);}
    rm(q(s,'.projectsSection_titleJa'));
    var ld=q(s,'.projectsSection_lead');
    var tx=q(s,'.projectsSection_texts');
    var tpl=tx?q(tx,'.projectsSection_description'):null;
    if(ld){
      if(d.lead){ld.textContent=d.lead;}
      else if(d.quote){ld.textContent=d.quote;ld.className='SP_pfd_R30_H100 pfd_R50_H100 projectsSection_lead phQuote';}
      else rm(ld);
    }
    var body=d.body?[d.body]:(d.texts||[]);
    if(tx){
      if(!body.length)rm(tx);
      else{tx.innerHTML='';body.forEach(function(t){var p=tpl.cloneNode(false);if(d.html)p.innerHTML=t;else p.textContent=t;tx.appendChild(p);});if(d.body)tx.classList.add('phBody');}
    }
    rm(q(s,'.projectsSection_button'));
    var im=q(s,'.projectsSection_imgs');
    if(im){
      im.className='projectsSection_imgs phImgs';
      if(d.grid)im.innerHTML='<div class="phGrid">'+d.grid.map(function(g){return fig(g[0],g[2],g[1],'')}).join('')+'</div>';
      else im.innerHTML=d.img.map(function(g){return fig(g[0],g[1],'','phOne')}).join('');
    }
  });

  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}})},{rootMargin:'0px 0px -10% 0px'});
  document.querySelectorAll('.phFig').forEach(function(f){io.observe(f)});
})();

/* ---------- home: collection photos + philosophy label stop ---------- */
const P='https://cdn.jsdelivr.net/gh/lehe369/iroh-photos@5ab03756054d80067219b19d0786593aadc531ee/collection/';
const G=[['leaf','Dry hand-rolled tea leaves'],['cup','Brewed tea in a glass cup']];
function galRun(){
  document.querySelectorAll('.gal').forEach(g=>{G.forEach(([n,alt],i)=>{const s=g.querySelector('.slide[data-i="'+i+'"]');if(s&&!s.querySelector('img')){s.innerHTML='<img src="'+P+n+'-1200.webp" alt="'+alt+'" decoding="async">';}const t=document.querySelector('.thumbs button[data-i="'+i+'"] span');if(t){t.style.background='url('+P+n+'-thumb.webp) center/cover no-repeat';}const b=document.querySelector('.thumbs button[data-i="'+i+'"]');if(b){b.setAttribute('aria-label',i?'In the cup':'Dry leaf');}});});
  if(document.querySelector('.irohEnd')){document.querySelectorAll('.sticky_sub').forEach(p=>{if(p.dataset.ext)return;if(/^philosophy$/i.test(p.textContent.trim())){p.dataset.ext='1';const sp=document.createElement('div');sp.setAttribute('aria-hidden','true');sp.style.height='55px';p.appendChild(sp);p.style.marginBottom='-55px';}});}
}
if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',galRun);}else{galRun();}
