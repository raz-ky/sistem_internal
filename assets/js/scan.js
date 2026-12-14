
/* ============ SCAN QR ============ */
function renderScan(){
var sel=document.getElementById("scanEventSel");
var open=EVENTS.filter(function(e){return e.status!=="Selesai"});
if(!open.some(function(e){return e.id===state.scanEventId}))state.scanEventId=open.length?open[0].id:state.scanEventId;
sel.innerHTML=open.map(function(e){return '<option value="'+e.id+'"'+(e.id===state.scanEventId?" selected":"")+">"+e.couple+" — "+e.dateLabel+" ("+e.status+")</option>"}).join("");
updateScanCount();
}
document.getElementById("scanEventSel").addEventListener("change",function(){state.scanEventId=this.value;document.getElementById("scanResult").innerHTML="";updateScanCount()});
document.getElementById("scanBack").addEventListener("click",function(){stopCam();clearSession();location.href=(window.__BASE__||"./")+"index.html"});
function updateScanCount(){var gs=guestsOf(state.scanEventId);var done=gs.filter(function(g){return g.attended});document.getElementById("scanCount").textContent=done.length;document.getElementById("scanList").innerHTML=done.length?done.map(function(g){return "✓ "+g.n+" ("+g.code+")"}).join("<br>"):"Belum ada tamu check-in untuk acara ini."}
function doCheckin(codeRaw){
var code=(codeRaw||"").trim().split("|")[0].trim().toUpperCase();var box=document.getElementById("scanResult");
var e=evById(state.scanEventId);var gs=guestsOf(state.scanEventId);var g=gs.find(function(x){return x.code.toUpperCase()===code});
if(!g){box.innerHTML='<div class="panel" style="margin-top:14px;background:var(--dangerbg)"><b>Tamu tidak ditemukan</b><p class="small">Kode '+code+' tidak terdaftar untuk acara '+e.couple+'. Periksa pilihan acara atau kode tamu.</p></div>';return}
if(g.attended){box.innerHTML='<div class="panel" style="margin-top:14px;background:var(--warnbg)"><b>Sudah check-in sebelumnya</b><p class="small">'+g.n+' ('+g.code+') untuk acara '+e.couple+' sudah tercatat hadir — QR yang sama tidak bisa dipakai dua kali.</p></div>';return}
g.attended=true;box.innerHTML='<div class="panel" style="margin-top:14px;background:var(--okbg)"><b>Check-in berhasil ✓</b><p class="small">Selamat datang, <b>'+g.n+'</b> · Kode '+g.code+'<br>Acara: '+e.couple+' — '+e.venue+'<br>Kehadiran tercatat dan terlihat di planner client serta ringkasan Admin.</p></div>';
updateScanCount();if(state.clientEventId===e.id)renderClientPages();toast("Check-in tercatat: "+g.n)}
document.getElementById("manualGo").addEventListener("click",function(){doCheckin(document.getElementById("manualCode").value)});
var stream=null,scanLoop=null;
function stopCam(){if(stream){stream.getTracks().forEach(function(t){t.stop()});stream=null}if(scanLoop)cancelAnimationFrame(scanLoop)}
document.getElementById("camStop").addEventListener("click",function(){stopCam();toast("Kamera dimatikan")});
document.getElementById("camStart").addEventListener("click",function(){
var video=document.getElementById("scanVideo");
if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){document.getElementById("camNote").textContent="Kamera tidak tersedia di browser ini — gunakan input kode manual di bawah.";return}
navigator.mediaDevices.getUserMedia({video:{facingMode:"environment"}}).then(function(s){stream=s;video.srcObject=s;video.play();document.getElementById("camNote").textContent="Kamera aktif — arahkan ke QR tamu. Hasil terbaca otomatis.";
var canvas=document.getElementById("scanCanvas"),ctx=canvas.getContext("2d",{willReadFrequently:true});
function loop(){if(!stream)return;if(video.readyState===video.HAVE_ENOUGH_DATA){canvas.width=video.videoWidth||640;canvas.height=video.videoHeight||640;ctx.drawImage(video,0,0,canvas.width,canvas.height);if(window.jsQR){var img=ctx.getImageData(0,0,canvas.width,canvas.height);var res=jsQR(img.data,img.width,img.height);if(res&&res.data){doCheckin(res.data);stopCam();return}}}scanLoop=requestAnimationFrame(loop)}loop();
}).catch(function(){document.getElementById("camNote").textContent="Izin kamera ditolak atau kamera tidak ditemukan — gunakan input kode manual di bawah."})});
/* Pastikan Dewi & Ivano punya akses contoh agar pintu client dari panel PIN bisa dicoba: PIN dibuat Admin dulu di dashboard. Bila belum ada, beri petunjuk lewat toast saat login gagal ditangani di atas. */
