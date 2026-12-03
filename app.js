(function(){
var WA='2349065363225';
var CATS={workwear:'Workwear & lab coats',footwear:'Footwear',protection:'Head & hand protection',sport:'Sport kits'};
var ICON={
 workwear:'<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"><path d="M22 8l10 6 10-6 14 10-6 12-6-3v29H20V27l-6 3-6-12z"/></svg>',
 footwear:'<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"><path d="M8 18h16l4 8 20 6c6 2 8 5 8 10v4H8z"/><path d="M8 46h48"/></svg>',
 protection:'<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"><path d="M10 40a22 22 0 0144 0z"/><path d="M6 40h52v6H6zM32 14v10"/></svg>',
 sport:'<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"><circle cx="32" cy="32" r="22"/><path d="M32 22l9 7-3 11H26l-3-11zM32 10v12M10 28l13 1M54 28l-13 1M18 50l8-10M46 50l-8-10"/></svg>'
};
var P=[
 {id:'navy-coverall',n:'Navy reflective coverall',c:'workwear',r:1,d:'Full-body workwear with reflective strips for site and workshop use.'},
 {id:'orange-coverall',n:'Orange hi-vis coverall',c:'workwear',r:1,d:'High-visibility coverall for workshops and field sessions.'},
 {id:'lab-coat',n:'Lab coat',c:'workwear',r:1,d:'White lab coat for laboratory and practical classes.'},
 {id:'safety-boots',n:'Safety boots',c:'footwear',r:1,d:'Protective work boots for workshop and site practicals.'},
 {id:'football-boots',n:'Football boots',c:'footwear',r:0,d:'Boots for pitch and training. Ask for available sizes.'},
 {id:'safety-helmet',n:'Safety helmet',c:'protection',r:1,d:'Hard hat for workshop, site and engineering practicals.'},
 {id:'welding-helmet',n:'Welding helmet',c:'protection',r:0,d:'Face protection for welding practicals.'},
 {id:'welding-gloves',n:'Welding gloves',c:'protection',r:0,d:'Heat-resistant gloves for welding and metalwork.'},
 {id:'gk-gloves',n:'Goalkeeper gloves',c:'sport',r:0,d:'Grip gloves for goalkeepers.'},
 {id:'jersey',n:'Football jersey',c:'sport',r:0,d:'Team and training jerseys. Ask what is in stock.'},
 {id:'gym-kit',n:'Gym & training kit',c:'sport',r:0,d:'Training wear for sport and fitness.'},
 {id:'ball',n:'Soccer ball',c:'sport',r:0,d:'Match and training balls.'}
];
var byId={};P.forEach(function(p){byId[p.id]=p});
var KEY='mk_enquiry_v3';
function load(){try{return JSON.parse(localStorage.getItem(KEY))||[]}catch(e){return mem}}
var mem=[];
function save(){try{localStorage.setItem(KEY,JSON.stringify(list))}catch(e){mem=list}}
var list=load();
function $(s,r){return (r||document).querySelector(s)}
function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}

/* product card */
function card(p){
 return '<article class="card" data-id="'+p.id+'"><div class="im">'+ICON[p.c]+
 '<span class="badge">'+CATS[p.c].split(' ')[0]+'</span>'+(p.r?'<span class="badge r">Buy or rent</span>':'')+'<em>Product photo to come</em></div>'+
 '<div class="bd"><div class="ct">'+CATS[p.c]+'</div><h3>'+esc(p.n)+'</h3><p class="ds">'+esc(p.d)+'</p><div class="pr">Request price</div>'+
 '<div class="ft"><button class="btn n sm" data-add="'+p.id+'">Add to enquiry</button></div></div></article>';
}
window.MK={P:P,CATS:CATS,card:card};

/* enquiry */
function count(){return list.reduce(function(a,b){return a+b.q},0)}
function badge(){$$('.enq-btn .cnt').forEach(function(e){e.textContent=count()})}
function add(id){
 var f=list.filter(function(x){return x.id===id})[0];
 if(f)f.q++;else list.push({id:id,q:1,m:'Buy'});
 save();render();badge();openDr();
}
function render(){
 var box=$('#drList');if(!box)return;
 if(!list.length){box.innerHTML='<div class="none"><b>Your enquiry list is empty.</b><br>Browse the products and tap "Add to enquiry".<br><br><a class="btn o sm" href="products.html">Browse products</a></div>';$('#drFoot').style.display='none';return}
 $('#drFoot').style.display='';
 box.innerHTML=list.map(function(x,i){var p=byId[x.id];
  return '<div class="it" data-i="'+i+'"><div><b>'+esc(p.n)+'</b></div><div class="stp"><button data-q="-1" aria-label="Less">−</button><span>'+x.q+'</span><button data-q="1" aria-label="More">+</button></div>'+
  '<div class="md">'+(p.r?'<button data-m="Buy" class="'+(x.m==='Buy'?'on':'')+'">Buy</button><button data-m="Rent" class="'+(x.m==='Rent'?'on':'')+'">Rent</button>':'<button class="on">Buy</button>')+'</div></div>'}).join('');
}
function msg(name,notes){
 var t="Hello Mira's Kit, I'd like to make an enquiry.\n";
 if(name)t+='Name: '+name+'\n';
 t+='Items:\n'+list.map(function(x){return '- '+byId[x.id].n+' x'+x.q+(byId[x.id].r?' ('+x.m+')':'')}).join('\n');
 if(notes)t+='\nNotes: '+notes;
 return t;
}
function wa(text){window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(text),'_blank')}
function openDr(){$('#dr').classList.add('on');$('#ov').classList.add('on')}
function closeDr(){$('#dr').classList.remove('on');$('#ov').classList.remove('on')}

document.addEventListener('click',function(e){
 var t=e.target.closest('button,a');if(!t)return;
 if(t.dataset.add){add(t.dataset.add);return}
 if(t.classList.contains('enq-btn')){openDr();return}
 if(t.id==='drClose'||t.id==='ov'){closeDr();return}
 if(t.classList.contains('burger')){$('nav.main').classList.toggle('open');return}
 var it=t.closest('.it');
 if(it){var i=+it.dataset.i;
  if(t.dataset.q){list[i].q+=+t.dataset.q;if(list[i].q<1)list.splice(i,1);save();render();badge()}
  else if(t.dataset.m){list[i].m=t.dataset.m;save();render()}
 }
});
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeDr()});
var ov=$('#ov');if(ov)ov.addEventListener('click',closeDr);
var send=$('#drSend');if(send)send.addEventListener('click',function(){wa(msg($('#drName').value.trim(),$('#drNotes').value.trim()))});
var clr=$('#drClear');if(clr)clr.addEventListener('click',function(){list=[];save();render();badge()});
render();badge();

/* header search -> products page */
var hs=$('#hsearch');
if(hs)hs.addEventListener('submit',function(e){
 if($('#pq')){e.preventDefault();$('#pq').value=$('#hq').value;filter()}
});

/* products page */
var grid=$('#pgrid');
var state={cat:'all',q:'',rent:false,sort:'az'};
function filter(){
 if(!grid)return;
 state.q=($('#pq').value||'').trim().toLowerCase();
 var a=P.filter(function(p){
  if(state.cat!=='all'&&p.c!==state.cat)return false;
  if(state.rent&&!p.r)return false;
  if(state.q&&(p.n+' '+p.d+' '+CATS[p.c]).toLowerCase().indexOf(state.q)<0)return false;
  return true});
 a.sort(function(x,y){return state.sort==='za'?y.n.localeCompare(x.n):x.n.localeCompare(y.n)});
 grid.innerHTML=a.length?a.map(card).join(''):'<div class="empty" style="grid-column:1/-1">No products match. Not listed here? <a href="contact.html" style="color:var(--navy);font-weight:700">Ask us on WhatsApp</a>.</div>';
 $('#pcount').textContent=a.length+(a.length===1?' product':' products');
 $$('.side .opt').forEach(function(b){b.classList.toggle('on',b.dataset.cat===state.cat)});
 $('#ptitle').textContent=state.cat==='all'?'All products':CATS[state.cat];
}
if(grid){
 var qs=new URLSearchParams(location.search);
 if(qs.get('cat')&&(CATS[qs.get('cat')]))state.cat=qs.get('cat');
 if(qs.get('q')){$('#pq').value=qs.get('q');$('#hq').value=qs.get('q')}
 $$('.side .opt').forEach(function(b){var n=P.filter(function(p){return b.dataset.cat==='all'||p.c===b.dataset.cat}).length;b.querySelector('span').textContent=n;b.addEventListener('click',function(){state.cat=b.dataset.cat;filter()})});
 $('#pq').addEventListener('input',function(){$('#hq').value=this.value;filter()});
 $('#hq').addEventListener('input',function(){$('#pq').value=this.value;filter()});
 $('#prent').addEventListener('change',function(){state.rent=this.checked;filter()});
 $('#psort').addEventListener('change',function(){state.sort=this.value;filter()});
 filter();
}
var fg=$('#fgrid');if(fg)fg.innerHTML=P.filter(function(p){return ['navy-coverall','lab-coat','safety-boots','safety-helmet','football-boots','jersey','welding-gloves','gk-gloves'].indexOf(p.id)>-1}).slice(0,8).map(card).join('');

/* video autoplay when visible */
if('IntersectionObserver' in window){
 var io=new IntersectionObserver(function(es){es.forEach(function(e){var v=e.target;if(e.isIntersecting){var p=v.play();if(p&&p.catch)p.catch(function(){})}else v.pause()})},{threshold:.35});
 $$('video[data-loop]').forEach(function(v){io.observe(v)});
}
/* video dialog */
var dlg=$('#vdlg');
if(dlg){
 var V=$$('[data-full]'),cur=0,vp=$('#vdv'),cap=$('#vdc');
 function show(i){cur=(i+V.length)%V.length;vp.src=V[cur].dataset.full;vp.poster=V[cur].dataset.poster||'';cap.textContent=V[cur].dataset.cap||'';var p=vp.play();if(p&&p.catch)p.catch(function(){})}
 V.forEach(function(el,i){el.addEventListener('click',function(){if(!dlg.open)dlg.showModal();show(i)})});
 $('#vdx').addEventListener('click',function(){dlg.close()});
 $('#vdp').addEventListener('click',function(){show(cur-1)});
 $('#vdn').addEventListener('click',function(){show(cur+1)});
 vp.addEventListener('ended',function(){if(V.length>1)show(cur+1)});
 dlg.addEventListener('close',function(){vp.pause();vp.removeAttribute('src')});
 dlg.addEventListener('click',function(e){if(e.target===dlg)dlg.close()});
}
/* contact form */
var cf=$('#cform');
if(cf)cf.addEventListener('submit',function(e){e.preventDefault();
 var f=new FormData(cf);
 var t="Hello Mira's Kit,\nName: "+f.get('name')+(f.get('phone')?'\nPhone: '+f.get('phone'):'')+'\nTopic: '+f.get('topic')+'\n'+f.get('message');
 wa(t)});
})();
