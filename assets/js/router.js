/* Router multipage: sesi peran, persistensi data prototype, boot per halaman.
   Setiap halaman HTML terpisah memuat app.js yang sama + komponen bersama;
   file ini menentukan view yang dibuka dan navigasi antar file. */
(function(){
var BASE=window.__BASE__||"./", BOOT=window.__BOOT__||{view:"pin"};
var DATA_KEY="sehari-data-v1", SES_KEY="sehari-session";
function ses(){try{return JSON.parse(sessionStorage.getItem(SES_KEY)||"null")}catch(e){return null}}
/* ---- persistensi data contoh/CRUD antar halaman (localStorage) ---- */
var KEYS=["EVENTS","LEADS","CREW_DB","APPROVALS","GALERI_LP","LAYANAN_LP","FORM_KONSULTASI","GUESTS","WISHES","GIFTS"];
function rebase(v){
  if(typeof v==="string")return v.indexOf("assets/")===0?BASE+v:v;
  if(Array.isArray(v))return v.map(rebase);
  if(v&&typeof v==="object"){var o={};for(var k in v)o[k]=rebase(v[k]);return o}
  return v;
}
try{
  var saved=JSON.parse(localStorage.getItem(DATA_KEY)||"null");
  if(saved)KEYS.forEach(function(k){if(saved[k]!==undefined)window[k]=rebase(saved[k])});
}catch(e){}
function persist(){
  try{
    var out={};KEYS.forEach(function(k){out[k]=window[k]});
    var json=JSON.stringify(out).replace(/(?:\.\.\/|\.\/)+assets\//g,"assets/");
    localStorage.setItem(DATA_KEY,json);
  }catch(e){}
}
window.__persistSehari=persist;
setInterval(persist,1500);
window.addEventListener("beforeunload",persist);
document.addEventListener("click",function(){setTimeout(persist,350)},true);
document.addEventListener("change",function(){setTimeout(persist,350)},true);

/* ---- navigasi antar file ---- */
var FILE={ringkasan:"ringkasan.html",acara:"acara.html",lead:"lead.html",persetujuan:"persetujuan.html",
  laporan:"laporan.html",crew:"crew.html",rundown:"rundown.html",harih:"hari-h.html",galeri:"galeri.html",
  layanan:"layanan.html",pesan:"pesan-konsultasi.html",form:"form-konsultasi.html",
  tugas:"tugas.html",rundownc:"rundown.html"};
var _goPage=window.goPage;
window.goPage=function(p){
  if(BOOT.view==="dash"&&!window.__booting&&p!==BOOT.page&&FILE[p]){
    persist();
    location.href=BASE+BOOT.role+"/"+FILE[p];
    return;
  }
  return _goPage(p);
};
/* kartu ringkasan memakai data-goto -> goPage (sudah diarahkan ke file) */
document.addEventListener("click",function(ev){
  var b=ev.target&&ev.target.closest?ev.target.closest("[data-goto]"):null;
  if(b&&BOOT.view==="dash"){ev.preventDefault();window.goPage(b.dataset.goto)}
},true);

/* ---- boot per halaman ---- */
var s=ses();
if(BOOT.view==="pin"){
  show("view-pin");
}else if(BOOT.view==="dash"){
  if(!s||s.role!==BOOT.role){location.replace(BASE+"index.html");return}
  state.role=BOOT.role;state.page=BOOT.page;
  if(s.eventId&&evById(s.eventId))state.eventId=s.eventId;
  if(BOOT.role==="crew"){
    var cu=CREW_DB.find(function(c){return c.pin===s.crewPin&&c.aktif});
    if(!cu){location.replace(BASE+"index.html");return}
    state.crewUser=cu;
  }
  window.__booting=true;buildDash();show("view-dash");_goPage(BOOT.page);window.__booting=false;
}else if(BOOT.view==="scan"){
  if(!s||s.role!=="scan"){location.replace(BASE+"index.html");return}
  if(s.eventId)state.scanEventId=s.eventId;
  renderScan();show("view-scan");
}else if(BOOT.view==="planner"){
  state.clientEventId=BOOT.eventId;state.eventId=BOOT.eventId;
  var cpq=new URLSearchParams(location.search).get("cp");
  state.cpage=BOOT.cpage||cpq||"beranda";
  var _goCPage=window.goCPage;
  window.goCPage=function(p){
    if(p==="gift"&&BOOT.cpage!=="gift"){persist();location.href="gift-ucapan.html";return}
    if(p!=="gift"&&BOOT.cpage==="gift"){persist();location.href="index.html?cp="+encodeURIComponent(p);return}
    return _goCPage(p);
  };
  var e=evById(BOOT.eventId);
  if(s&&s.role==="client"&&s.eventId===BOOT.eventId&&e&&e.clientPin){
    buildClient();show("view-client");
  }else{
    openClientLogin(BOOT.eventId);
  }
}else if(BOOT.view==="invite"){
  var q=new URLSearchParams(location.search);
  /* Link pendek undangan/<slug-pasangan>/<slug-nama-tamu>:
     Vercel rewrite meneruskan ?guest=<slug>; lokal path segmen terakhir juga dibaca.
     Format lama ?to=&code= tetap diterima. */
  var guestSlugParam=q.get("guest")||"";
  if(!guestSlugParam){
    var seg=location.pathname.replace(/\/+$/,"").split("/").filter(Boolean);
    var ui=seg.lastIndexOf("undangan");
    if(ui>=0&&seg.length>ui+2&&seg[seg.length-1]!=="index.html")guestSlugParam=decodeURIComponent(seg[seg.length-1]);
  }
  var to=q.get("to")||q.get("untuk")||"";
  var code=q.get("code")||"";
  var ev2=evById(BOOT.eventId);
  var gs=guestsOf(BOOT.eventId),g=null;
  for(var i=0;i<gs.length;i++){
    if((code&&gs[i].code===code)||(to&&gs[i].n.toLowerCase()===String(to).toLowerCase())||(guestSlugParam&&typeof guestSlug==="function"&&guestSlug(gs[i])===guestSlugParam))g=gs[i];
  }
  if(!g){
    var pretty=guestSlugParam?guestSlugParam.split("-").map(function(w){return w.charAt(0).toUpperCase()+w.slice(1)}).join(" "):"";
    g={n:String(to||pretty||"Bapak/Ibu/Saudara/i"),code:code||"DWI-001",attended:false,rsvp:"",vip:false};
  }
  state.clientEventId=BOOT.eventId;
  openInvitation(ev2,g);
}
persist();
})();
