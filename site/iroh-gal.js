(function(){var s=document.createElement('style');s.textContent='html,body{touch-action:pan-x pan-y}.irohEnd{overflow-x:clip!important;overflow-y:visible!important}.irohEnd .lab-wrap{z-index:3}';document.head.appendChild(s);['gesturestart','gesturechange'].forEach(function(e){document.addEventListener(e,function(ev){ev.preventDefault();},{passive:false});});})();
(function(){document.querySelectorAll('a[href="/philosophy/"][data-nav-link-hover]').forEach(function(a){a.setAttribute('href','/harvest/');});})();
(function(){if(!/^\/philosophy\/?$/.test(location.pathname))return;var H=document.querySelector('.projectsHeader');if(!H)return;
document.title='Philosophy | IROH';var md=document.querySelector('meta[name=description]');if(md)md.setAttribute('content','Peace. Love. Unity. The three pillars of IROH: a way to calm the mind and open the heart.');
var st=document.createElement('style');st.textContent='.loader{display:none!important}.nav:not([style]){opacity:0!important;visibility:hidden!important}.projectsSection_description strong{font-weight:700;letter-spacing:.06em}';document.head.appendChild(st);
var q=function(r,c){return r.querySelector(c)};var rm=function(e){if(e&&e.parentNode)e.parentNode.removeChild(e)};
var L=q(H,'.projectsHeader_label');if(L)L.textContent='philosophy';
var sp=H.querySelectorAll('.projectsHeader_text .paragraph_text');if(sp[0]){sp[0].textContent='Peace. Love. Unity.';sp[0].style.whiteSpace='nowrap';var pp=sp[0].parentNode;for(var k=1;k<sp.length;k++)rm(sp[k]);[].slice.call(pp.childNodes).forEach(function(n){if(n.nodeType===3)pp.removeChild(n)});}
var hd=q(H,'.projectsHeader_description');if(hd)hd.innerHTML='These three pillars hold the essence of IROH.<br aria-hidden="true">Our purpose is simple: to offer you a way to calm the mind and open the heart.';
var D=[
{label:'the source',title:['Return to','the source'],lead:'Beneath every thought lies a stillness you were born from. It was never lost, only buried under noise and hurry. A cup of tea, made slowly and drunk with attention, is a small way back. You don’t travel somewhere new to return to the source. You come home to what was always there, and in a single sip you find a taste of light.',texts:[]},
{label:'wisdom',title:[],lead:'Wisdom should be gathered from many places.',texts:['Drawn from only one, it hardens. Learn to understand others, and you become whole.']},
{label:'elements',title:['Tea holds all','four elements'],lead:'',html:true,texts:['<strong>WATER</strong> awakens the leaf and carries its flavour into the cup.','<strong>EARTH</strong> is the leaf itself, grown slowly in Sri Lankan soil.','<strong>FIRE</strong> gives warmth to the water and patience to the brew.','<strong>AIR</strong> cools the cup, carries the aroma, and holds the words shared over tea.','Our process ideology is simple: quality over quantity. We let the leaf set the pace. Every leaf is picked, rolled and dried by hand, slowly, the way tea was made long before machines. We are not here to sell as much tea as possible. We are here to respect the plant and keep the essence of the leaf.']},
{label:'why iroh',title:['Why IROH'],lead:'IROH is named after an old teacher who found wisdom in a simple cup of tea.',texts:['To him, every cup was a moment of peace, a chance to listen and a gift to share. He never drank tea carelessly. Neither do we.']}
];
var secs=[].slice.call(document.querySelectorAll('.projectsSection'));if(!secs.length)return;
while(secs.length<D.length){var last=secs[secs.length-1];var c=last.cloneNode(true);c.classList.toggle('-reverse');last.parentNode.insertBefore(c,last.nextSibling);secs.push(c);}
secs.forEach(function(s,i){var d=D[i];if(!d){rm(s);return;}
var lb=q(s,'.projectsSection_label');if(lb)lb.textContent=d.label;
var n=q(s,'.projectsSection_titleNumber');if(n)n.textContent=('0'+(i+1)).slice(-2);
var h=q(s,'h2.paragraph');if(h){if(d.title.length)h.innerHTML=d.title.map(function(t){return '<span class="paragraph_text" data-mesh-manager="common-text-mesh">'+t+'</span>'}).join(' ');else rm(h);}
rm(q(s,'.projectsSection_titleJa'));
var ld=q(s,'.projectsSection_lead');if(ld){if(d.lead)ld.textContent=d.lead;else rm(ld);}
var tx=q(s,'.projectsSection_texts');if(tx){if(!d.texts.length){rm(tx);}else{var tpl=q(tx,'.projectsSection_description');tx.innerHTML='';d.texts.forEach(function(t){var p=tpl.cloneNode(false);if(d.html)p.innerHTML=t;else p.textContent=t;tx.appendChild(p);});}}
rm(q(s,'.projectsSection_button'));});
})();
const P='https://cdn.jsdelivr.net/gh/lehe369/iroh-photos@5ab03756054d80067219b19d0786593aadc531ee/collection/';
const G=[['leaf','Dry hand-rolled tea leaves'],['cup','Brewed tea in a glass cup']];
function galRun(){document.querySelectorAll('.gal').forEach(g=>{G.forEach(([n,alt],i)=>{const s=g.querySelector('.slide[data-i="'+i+'"]');if(s&&!s.querySelector('img')){s.innerHTML='<img src="'+P+n+'-1200.webp" alt="'+alt+'" decoding="async">';}const t=document.querySelector('.thumbs button[data-i="'+i+'"] span');if(t){t.style.background='url('+P+n+'-thumb.webp) center/cover no-repeat';}const b=document.querySelector('.thumbs button[data-i="'+i+'"]');if(b){b.setAttribute('aria-label',i?'In the cup':'Dry leaf');}});});
if(document.querySelector('.irohEnd')){document.querySelectorAll('.sticky_sub').forEach(p=>{if(p.dataset.ext)return;if(/^philosophy$/i.test(p.textContent.trim())){p.dataset.ext='1';const sp=document.createElement('div');sp.setAttribute('aria-hidden','true');sp.style.height='55px';p.appendChild(sp);p.style.marginBottom='-55px';}});}}
if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',galRun);}else{galRun();}
