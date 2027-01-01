/* data bersama untuk aplikasi Sales dan Admin (demo: satu browser) */
var $=function(s){return document.querySelector(s)},$$=function(s){return[].slice.call(document.querySelectorAll(s))};
var rp=function(n){return'Rp '+Math.round(n).toLocaleString('id-ID')};
var esc=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var num=function(s){return +String(s).replace(/\D/g,'')||0};
var today=function(){var d=new Date();return new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10)};
var KEY='saleskunjung-v1';
function seed(){var P=[['Kerupuk Udang 250 g',12000],['Keripik Singkong 200 g',9000],['Sambal Botol 150 ml',15000],['Kopi Bubuk 100 g',11000]].map(function(p,i){return{id:i+1,n:p[0],h:p[1]}});
 var C=[['Toko Berkah',-7.9797,112.6304,'Jl. Kauman 12',[[1,10],[2,8]]],['Warung Bu Sri',-7.9666,112.6326,'Jl. Kawi 5',[[3,6]]],['Toko Makmur',-7.9553,112.6145,'Jl. Soekarno Hatta 40',[]],['Kios Pak Anto',-7.9910,112.6214,'Jl. Galunggung 8',[[4,5]]],['Mini Mart Sejahtera',-7.9720,112.6450,'Jl. Ranugrati 21',[]]]
  .map(function(c,i){return{id:i+1,n:c[0],lat:c[1],lng:c[2],al:c[3],titip:c[4].map(function(t){return{p:t[0],q:t[1]}})}});
 return{prod:P,cust:C,sales:[{id:1,n:'Andi'},{id:2,n:'Budi'}],
  rute:[1,2,3,4].map(function(c,i){return{id:i+1,tgl:today(),sales:1,cust:c,st:'belum',alasan:''}}).concat([{id:5,tgl:today(),sales:2,cust:5,st:'belum',alasan:''}]),
  jual:[],kirim:[]}}
var db;
function reload(){try{db=JSON.parse(localStorage.getItem(KEY))}catch(e){db=null}if(!db||!db.rute){db=seed();save()}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(db))}catch(e){}}
var by=function(list,id){return db[list].filter(function(x){return x.id==id})[0]};
var nextId=function(list){return db[list].reduce(function(a,x){return Math.max(a,x.id)},0)+1};
reload();
function peta(el,points,sales){
 if(!window.L){el.innerHTML='<p style="padding:20px">Peta belum termuat. Periksa koneksi internet.</p>';return}
 var m=L.map(el,{scrollWheelZoom:false});L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© OpenStreetMap'}).addTo(m);
 var pts=points.map(function(p,i){var col=p.st==='dikunjungi'?'#1a8f4c':p.st==='batal'?'#c0392b':'#1565c0';
  L.circleMarker([p.lat,p.lng],{radius:11,color:'#fff',weight:3,fillColor:col,fillOpacity:1}).addTo(m).bindPopup('<b>'+(i+1)+'. '+esc(p.n)+'</b><br>'+esc(p.al)+'<br><a target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination='+p.lat+','+p.lng+'">Arahkan</a>');return[p.lat,p.lng]});
 if(pts.length)m.fitBounds(pts,{padding:[30,30],maxZoom:15});else m.setView([-7.977,112.63],13);return m}
