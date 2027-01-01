(function(){
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
/* menu HP */
var mb=$('#menuBtn'),nl=$('#navLinks');
function menu(o){nl.classList.toggle('open',o);mb.setAttribute('aria-expanded',o);mb.textContent=o?'Tutup':'Menu'}
mb.onclick=function(){menu(!nl.classList.contains('open'))};
nl.onclick=function(e){if(e.target.closest('a'))menu(false)};

/* panggung hero */
var tabs=$$('[role=tab]');
function pick(t,focus){tabs.forEach(function(x){var on=x===t,p=document.getElementById(x.getAttribute('aria-controls'));x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;p.hidden=!on;p.classList.toggle('on',on)});if(focus)t.focus()}
tabs.forEach(function(t,i){t.onclick=function(){pick(t)};t.onkeydown=function(e){var d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(d){e.preventDefault();pick(tabs[(i+d+tabs.length)%tabs.length],true)}}});

/* filter + susunan grid: 7/5, 4/4/4, 5/7, 4/4/4 */
var RH=['l','s','','','','s','l','','',''],works=$$('.work'),chips=$('#chips'),q=$('#q'),cur='Semua';
var has=function(w,c){return c==='Semua'||w.dataset.cats.split('|').indexOf(c)>-1};
['Semua','F&B','Bisnis','Edukasi','Kesehatan','Komunitas','Web Company'].forEach(function(n){var b=document.createElement('button');b.type='button';b.dataset.c=n;b.innerHTML=n+'<small>'+works.filter(function(w){return has(w,n)}).length+'</small>';b.onclick=function(){cur=n;apply()};chips.appendChild(b)});
function apply(){
  var s=q.value.trim().toLowerCase(),vis=works.filter(function(w){var ok=has(w,cur)&&(!s||w.dataset.text.indexOf(s)>-1);w.hidden=!ok;w.classList.remove('l','s');return ok});
  vis.forEach(function(w,i){var k=RH[i%10],a=i%10,mate=(a===0||a===5)?vis[i+1]:true;if(k&&mate)w.classList.add(k)});
  /* 6, 16, 26, 36 kartu menyisakan satu kartu sendirian: susun empat terakhir jadi dua pasang */
  if(vis.length%10===6)vis.slice(-4).forEach(function(w,i){w.className='work '+['l','s','s','l'][i]});
  $$('button',chips).forEach(function(b){b.setAttribute('aria-pressed',b.dataset.c===cur)});
  $('#emptyMsg').hidden=vis.length>0;$('#count').textContent=vis.length+' prototype ditampilkan';
}
q.oninput=apply;$('#clearBtn').onclick=function(){q.value='';cur='Semua';apply()};apply();

/* dialog */
var pv=$('#preview'),fr=$('#pvFrame'),box=$('#pvBox'),dt=$('#detail'),tm;
function size(m){box.classList.toggle('m',m);$$('.dev button').forEach(function(b){b.setAttribute('aria-pressed',(b.dataset.w==='m')===m)})}
$$('.dev button').forEach(function(b){b.onclick=function(){size(b.dataset.w==='m')}});
function preview(url,title){$('#pvT').textContent=title;$('#pvNew').href=url;$('#pvLoad').textContent='Memuat demo…';box.classList.add('wait');size(false);clearTimeout(tm);
  tm=setTimeout(function(){$('#pvLoad').textContent='Demo lama dimuat. Coba buka di tab baru.'},12000);
  fr.onload=function(){if(!pv.open)return;clearTimeout(tm);box.classList.remove('wait')};fr.src=url;pv.showModal()}
pv.addEventListener('close',function(){clearTimeout(tm);fr.onload=null;fr.src='about:blank'});
function el(t,x,p){var e=document.createElement(t);if(x!=null)e.textContent=x;if(p)p.appendChild(e);return e}
function detail(id,name){var p=PROJECTS[id];if(!p)return;var b=$('#dtBody');b.textContent='';$('#dtT').textContent=name;
  var im=el('img',null,b);im.src=p.thumbnail;im.width=960;im.height=600;im.alt='Tampilan '+name;
  var go=el('button','Coba demo',b);go.className='btn';go.type='button';go.onclick=function(){dt.close();preview(p.url,name)};
  [['Latar belakang',p.background],['Masalah yang diselesaikan',p.problem]].forEach(function(x){if(!x[1])return;var d=el('div',null,b);el('h4',x[0],d);el('p',x[1],d)});
  if(p.features){var f=el('div',null,b);el('h4','Fitur utama',f);var u=el('ul',null,f);p.features.forEach(function(x){el('li',x,u)})}
  if(p.stack){var s=el('div',null,b);el('h4','Dibuat dengan',s);el('p',p.stack.join(', '),s)}dt.showModal();b.scrollTop=0}
document.addEventListener('click',function(e){
  var a=e.target.closest('[data-preview]');if(a&&!(e.ctrlKey||e.metaKey||e.shiftKey)){e.preventDefault();return preview(a.getAttribute('href'),a.dataset.title)}
  var d=e.target.closest('[data-detail]');if(d)return detail(d.dataset.detail,$('h3',d.closest('.work')).textContent);
  if(e.target.closest('[data-close]'))return e.target.closest('dialog').close();
  if(e.target===pv||e.target===dt)e.target.close()});
})();
