/* Guard: halaman terpisah hanya memuat view-nya sendiri; elemen view lain diganti stub aman */
(function(){var orig=document.getElementById.bind(document);
function stub(){var fn=function(){return stub()};var p=new Proxy(fn,{get:function(t,k){
if(k==="classList")return{add:function(){},remove:function(){},toggle:function(){},contains:function(){return false}};
if(k==="style")return{};if(k==="dataset")return{};if(k==="children")return[];
if(k==="querySelectorAll")return function(){return[]};
if(k==="querySelector")return function(){return null};
if(k==="closest")return function(){return null};
if(k==="getAttribute")return function(){return null};
if(k==="value"||k==="innerHTML"||k==="textContent")return"";
if(k==="paused")return true;if(k==="readyState")return 0;if(k==="currentTime")return 0;
if(k===Symbol.toPrimitive)return function(){return""};
return stub()},set:function(){return true},apply:function(){return stub()}});return p}
document.getElementById=function(id){return orig(id)||stub()}})();

/* ============ DATA ============ */
var PINS={owner:"1111",admin:"2222",scan:"4444"};
var state={role:null,eventId:"dewi-ivano",page:"ringkasan",cpage:"beranda",clientEventId:null,guest:null,scanEventId:"dewi-ivano",music:false,crewUser:null,finPeriod:"semua"};
function rp(n){return "Rp"+Number(n).toLocaleString("id-ID")}
function slugify(s){return s.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")}

function clientSlug(e){return slugify(e.groomNick+"-"+e.brideNick)}
function absUrl(rel){try{return new URL(rel,new URL(window.__BASE__||"./",location.href)).href}catch(err){return rel}}
function saveSession(o){try{sessionStorage.setItem("sehari-session",JSON.stringify(o))}catch(err){}}
function clearSession(){try{sessionStorage.removeItem("sehari-session")}catch(err){}}
var EVENTS=[
{id:"dewi-ivano",couple:"Dewi & Ivano",bride:"Dewi Lestari",groom:"Ivano Pratama",brideNick:"Dewi",groomNick:"Ivano",brideParents:"Putri dari Bapak H. Ahmad Lestari & Ibu Hj. Sari Lestari",groomParents:"Putra dari Bapak Bambang Pratama & Ibu Ratna Pratama",dateLabel:"Sabtu, 20 Desember 2026",akadDate:"2026-12-20",akadTime:"08.00",resepsiTime:"11.00",venue:"Novotel Pontianak",address:"Jl. Budi Karya No. 88, Pontianak Selatan",maps:"https://maps.google.com/?q=Novotel+Pontianak",status:"Persiapan",pkg:"All In Package",price:85000000,paid:45000000,contact:"6281234567001",photo:(window.__BASE__||"./")+"assets/img/img-eb9bdcc41927.jpg",
checklist:[{t:"Booking & kunci venue Novotel",done:true},{t:"Fitting baju pengantin ke-1",done:true},{t:"Test food catering",done:true},{t:"Survei dekorasi pelaminan",done:false},{t:"Gladi bersih H-1",done:false}],
vendors:[{n:"Catering Bu Tini",c:"Katering",s:"Terbooking",p:28000000},{n:"Dekor Bunga Pontianak",c:"Dekorasi",s:"Terbooking",p:18000000},{n:"Lensa Kita Studio",c:"Foto & Video",s:"Terbooking",p:9500000},{n:"MUA Rina Ayu",c:"Make Up",s:"Menunggu DP",p:6500000}],
crews:[{n:"Sinta",r:"PIC Acara"},{n:"Raka",r:"Koordinator Lapangan"},{n:"Putri",r:"Bride Assistant"},{n:"Dimas",r:"Guest Relation"}],
payments:[{l:"DP client (Termin 1)",a:25000000,s:"Lunas"},{l:"Termin 2 client",a:20000000,s:"Lunas"},{l:"Pelunasan client",a:40000000,s:"Belum"}],
rundown:[{t:"05.30",a:"Crew kumpul & briefing di lobi hotel",p:"PIC Acara"},{t:"06.00",a:"Make up pengantin wanita dimulai",p:"Bride Assistant"},{t:"08.00",a:"Akad nikah",p:"PIC Acara"},{t:"09.30",a:"Sesi foto keluarga",p:"Foto"},{t:"11.00",a:"Resepsi dibuka, tamu dipersilakan masuk",p:"Guest Relation"},{t:"13.30",a:"Lempar bunga & penutup",p:"MC"}]},
{id:"ricky-dini",couple:"Ricky & Dini",bride:"Dini Anggraini",groom:"Ricky Fernando",brideNick:"Dini",groomNick:"Ricky",brideParents:"Putri dari Bapak Joko Anggraini & Ibu Wulan",groomParents:"Putra dari Bapak Ferry Fernando & Ibu Lisa",dateLabel:"Sabtu, 16 Januari 2027",akadDate:"2027-01-16",akadTime:"08.00",resepsiTime:"11.00",venue:"Qubu Resort Kubu Raya",address:"Jl. Arteri Supadio Km 12, Kubu Raya",maps:"https://maps.google.com/?q=Qubu+Resort",status:"Persiapan",pkg:"Planner",price:55000000,paid:20000000,contact:"6281234567002",photo:(window.__BASE__||"./")+"assets/img/img-1a331716072d.webp",
checklist:[{t:"Booking venue Qubu Resort",done:true},{t:"Pilih vendor dekorasi",done:false},{t:"Fitting perdana",done:false}],
vendors:[{n:"Dekor Taman Asri",c:"Dekorasi",s:"Terbooking",p:14000000},{n:"Catering Qubu",c:"Katering",s:"Terbooking",p:21000000},{n:"Harmoni Band",c:"Musik",s:"Menunggu DP",p:5000000}],
crews:[{n:"Sinta",r:"PIC Acara"},{n:"Bima",r:"Koordinator Lapangan"},{n:"Nadia",r:"Bride Assistant"}],
payments:[{l:"DP client (Termin 1)",a:20000000,s:"Lunas"},{l:"Pelunasan client",a:35000000,s:"Belum"}],
rundown:[{t:"06.00",a:"Crew kumpul di Qubu Resort",p:"PIC"},{t:"08.00",a:"Akad nikah outdoor",p:"PIC"},{t:"11.00",a:"Resepsi taman",p:"MC"}]},
{id:"budi-mariani",couple:"Budi & Mariani",bride:"Mariani Sari",groom:"Budi Hartono",brideNick:"Mariani",groomNick:"Budi",brideParents:"Putri dari Bapak Paulus Sari & Ibu Maria",groomParents:"Putra dari Bapak Hartono Wijaya & Ibu Chen Li",dateLabel:"Sabtu, 6 Februari 2027",akadDate:"2027-02-06",akadTime:"09.00",resepsiTime:"12.00",venue:"Hotel Mercure Pontianak",address:"Jl. Jenderal Ahmad Yani No. 91, Pontianak",maps:"https://maps.google.com/?q=Hotel+Mercure+Pontianak",status:"Persiapan",pkg:"On The Day",price:18000000,paid:9000000,contact:"6281234567003",photo:(window.__BASE__||"./")+"assets/img/img-888b68834938.jpg",
checklist:[{t:"Briefing rundown dengan client",done:true},{t:"Konfirmasi vendor client",done:false},{t:"Technical meeting H-7",done:false}],
vendors:[{n:"Vendor client sendiri",c:"Dekorasi",s:"Dikelola client",p:0},{n:"MC Andra",c:"MC",s:"Terbooking",p:2500000}],
crews:[{n:"Raka",r:"PIC Acara"},{n:"Putri",r:"Bride Assistant"}],
payments:[{l:"DP client",a:9000000,s:"Lunas"},{l:"Pelunasan client",a:9000000,s:"Belum"}],
rundown:[{t:"07.00",a:"Crew standby di Mercure",p:"PIC"},{t:"09.00",a:"Pemberkatan / akad",p:"PIC"},{t:"12.00",a:"Resepsi",p:"MC"}]},
{id:"beni-putri",couple:"Beni & Putri",bride:"Putri Maharani",groom:"Beni Saputra",brideNick:"Putri",groomNick:"Beni",brideParents:"Putri dari Bapak Sapto Maharani & Ibu Dewi",groomParents:"Putra dari Bapak Saputra Hadi & Ibu Ani",dateLabel:"Sabtu, 12 Desember 2026",akadDate:"2026-12-12",akadTime:"08.00",resepsiTime:"11.00",venue:"Grand Mahkota Hotel",address:"Jl. Sidas No. 8, Pontianak Kota",maps:"https://maps.google.com/?q=Grand+Mahkota+Hotel+Pontianak",status:"Hari H",pkg:"All In Package",price:78000000,paid:78000000,contact:"6281234567004",photo:(window.__BASE__||"./")+"assets/img/img-014962cf24a7.jpg",
checklist:[{t:"Semua vendor tiba di venue",done:true},{t:"Sound check MC & band",done:true},{t:"Meja penerima tamu siap + QR",done:true},{t:"Pengantin tiba di venue",done:false}],
vendors:[{n:"Catering Mahkota",c:"Katering",s:"Di venue",p:26000000},{n:"Dekor Kemuning",c:"Dekorasi",s:"Di venue",p:16500000},{n:"Snap Story",c:"Foto & Video",s:"Di venue",p:8800000}],
crews:[{n:"Sinta",r:"PIC Acara"},{n:"Dimas",r:"Guest Relation"},{n:"Nadia",r:"Bride Assistant"},{n:"Raka",r:"Koordinator Lapangan"}],
payments:[{l:"DP client",a:30000000,s:"Lunas"},{l:"Pelunasan client",a:48000000,s:"Lunas"}],
rundown:[{t:"05.30",a:"Crew kumpul",p:"PIC"},{t:"08.00",a:"Akad nikah",p:"PIC"},{t:"11.00",a:"Resepsi",p:"MC"}]},
{id:"monica-fadzlur",couple:"Monica & Fadzlur",bride:"Monica Chen",groom:"Fadzlur Rahman",brideNick:"Monica",groomNick:"Fadzlur",brideParents:"Putri dari Bapak Chen Wei & Ibu Linda",groomParents:"Putra dari Bapak Rahman Ali & Ibu Fatimah",dateLabel:"Sabtu, 14 November 2026",akadDate:"2026-11-14",akadTime:"08.00",resepsiTime:"11.00",venue:"Aston Pontianak",address:"Jl. Gajah Mada No. 21, Pontianak",maps:"https://maps.google.com/?q=Aston+Pontianak",status:"Selesai",pkg:"All In Package",price:82000000,paid:82000000,contact:"6281234567005",photo:(window.__BASE__||"./")+"assets/img/img-421120bd728b.jpg",
checklist:[{t:"Acara selesai & serah terima",done:true}],vendors:[{n:"Catering Aston",c:"Katering",s:"Selesai",p:27000000}],crews:[{n:"Sinta",r:"PIC Acara"}],payments:[{l:"Lunas",a:82000000,s:"Lunas"}],rundown:[{t:"08.00",a:"Akad nikah",p:"PIC"},{t:"11.00",a:"Resepsi",p:"MC"}]}
];
EVENTS.forEach(function(e){e.clientPin=null;e.clientLink=null;
e.invitation={brideNick:e.brideNick,groomNick:e.groomNick,bride:e.bride,groom:e.groom,brideParents:e.brideParents,groomParents:e.groomParents,photo:e.photo,akadDate:e.akadDate,akadTime:e.akadTime,resepsiDate:e.akadDate,resepsiTime:e.resepsiTime,venue:e.venue,address:e.address,maps:e.maps,theme:"marun",liveUrl:"",groomIG:(e.id==="dewi-ivano"?"@ivano.pratama":""),brideIG:(e.id==="dewi-ivano"?"@dewi.lestari":""),giftReceiver:e.bride,giftPhone:"0857 5012 6354",bankName:"BCA",bankNo:"8210 4455 21",bankHolder:e.bride,ewalletName:"DANA",ewalletNo:"0857 5012 6354",giftAddress:"Jl. Budi Karya, Pontianak Selatan (kediaman mempelai wanita)",coverPhoto:e.photo,groomPhoto:e.photo,bridePhoto:e.photo,storyPhotos:[(window.__BASE__||"./")+"assets/img/img-eb9bdcc41927.jpg",(window.__BASE__||"./")+"assets/img/img-888b68834938.jpg"],musicId:"beautiful-in-white",gallery:[(window.__BASE__||"./")+"assets/img/img-eb9bdcc41927.jpg",(window.__BASE__||"./")+"assets/img/img-888b68834938.jpg",(window.__BASE__||"./")+"assets/img/img-014962cf24a7.jpg",(window.__BASE__||"./")+"assets/img/img-421120bd728b.jpg",(window.__BASE__||"./")+"assets/img/img-1a331716072d.webp"],story:[{y:"2021",t:"Pertama Bertemu",d:"Bertemu di acara komunitas fotografi di Pontianak, berawal dari hobi yang sama."},{y:"2024",t:"Lamaran",d:"Lamaran sederhana bersama keluarga besar di rumah mempelai wanita."}]};
e.stages=[{n:"RT / RW",s:"Selesai"},{n:"Kelurahan",s:"Selesai"},{n:"Puskesmas",s:"Proses"},{n:"KUA",s:"Belum"},{n:"Akad",s:"Belum"},{n:"Resepsi",s:"Belum"}];
e.docs=[{n:"KTP kedua calon pengantin",done:true},{n:"Kartu Keluarga (KK)",done:true},{n:"Akta kelahiran",done:true},{n:"Surat pengantar RT/RW (N1)",done:true},{n:"Surat keterangan belum menikah (N2)",done:false},{n:"Surat izin orang tua (N5, bila usia di bawah 21)",done:false},{n:"Pas foto 2x3 & 4x6 latar biru",done:false},{n:"Hasil cek kesehatan / imunisasi TT dari Puskesmas",done:false},{n:"Surat rekomendasi nikah dari KUA asal (bila beda kecamatan)",done:false}];
e.seserahan=[{cat:"Alat Ibadah",n:"Mukena & sajadah set",p:450000,link:"https://www.tokopedia.com",bought:true},{cat:"Make Up",n:"Lipstik & bedak set",p:385000,link:"https://www.shopee.co.id",bought:false},{cat:"Bodycare",n:"Body lotion & parfum",p:290000,link:"https://www.shopee.co.id",bought:false},{cat:"Toiletries",n:"Handuk couple & sabun set",p:175000,link:"https://www.tokopedia.com",bought:true},{cat:"Pakaian",n:"Baju tidur couple",p:320000,link:"https://www.shopee.co.id",bought:false},{cat:"Skincare",n:"Paket skincare dasar",p:410000,link:"https://www.shopee.co.id",bought:false},{cat:"Pakaian Dalam",n:"Set pakaian dalam",p:210000,link:"https://www.tokopedia.com",bought:false},{cat:"Aksesoris",n:"Tas & dompet kulit",p:550000,link:"https://www.shopee.co.id",bought:false},{cat:"Set Perhiasan",n:"Kalung & gelang emas",p:3500000,link:"",bought:false}];
e.expenses=[{cat:"Venue & Katering",n:"DP venue + katering",a:20000000},{cat:"Dekorasi",n:"DP dekorasi pelaminan",a:8000000},{cat:"Busana & MUA",n:"Sewa busana + MUA",a:6500000},{cat:"Dokumentasi",n:"DP foto & video",a:4000000},{cat:"Administrasi",n:"Biaya KUA & berkas",a:650000}];
e.budgetTotal=60000000;
});
var LEADS=[{n:"Rina & Fajar",wa:"6281345678901",tgl:"2027-03-20",venue:"Hotel Ibis Pontianak",tamu:300,layanan:"All In Package",status:"Baru"},{n:"Salsa & Yoga",wa:"6281345678902",tgl:"2027-04-10",venue:"Qubu Resort",tamu:500,layanan:"Planner",status:"Dihubungi"},{n:"Tania & Aldo",wa:"6281345678903",tgl:"2027-05-01",venue:"Belum menentukan",tamu:200,layanan:"On The Day",status:"Baru"}];

/* Crew terdaftar (dikelola Owner) — PIN pribadi dipakai masuk panel Crew */
var CREW_DB=[
{n:"Sinta",j:"PIC Acara",wa:"6281234567101",pin:"5101",aktif:true},
{n:"Raka",j:"Koordinator Lapangan",wa:"6281234567102",pin:"5102",aktif:true},
{n:"Putri",j:"Bride Assistant",wa:"6281234567103",pin:"5103",aktif:true},
{n:"Dimas",j:"Guest Relation",wa:"6281234567104",pin:"5104",aktif:true},
{n:"Bima",j:"Runner",wa:"6281234567105",pin:"5105",aktif:true},
{n:"Nadia",j:"Bride Assistant",wa:"6281234567106",pin:"5106",aktif:false}];
var APPROVALS=[
{t:"Diskon 5% paket All In — Ricky & Dini",d:"Diminta Admin · alasan: client ambil vendor partner",status:"Menunggu"},
{t:"Pengeluaran: sewa lighting tambahan Beni & Putri — Rp1.250.000",d:"Diminta PIC Acara · bukti foto terlampir",status:"Menunggu"},
{t:"Fee tambahan crew lembur — Monica & Fadzlur Rp600.000",d:"Diminta Admin",status:"Menunggu"}];
/* Konten landing page yang dikelola dari Sistem 2 (persiapan satu database) */
var GALERI_LP=[
{n:"Dewi & Ivano",m:"All In Package · Novotel Pontianak",cat:"All In Package",img:(window.__BASE__||"./")+"assets/img/img-888b68834938.jpg"},
{n:"Budi & Mariani",m:"Lumen Coffee, Pontianak",cat:"Resepsi",img:(window.__BASE__||"./")+"assets/img/img-014962cf24a7.jpg"},
{n:"Ricky & Dini",m:"Hotel Patoka, Sungai Pinyuh",cat:"Resepsi",img:(window.__BASE__||"./")+"assets/img/img-eb9bdcc41927.jpg"},
{n:"Beni & Putri",m:"Akad nikah · 6 November 2026",cat:"Akad nikah",img:(window.__BASE__||"./")+"assets/img/img-1a331716072d.webp"},
{n:"Tasya & Murtadho",m:"Resepsi · Pontianak",cat:"Resepsi",img:(window.__BASE__||"./")+"assets/img/img-421120bd728b.jpg"},
{n:"Endah & Romel",m:"Resepsi · Pontianak",cat:"Resepsi",img:(window.__BASE__||"./")+"assets/img/img-888b68834938.jpg"},
{n:"Monica & Fadzlur",m:"Resepsi · Pontianak",cat:"Resepsi",img:(window.__BASE__||"./")+"assets/img/img-014962cf24a7.jpg"},
{n:"Ridho & Riri",m:"Resepsi · Pontianak",cat:"Resepsi",img:(window.__BASE__||"./")+"assets/img/img-eb9bdcc41927.jpg"}];
var LAYANAN_LP=[
{name:"All In Package",category:"Paket lengkap",price:"Rp57,5 jt untuk 1.000 tamu",img:(window.__BASE__||"./")+"assets/img/img-888b68834938.jpg",desc:"Satu paket untuk seluruh kebutuhan pernikahan dalam satu hari, dipersiapkan dan dikoordinasikan bersama Sehari Organize.",list:["Tim organizer penuh: PIC, bride assistant, runner, dan penjaga tamu","Dekorasi pelaminan (The Royal Mantiko)","Catering untuk tamu undangan (Radjo Mantiko Catering)","Makeup pengantin, hairdo, busana akad dan resepsi","Foto & video serta wedding content creator","Entertainment, lighting, dan sound system","MC acara, hantaran/seserahan, dan henna pengantin"]},
{name:"Planner",category:"Pendampingan persiapan",price:"Harga lewat konsultasi",img:(window.__BASE__||"./")+"assets/img/img-014962cf24a7.jpg",desc:"Pendampingan persiapan acara sejak jauh hari sebelum hari H: dari konsep, susunan vendor, sampai rundown final.",list:["Konsultasi konsep acara, venue, dan perkiraan jumlah tamu","Rekomendasi dan koordinasi vendor kolaborasi","Penyusunan checklist persiapan mundur dari hari H","Technical meeting bersama vendor dan keluarga","Penyusunan rundown acara final","Bride Assistant dan Runner bisa ditambahkan"]},
{name:"On The Day",category:"Koordinasi hari H",price:"Harga lewat konsultasi",img:(window.__BASE__||"./")+"assets/img/img-eb9bdcc41927.jpg",desc:"Tim yang menjalankan acaramu di hari H sesuai rundown, supaya kamu dan keluarga cukup hadir dan menikmati harinya.",list:["PIC memegang rundown dan alur acara sepanjang hari","Bride assistant mendampingi pengantin sampai acara selesai","Runner siap untuk kebutuhan mendadak di lapangan","Koordinasi kedatangan dan kesiapan vendor di venue","Penjaga tamu mencatat kehadiran di meja penerima","Briefing crew dan gladi alur prosesi"]}];
/* Form konsultasi landing page yang diedit Admin (prototype: tersimpan di sesi ini, belum tersinkron ke landing sampai satu database) */
var FORM_KONSULTASI_DEFAULT={title:"Konsultasi Gratis",desc:"Ceritakan rencana pernikahanmu, tim Sehari Organize akan menghubungimu lewat WhatsApp untuk cek ketersediaan tanggal dan penawaran.",button:"Kirim Konsultasi",success:"Terima kasih! Konsultasimu sudah kami terima. Admin Sehari Organize akan menghubungimu lewat WhatsApp secepatnya.",fields:[
{id:"nama",label:"Nama calon pengantin",placeholder:"Cth: Dewi & Ivano",type:"text",required:true,core:true},
{id:"wa",label:"Nomor WhatsApp",placeholder:"Cth: 0812 3456 7890",type:"tel",required:true,core:true},
{id:"tanggal",label:"Tanggal acara",placeholder:"",type:"date",required:false,core:true},
{id:"paket",label:"Paket / layanan diminati",placeholder:"Pilih paket / layanan",type:"select",required:false,core:true,options:["All In Package","Planner","On The Day","Bride Assistant","Runner","Belum tahu, minta saran"]},
{id:"lokasi",label:"Lokasi / venue acara",placeholder:"Cth: Novotel Pontianak",type:"text",required:false,core:true},
{id:"tamu",label:"Perkiraan jumlah tamu",placeholder:"Cth: 300",type:"number",required:false,core:true},
{id:"pesan",label:"Pesan / kebutuhan acara",placeholder:"Ceritakan konsep, kebutuhan, atau pertanyaanmu…",type:"textarea",required:false,core:true}]};
var FORM_KONSULTASI=JSON.parse(JSON.stringify(FORM_KONSULTASI_DEFAULT));
/* Keuangan: transaksi pembayaran client (tanggal & metode) + pengeluaran */
var FIN_META={"dewi-ivano":[["2026-09-12","Transfer Bank","DP"],["2026-11-08","Transfer Bank","Termin"],["2026-12-18","Transfer Bank","Pelunasan"]],
"ricky-dini":[["2026-10-05","QRIS","DP"],["2027-01-09","Transfer Bank","Pelunasan"]],
"budi-mariani":[["2026-11-20","Tunai","DP"],["2027-01-30","Transfer Bank","Pelunasan"]],
"beni-putri":[["2026-08-14","Transfer Bank","DP"],["2026-12-05","Transfer Bank","Pelunasan"]],
"monica-fadzlur":[["2026-11-10","Transfer Bank","Pelunasan"]]};
function finTx(){var out=[];EVENTS.forEach(function(e){e.payments.forEach(function(p,i){var m=(FIN_META[e.id]||[])[i]||["2026-12-01","Transfer Bank","Termin"];out.push({client:e.couple,pkg:e.pkg,label:p.l,jenis:m[2],tgl:m[0],metode:m[1],a:p.a,status:p.s})})});return out.sort(function(a,b){return a.tgl.localeCompare(b.tgl)})}
var FIN_EXP=[
{tgl:"2026-08-20",cat:"Biaya Vendor",label:"DP catering & dekorasi — Beni & Putri",a:22000000},
{tgl:"2026-09-18",cat:"Biaya Vendor",label:"DP venue & catering — Dewi & Ivano",a:20000000},
{tgl:"2026-10-10",cat:"Biaya Vendor",label:"DP dekorasi — Ricky & Dini",a:12000000},
{tgl:"2026-10-25",cat:"Marketing",label:"Iklan Instagram & konten portofolio",a:2400000},
{tgl:"2026-11-12",cat:"Biaya Vendor",label:"Pelunasan vendor — Monica & Fadzlur",a:27000000},
{tgl:"2026-11-15",cat:"Fee Crew",label:"Fee crew hari H — Monica & Fadzlur",a:3600000},
{tgl:"2026-11-22",cat:"Operasional",label:"Transport survei venue & technical meeting",a:1800000},
{tgl:"2026-11-28",cat:"Biaya Vendor",label:"DP MC & vendor pendukung — Budi & Mariani",a:2500000},
{tgl:"2026-12-03",cat:"Biaya Vendor",label:"Termin vendor dekorasi & dokumentasi — Dewi & Ivano",a:15000000},
{tgl:"2026-12-06",cat:"Fee Crew",label:"Fee crew hari H — Beni & Putri",a:4200000},
{tgl:"2026-12-08",cat:"Biaya Vendor",label:"Pelunasan vendor — Beni & Putri",a:18000000},
{tgl:"2026-12-10",cat:"Operasional",label:"Sewa lighting tambahan & perlengkapan",a:1250000}];
var BULAN=["Jan","Feb","Mar","Apr","Mei","Jun","Jul","Agu","Sep","Okt","Nov","Des"];
function tglLabel(iso){var p=iso.split("-");return (+p[2])+" "+BULAN[+p[1]-1]+" "+p[0]}
function finFilter(iso){var f=state.finPeriod;if(f==="semua")return true;if(f.length===4)return iso.slice(0,4)===f;return iso.slice(0,7)===f}
var GUESTS={"dewi-ivano":[{n:"Bapak Budi Santoso",code:"DWI-001",attended:false,rsvp:"",vip:true},{n:"Ibu Siti Rahmawati",code:"DWI-002",attended:false,rsvp:""},{n:"Keluarga Besar Lestari",code:"DWI-003",attended:false,rsvp:"Hadir",vip:true},{n:"Andi Wijaya & Pasangan",code:"DWI-004",attended:false,rsvp:""},{n:"dr. Maya Kusuma",code:"DWI-005",attended:false,rsvp:"Hadir"}],
"ricky-dini":[{n:"Bapak Ferry Fernando",code:"RKD-001",attended:false,rsvp:""},{n:"Ibu Wulan Anggraini",code:"RKD-002",attended:false,rsvp:""}],
"budi-mariani":[{n:"Bapak Paulus Sari",code:"BDM-001",attended:false,rsvp:""}],
"beni-putri":[{n:"Bapak Sapto Maharani",code:"BNP-001",attended:true,rsvp:"Hadir",vip:true},{n:"Ibu Ani Saputra",code:"BNP-002",attended:false,rsvp:"Hadir"}],
"monica-fadzlur":[{n:"Bapak Chen Wei",code:"MNF-001",attended:true,rsvp:"Hadir",vip:true}]};
var WISHES={"dewi-ivano":[{n:"Keluarga Besar Lestari",m:"Selamat Dewi & Ivano, semoga lancar sampai hari H!",r:"Hadir",c:"4",t:"12 Des 2026 · 19.42"},{n:"dr. Maya Kusuma",m:"Barakallah, semoga menjadi keluarga sakinah mawaddah warahmah.",r:"Hadir",c:"1",t:"13 Des 2026 · 08.15"}],
"ricky-dini":[{n:"Ibu Wulan Anggraini",m:"Selamat Ricky & Dini, ditunggu hari bahagianya!",r:"Hadir",c:"2",t:"10 Des 2026 · 20.03"}],
"budi-mariani":[{n:"Bapak Paulus Sari",m:"Turut berbahagia untuk Budi & Mariani.",r:"Belum Pasti",c:"1",t:"11 Des 2026 · 07.30"}],
"beni-putri":[{n:"Ibu Ani Saputra",m:"Selamat Beni & Putri, semoga langgeng sampai kakek nenek.",r:"Hadir",c:"2",t:"12 Des 2026 · 21.10"}],
"monica-fadzlur":[{n:"Bapak Chen Wei",m:"Selamat Monica & Fadzlur, acaranya berkesan sekali.",r:"Hadir",c:"2",t:"14 Nov 2026 · 13.45"}]};
var GIFTS={"dewi-ivano":[{n:"Keluarga Besar Lestari",via:"Transfer BCA",a:1000000,item:"",t:"12 Des 2026 · 19.45",status:"Diterima"},{n:"dr. Maya Kusuma",via:"DANA",a:500000,item:"",t:"13 Des 2026 · 08.20",status:"Diterima"},{n:"Bapak Budi Santoso",via:"Kado Fisik",a:0,item:"Set peralatan dapur",t:"13 Des 2026 · 10.05",status:"Menunggu konfirmasi"}],
"ricky-dini":[{n:"Ibu Wulan Anggraini",via:"Transfer BCA",a:750000,item:"",t:"10 Des 2026 · 20.10",status:"Diterima"}],
"budi-mariani":[{n:"Bapak Paulus Sari",via:"DANA",a:300000,item:"",t:"11 Des 2026 · 07.35",status:"Diterima"}],
"beni-putri":[{n:"Bapak Sapto Maharani",via:"Transfer BCA",a:2000000,item:"",t:"12 Des 2026 · 12.30",status:"Diterima"},{n:"Ibu Ani Saputra",via:"Kado Fisik",a:0,item:"Sprei & bed cover set",t:"12 Des 2026 · 13.02",status:"Diterima"}],
"monica-fadzlur":[{n:"Bapak Chen Wei",via:"Transfer BCA",a:1500000,item:"",t:"14 Nov 2026 · 13.50",status:"Diterima"}]};
function giftsOf(id){return GIFTS[id]||[]}
function wishesOf(id){return WISHES[id]||[]}
function nowLabel(){var d=new Date();return d.getDate()+" "+BULAN[d.getMonth()]+" "+d.getFullYear()+" · "+String(d.getHours()).padStart(2,"0")+"."+String(d.getMinutes()).padStart(2,"0")}
function giftConfirmHTML(inv,g,btnCls){return '<div class="inv-card gift-confirm" style="text-align:left;margin-top:16px"><b>Konfirmasi Gift</b><p class="small" style="margin-top:4px">Sudah transfer atau mengirim kado? Konfirmasi di sini agar tercatat di planner mempelai.</p><label class="fl">Nama pengirim</label><input type="text" id="giftName" value="'+esc(g.n)+'"><label class="fl">Melalui</label><select id="giftVia"><option>Transfer '+esc(inv.bankName)+'</option><option>'+esc(inv.ewalletName)+'</option><option>Kado Fisik</option></select><label class="fl">Nominal (Rp) / isi kado</label><input type="text" id="giftAmt" placeholder="Cth: 500000 atau set peralatan dapur"><button type="button" class="'+btnCls+'" style="margin-top:14px;width:100%" id="giftSend">Kirim Konfirmasi Gift</button><p class="small" id="giftDone" style="display:none;margin-top:10px;font-weight:700">Terima kasih, gift kamu sudah tercatat di planner mempelai.</p></div>'}
var TEMPLATES={
islami:"Assalamu'alaikum Warahmatullahi Wabarakatuh.\n\nKepada Yth. Bapak/Ibu/Saudara/i\n{nama_tamu}\ndi tempat\n\nDengan memohon rahmat dan ridho Allah SWT, kami bermaksud mengundang Bapak/Ibu/Saudara/i untuk hadir di acara pernikahan kami, {nama_mempelai}, yang insya Allah dilaksanakan pada {tanggal_acara} di {venue}.\n\nUndangan lengkap dapat dibuka melalui link berikut:\n{link_undangan}\n\nMerupakan suatu kehormatan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.\n\nWassalamu'alaikum Warahmatullahi Wabarakatuh.\nKami yang berbahagia, {nama_mempelai}",
umum:"Kepada Yth. Bapak/Ibu/Saudara/i\n{nama_tamu}\ndi tempat\n\nDengan sukacita, kami mengundang Bapak/Ibu/Saudara/i untuk hadir di acara pernikahan kami, {nama_mempelai}, pada {tanggal_acara} di {venue}.\n\nUndangan lengkap:\n{link_undangan}\n\nKehadiran dan doa restu Bapak/Ibu/Saudara/i sangat berarti bagi kami.\n\nHormat kami, {nama_mempelai}",
santai:"Halo {nama_tamu}!\n\nKabar bahagia: kami, {nama_mempelai}, akan menikah pada {tanggal_acara} di {venue}. Kamu diundang ya!\n\nBuka undangannya di sini:\n{link_undangan}\n\nDitunggu kehadirannya, jangan lupa isi RSVP di dalam undangannya."};
var curTemplate=TEMPLATES.islami;
var MUSIC_TRACKS=[{id:"beautiful-in-white",legacy:"RQVmSCL1w5Y",title:"Beautiful In White - Saxserenade (Westlife - Saxophone Cover)",file:(window.__BASE__||"./")+"assets/audio/beautiful-in-white.mp3"},{id:"janji-suci",legacy:"jg_OrbvMf2A",title:"Janji Suci - Yovie & Nuno (Saxophone Cover by Dori Wirawan)",file:(window.__BASE__||"./")+"assets/audio/janji-suci.mp3"},{id:"sampai-jadi-debu",legacy:"jEOCh6mKPlg",title:"Sampai Jadi Debu - Banda Neira (Saxophone Cover by Dori Wirawan)",file:(window.__BASE__||"./")+"assets/audio/sampai-jadi-debu.mp3"}];
function musicTrack(id){return MUSIC_TRACKS.find(function(t){return t.id===id||t.legacy===id})||MUSIC_TRACKS[0]}
function ev(){return EVENTS.find(function(e){return e.id===state.eventId})}
function evById(id){return EVENTS.find(function(e){return e.id===id})}
function guestsOf(id){return GUESTS[id]||[]}
function toast(m){var t=document.getElementById("toast");t.textContent=m;t.classList.add("show");setTimeout(function(){t.classList.remove("show")},2600)}
function esc(t){return String(t==null?"":t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}
function closeDrawer(){var d=document.getElementById("dashDrawer"),sc=document.getElementById("dashScrim");if(d){d.classList.remove("open");d.setAttribute("aria-hidden","true")}if(sc)sc.classList.remove("open");var hb=document.getElementById("tabMoreBtn");if(hb)hb.setAttribute("aria-expanded","false")}
function openDrawer(){var d=document.getElementById("dashDrawer"),sc=document.getElementById("dashScrim");if(d){d.classList.add("open");d.setAttribute("aria-hidden","false")}if(sc)sc.classList.add("open");var hb=document.getElementById("tabMoreBtn");if(hb)hb.setAttribute("aria-expanded","true")}
function show(id){closeDrawer();document.querySelectorAll(".view").forEach(function(v){v.classList.remove("active")});document.getElementById(id).classList.add("active");window.scrollTo(0,0);document.body.classList.toggle("in-app",id==="view-dash"||id==="view-client");document.body.classList.toggle("crew-mode",id==="view-dash"&&state.role==="crew")}
/* ============ PIN ============ */
var selRole="owner";
document.querySelectorAll(".role-opt").forEach(function(b){b.addEventListener("click",function(){document.querySelectorAll(".role-opt").forEach(function(x){x.classList.remove("sel")});b.classList.add("sel");selRole=b.dataset.role;document.getElementById("pinErr").classList.remove("show")})});
document.getElementById("pinCancel").addEventListener("click",function(){document.getElementById("pinInput").value=""});
document.getElementById("pinGo").addEventListener("click",function(){
var v=document.getElementById("pinInput").value.trim();
if(selRole==="crew"){var cu=CREW_DB.find(function(c){return c.pin===v&&c.aktif});
if(!cu){document.getElementById("pinErr").textContent="PIN crew tidak ditemukan atau crew nonaktif. Minta PIN pribadimu ke Owner.";document.getElementById("pinErr").classList.add("show");return}
document.getElementById("pinInput").value="";state.crewUser=cu;state.role="crew";
var assigned=EVENTS.find(function(e){return e.status!=="Selesai"&&e.crews.some(function(c){return c.n===cu.n})})||EVENTS[0];
state.eventId=assigned.id;saveSession({role:"crew",crewPin:cu.pin,crewName:cu.n,eventId:assigned.id});location.href=(window.__BASE__||"./")+"crew/tugas.html";return}
if(v!==PINS[selRole]){document.getElementById("pinErr").textContent="PIN salah untuk peran yang dipilih. Coba lagi.";document.getElementById("pinErr").classList.add("show");return}
document.getElementById("pinInput").value="";
if(selRole==="scan"){saveSession({role:"scan",eventId:state.eventId});location.href=(window.__BASE__||"./")+"scan/";return}
state.role=selRole;saveSession({role:selRole,eventId:state.eventId});location.href=(window.__BASE__||"./")+selRole+"/ringkasan.html"});
/* ============ DASHBOARD ============ */
var MENUS={owner:[["ringkasan","Ringkasan"],["acara","Acara"],["lead","Lead Konsultasi"],["persetujuan","Persetujuan"],["laporan","Laporan Keuangan"],["crew","Crew"]],
admin:[["ringkasan","Ringkasan"],["lead","Lead Konsultasi"],["acara","Acara"],["rundown","Rundown"],["harih","Mode Hari H"],["galeri","Galeri"],["layanan","Layanan"],["pesan","Pesan Konsultasi"],["form","Form Konsultasi"]],
crew:[["tugas","Tugas Saya"],["rundownc","Rundown"]]};
var TITLES={ringkasan:["Ringkasan <em>usaha</em>","Ringkasan seluruh menu — ketuk kartu untuk membuka halamannya."],acara:["Progres <em>acara client</em>","Pantau progres persiapan setiap client."],lead:["Lead <em>konsultasi</em>","Calon client dari form konsultasi landing page."],persetujuan:["Persetujuan <em>owner</em>","Diskon & pengeluaran yang menunggu keputusan owner."],laporan:["Laporan <em>keuangan</em>","Pendapatan, pengeluaran, laba, dan piutang Sehari Organize."],crew:["Kelola <em>crew</em>","Seluruh crew beserta jabatan dan PIN akses panel Crew."],rundown:["Rundown <em>acara</em>","Susun rundown — client & crew melihat dari sini."],harih:["Mode <em>Hari H</em>","Pantau jalannya acara hari ini."],galeri:["Galeri <em>landing page</em>","Foto portofolio yang tampil di landing page."],layanan:["Layanan <em>landing page</em>","Paket layanan yang tampil di landing page."],pesan:["Pesan <em>konsultasi</em>","Kiriman konsultasi client dari landing page — kelola status dan tindak lanjuti via WhatsApp."],form:["Form <em>konsultasi</em>","Atur judul, kolom, dan teks formulir konsultasi landing page — pratinjaunya langsung berubah."],tugas:["Tugas <em>saya</em>","Penugasanmu untuk acara yang ditugaskan."],rundownc:["Rundown <em>acara</em>","Rundown dari Admin untuk acara yang ditugaskan."]};
function buildDash(){
var m=document.getElementById("sideMenus");var menus=MENUS[state.role];
m.innerHTML='<div class="side-label">'+(state.role==="crew"?"TUGAS LAPANGAN":"MENU "+state.role.toUpperCase())+'</div><div class="snav">'+menus.map(function(x){return '<button data-pg="'+x[0]+'">'+x[1]+"</button>"}).join("")+"</div>";
m.querySelectorAll("button").forEach(function(b){b.addEventListener("click",function(){goPage(b.dataset.pg)})});
/* Bottom tab bar mobile: menu utama terpenting per peran + hamburger kanan untuk menu sisa (crew tanpa hamburger) */
var TAB_MAIN={owner:["ringkasan","acara","laporan","crew"],admin:["ringkasan","acara","lead","pesan"],crew:["tugas","rundownc"]};
var TAB_LABEL={ringkasan:["⌂","Ringkasan"],acara:["▦","Acara"],laporan:["▥","Laporan"],crew:["⚑","Crew"],lead:["✉","Lead"],pesan:["✎","Pesan"],tugas:["✓","Tugas"],rundownc:["◷","Rundown"]};
var mainKeys=TAB_MAIN[state.role]||menus.slice(0,4).map(function(x){return x[0]});
var labelOf=function(k){var f=menus.find(function(x){return x[0]===k});return f?f[1]:k};
var restMenus=menus.filter(function(x){return mainKeys.indexOf(x[0])<0});
var tb=document.getElementById("dashTabbar");
tb.innerHTML=mainKeys.map(function(k){var t=TAB_LABEL[k]||["•",labelOf(k).split(" ")[0]];return '<button data-pg="'+k+'"><span class="tb-ico" aria-hidden="true">'+t[0]+'</span><span class="tb-lbl">'+t[1]+"</span></button>"}).join("")
+(restMenus.length?'<button class="tb-more" id="tabMoreBtn" aria-label="Menu lainnya" aria-expanded="false"><span class="tb-ico" aria-hidden="true">☰</span><span class="tb-lbl">Menu</span></button>':"");
tb.style.gridTemplateColumns="repeat("+(mainKeys.length+(restMenus.length?1:0))+",minmax(0,1fr))";
tb.classList.add("show");
tb.querySelectorAll("button[data-pg]").forEach(function(b){b.addEventListener("click",function(){closeDrawer();goPage(b.dataset.pg)})});
var moreBtn=document.getElementById("tabMoreBtn");if(moreBtn)moreBtn.addEventListener("click",openDrawer);
var dm=document.getElementById("drawerMenus");
dm.innerHTML=restMenus.map(function(x){return '<button data-pg="'+x[0]+'">'+x[1]+"</button>"}).join("");
dm.querySelectorAll("button").forEach(function(b){b.addEventListener("click",function(){closeDrawer();goPage(b.dataset.pg)})});
document.getElementById("drawerRole").textContent="MENU "+state.role.toUpperCase();
closeDrawer();
document.getElementById("searchWrap").style.display=(state.role==="crew")?"none":"block";
var names={owner:["OW","Owner","Pemilik · Sehari Organize"],admin:["AD","Admin","Admin · Sehari Organize"],crew:state.crewUser?[state.crewUser.n.slice(0,2).toUpperCase(),state.crewUser.n,state.crewUser.j+" · Sehari Organize"]:["CR","Crew","Crew Lapangan · Sehari Organize"]};
document.getElementById("chipAv").textContent=names[state.role][0];document.getElementById("chipName").textContent=names[state.role][1];document.getElementById("chipRole").textContent=names[state.role][2];
var sel=document.getElementById("eventSel");sel.innerHTML=EVENTS.map(function(e){return '<option value="'+e.id+'"'+(e.id===state.eventId?" selected":"")+">"+e.couple+" — "+e.dateLabel+"</option>"}).join("");
renderDashPages();goPage(state.role==="crew"?"tugas":"ringkasan");
}
document.getElementById("eventSel").addEventListener("change",function(){state.eventId=this.value;renderDashPages();goPage(state.page);toast("Acara aktif: "+ev().couple)});
function doLogout(){closeDrawer();state.role=null;state.crewUser=null;clearSession();location.href=(window.__BASE__||"./")+"index.html"}
document.getElementById("btnLogout").addEventListener("click",doLogout);
document.getElementById("drawerLogout").addEventListener("click",doLogout);
document.getElementById("topLogout").addEventListener("click",doLogout);
document.getElementById("drawerClose").addEventListener("click",closeDrawer);
document.getElementById("dashScrim").addEventListener("click",closeDrawer);
document.addEventListener("keydown",function(ev2){if(ev2.key==="Escape")closeDrawer()});
document.getElementById("themeBtn").addEventListener("click",function(){var r=document.documentElement;r.dataset.theme=r.dataset.theme==="dark"?"":"dark";toast(r.dataset.theme==="dark"?"Mode spruce gelap aktif":"Mode krem aktif")});
function goPage(p){state.page=p;var t=TITLES[p]||TITLES.ringkasan;document.getElementById("pageTitle").innerHTML=t[0];document.getElementById("pageSub").textContent=t[1];
document.querySelectorAll("#sideMenus .snav button").forEach(function(b){b.classList.toggle("active",b.dataset.pg===p)});
document.querySelectorAll("#dashTabbar button[data-pg]").forEach(function(b){b.classList.toggle("active",b.dataset.pg===p)});
var inDrawer=false;document.querySelectorAll("#drawerMenus button").forEach(function(b){var on=b.dataset.pg===p;b.classList.toggle("active",on);if(on)inDrawer=true});
var mb=document.getElementById("tabMoreBtn");if(mb)mb.classList.toggle("active",inDrawer);
document.querySelectorAll(".dpage").forEach(function(d){d.classList.toggle("active",d.id==="dp-"+p)});
var evWrap=document.querySelector(".evsel");if(evWrap)evWrap.style.display=(state.role==="admin"&&(p==="acara"||p==="rundown"||p==="harih"))?"flex":"none";
if(p==="acara"&&state.role==="admin"){document.getElementById("pageTitle").innerHTML="Kelola <em>acara</em>";document.getElementById("pageSub").textContent="Pilih acara aktif untuk melihat card client-nya — edit, hapus, dan kelola detailnya dari sini."}
window.scrollTo(0,0);if(p==="laporan")setTimeout(initFinCharts,60)}
function waLead(l){var txt="Halo "+l.n+", terima kasih sudah konsultasi di Sehari Organize. Kami ingin konfirmasi, apakah data berikut sudah benar?\n\n• Nama: "+l.n+"\n• Tanggal acara: "+l.tgl+"\n• Venue: "+l.venue+"\n• Jumlah tamu: "+l.tamu+"\n• Layanan: "+l.layanan+"\n\nMohon balas pesan ini untuk konfirmasi, setelah itu kami lanjutkan ke penawaran & cek ketersediaan tanggal. Terima kasih.";return "https://wa.me/"+l.wa+"?text="+encodeURIComponent(txt)}
var editIdx={lead:-1,pesan:-1,crew:-1,galeri:-1,layanan:-1,acara:-1,check:-1,crewtab:-1,pay:-1,rd:-1};
var galImgData="";
function progOf(e){return Math.round(e.checklist.filter(function(c){return c.done}).length/Math.max(1,e.checklist.length)*100)}
function finSummary(){
var tx=finTx(),paid=tx.filter(function(t){return t.status==="Lunas"}),unpaid=tx.filter(function(t){return t.status!=="Lunas"});
var fPaid=paid.filter(function(t){return finFilter(t.tgl)}),fExp=FIN_EXP.filter(function(x){return finFilter(x.tgl)});
var sum=function(a){return a.reduce(function(s,x){return s+x.a},0)};
var latest=paid.length?paid[paid.length-1].tgl.slice(0,7):"2026-12";
return {tx:tx,paid:paid,unpaid:unpaid,totalPaid:sum(fPaid),dp:sum(fPaid.filter(function(t){return t.jenis==="DP"})),pelunasan:sum(fPaid.filter(function(t){return t.jenis==="Pelunasan"})),termin:sum(fPaid.filter(function(t){return t.jenis==="Termin"})),piutang:sum(unpaid),exp:sum(fExp),latest:latest,bulanIni:sum(paid.filter(function(t){return t.tgl.slice(0,7)===latest}))};
}
function sumCard(page,name,big,note){return '<button class="sum-card" data-goto="'+page+'"><span class="sc-top"><span class="sc-name">'+name+'</span><span class="sc-arrow">Buka →</span></span><span class="sc-big" style="display:block">'+big+'</span><span class="sc-note" style="display:block">'+note+'</span></button>'}
function leadFormHTML(prefix){return '<div class="form-panel panel" id="'+prefix+'FormPanel"><h3 id="'+prefix+'FormTitle">Tambah Lead</h3><div class="form-grid">'
+'<div><label class="fl">Nama calon client</label><input type="text" id="'+prefix+'Nama" placeholder="Cth: Rina & Fajar"></div>'
+'<div><label class="fl">Nomor WhatsApp (62…)</label><input type="tel" id="'+prefix+'Wa" placeholder="62812…"></div>'
+'<div><label class="fl">Tanggal acara</label><input type="date" id="'+prefix+'Tgl"></div>'
+'<div><label class="fl">Venue</label><input type="text" id="'+prefix+'Venue" placeholder="Cth: Novotel Pontianak"></div>'
+'<div><label class="fl">Jumlah tamu</label><input type="number" id="'+prefix+'Tamu" placeholder="300"></div>'
+'<div><label class="fl">Layanan</label><select id="'+prefix+'Layanan"><option>All In Package</option><option>Planner</option><option>On The Day</option><option>Bride Assistant</option><option>Runner</option><option>Belum tahu, minta saran</option></select></div>'
+'<div><label class="fl">Status</label><select id="'+prefix+'Status"><option>Baru</option><option>Dihubungi</option><option>Deal</option><option>Batal</option></select></div></div>'
+'<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px"><button class="btn btn-gold btn-sm" id="'+prefix+'Save">Simpan</button><button class="btn btn-ghost btn-sm" id="'+prefix+'Cancel">Batal</button></div></div>'}
function leadTableHTML(withActions,withDelete){
return '<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Calon Client</th><th>Tanggal & Venue</th><th>Tamu</th><th>Layanan</th><th>Status</th><th>Aksi</th></tr></thead><tbody>'
+LEADS.map(function(l,i){return "<tr><td data-label='Calon Client'><span><b>"+esc(l.n)+"</b><br><span class='small muted'>WA "+esc(l.wa)+"</span></span></td><td data-label='Tanggal & Venue'><span>"+esc(l.tgl)+"<br><span class='small muted'>"+esc(l.venue)+"</span></span></td><td data-label='Tamu'>"+l.tamu+"</td><td data-label='Layanan'>"+esc(l.layanan)+"</td><td data-label='Status'><span class='badge"+(l.status==="Deal"?" badge-green":l.status==="Batal"?" badge-red":"")+"'>"+esc(l.status)+"</span></td><td data-label='Aksi'><span class='act'><a class='btn btn-wa btn-sm' target='_blank' rel='noopener' href='"+waLead(l)+"'>Chat WA</a>"
+(withActions?'<button class="btn btn-ghost btn-sm" data-lead-edit="'+i+'">Edit</button>':"")
+(withDelete?'<button class="btn btn-del btn-sm" data-lead-del="'+i+'">Hapus</button>':"")
+"</span></td></tr>"}).join("")+"</tbody></table></div>"}
/* Editor Form Konsultasi + pratinjau langsung */
function fkFieldPreview(f,i){
var req=f.required?' <span class="req" aria-hidden="true">*</span>':"";
var ctl="";
if(f.type==="select"){ctl='<select data-fk-prev="'+i+'"><option value="">'+esc(f.placeholder||"Pilih…")+"</option>"+(f.options||[]).map(function(o){return "<option>"+esc(o)+"</option>"}).join("")+"</select>"}
else if(f.type==="textarea"){ctl='<textarea data-fk-prev="'+i+'" placeholder="'+esc(f.placeholder||"")+'"></textarea>'}
else{ctl='<input type="'+esc(f.type)+'" data-fk-prev="'+i+'" placeholder="'+esc(f.placeholder||"")+'">'}
return '<label class="fl">'+esc(f.label)+req+"</label>"+ctl}
function formPreviewHTML(){
var f=FORM_KONSULTASI;
return '<h3>'+esc(f.title)+'</h3><p class="fk-desc">'+esc(f.desc)+"</p>"
+f.fields.map(fkFieldPreview).join("")
+'<button type="button" class="btn" id="fkPreviewSubmit">'+esc(f.button)+"</button>"
+'<div class="fk-success" id="fkPreviewSuccess">'+esc(f.success)+"</div>"}
function fkTypeLabel(t){return {text:"Teks",tel:"Nomor WA / telepon",date:"Tanggal",number:"Angka",select:"Pilihan (dropdown)",textarea:"Teks panjang"}[t]||t}
function formEditorHTML(){
var f=FORM_KONSULTASI;
var fields=f.fields.map(function(x,i){
var h='<div class="fk-field"><div class="fk-field-head"><b>'+(i+1)+". "+esc(x.label)+'</b>'
+(x.core?'<span class="badge badge-green">Kolom utama</span>':'<button class="btn btn-del btn-sm" data-fk-del="'+i+'">Hapus Kolom</button>')+"</div>"
+'<div class="fk-grid">'
+'<div><label class="fl">Label kolom</label><input type="text" data-fk-label="'+i+'" aria-label="Label kolom '+esc(x.label)+'" value="'+esc(x.label)+'"></div>'
+'<div><label class="fl">Placeholder</label><input type="text" data-fk-ph="'+i+'" aria-label="Placeholder kolom '+esc(x.label)+'" value="'+esc(x.placeholder||"")+'"'+(x.type==="date"?' disabled placeholder="Tanggal tidak memakai placeholder"':"")+"></div>";
if(x.core){h+='<div><label class="fl">Jenis kolom</label><input type="text" value="'+esc(fkTypeLabel(x.type))+'" disabled></div>'}
else{h+='<div><label class="fl">Jenis kolom</label><select data-fk-type="'+i+'"><option value="text"'+(x.type==="text"?" selected":"")+'>Teks</option><option value="select"'+(x.type==="select"?" selected":"")+'>Pilihan (dropdown)</option></select></div>'}
h+='<div><label class="fl">Wajib diisi?</label><select data-fk-req="'+i+'" aria-label="Wajib diisi kolom '+esc(x.label)+'"><option value="1"'+(x.required?" selected":"")+'>Wajib</option><option value="0"'+(x.required?"":" selected")+'>Opsional</option></select></div>';
if(x.type==="select"){h+='<div class="full"><label class="fl">Pilihan dropdown (satu pilihan per baris)</label><textarea data-fk-opts="'+i+'">'+esc((x.options||[]).join("\n"))+"</textarea></div>"}
h+="</div></div>";return h}).join("");
return '<div class="fk-layout"><div>'
+'<div class="panel"><h3>Pengaturan Form</h3>'
+'<label class="fl">Judul form</label><input type="text" id="fkTitle" aria-label="Judul form" value="'+esc(f.title)+'">'
+'<label class="fl">Deskripsi pembuka</label><textarea id="fkDesc" aria-label="Deskripsi pembuka">'+esc(f.desc)+"</textarea>"
+'<div class="fk-grid"><div><label class="fl">Teks tombol kirim</label><input type="text" id="fkButton" aria-label="Teks tombol kirim" value="'+esc(f.button)+'"></div></div>'
+'<label class="fl">Pesan sukses setelah kirim</label><textarea id="fkSuccess" aria-label="Pesan sukses setelah kirim">'+esc(f.success)+"</textarea>"
+'<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:16px"><button class="btn btn-gold btn-sm" id="fkSave">Simpan Form Konsultasi</button><button class="btn btn-ghost btn-sm" id="fkReset">Kembalikan ke Awal</button></div>'
+'<p class="fk-note">Perubahan langsung terlihat di pratinjau. Di prototype ini hasil edit tersimpan selama sesi berjalan dan belum tersinkron ke landing page sampai satu database terhubung.</p></div>'
+'<div class="panel" style="margin-top:16px"><h3>Kolom Form</h3><p class="small muted" style="margin-top:4px">Ubah label, placeholder, pilihan dropdown, dan wajib/opsional tiap kolom. Kolom utama tidak bisa dihapus supaya data konsultasi tetap lengkap.</p>'
+fields
+'<div class="fk-field" style="background:var(--card)"><div class="fk-field-head"><b>Tambah Kolom Baru</b><span class="badge">Teks / Pilihan</span></div><div class="fk-grid">'
+'<div><label class="fl">Label kolom baru</label><input type="text" id="fkNewLabel" placeholder="Cth: Sumber tahu Sehari Organize"></div>'
+'<div><label class="fl">Placeholder</label><input type="text" id="fkNewPh" placeholder="Cth: Instagram / teman / Google"></div>'
+'<div><label class="fl">Jenis kolom</label><select id="fkNewType"><option value="text">Teks</option><option value="select">Pilihan (dropdown)</option></select></div>'
+'<div><label class="fl">Wajib diisi?</label><select id="fkNewReq"><option value="0">Opsional</option><option value="1">Wajib</option></select></div>'
+'<div class="full"><label class="fl">Pilihan dropdown (satu per baris, khusus jenis Pilihan)</label><textarea id="fkNewOpts" placeholder="Instagram&#10;Teman / keluarga&#10;Google"></textarea></div>'
+'</div><button class="btn btn-sm" id="fkAddField" style="margin-top:12px">+ Tambah Kolom</button></div>'
+"</div></div>"
+'<div class="fk-preview-wrap"><div class="panel" style="padding:14px"><h3 style="margin-bottom:10px">Pratinjau Form</h3><div class="fk-preview" id="fkPreview">'+formPreviewHTML()+"</div>"
+'<p class="fk-note">Pratinjau ini meniru tampilan form konsultasi di landing page. Coba isi lalu tekan tombol kirimnya untuk melihat pesan sukses.</p></div></div>'
+"</div>"}
function bindFormEditor(){
var prev=document.getElementById("fkPreview");if(!prev)return;
function updPreview(){prev.innerHTML=formPreviewHTML();bindPreview()}
function bindPreview(){var b=document.getElementById("fkPreviewSubmit");if(!b)return;b.addEventListener("click",function(){
var missing=FORM_KONSULTASI.fields.filter(function(x,i){if(!x.required)return false;var el=prev.querySelector('[data-fk-prev="'+i+'"]');return !el||!String(el.value).trim()});
if(missing.length){toast("Pratinjau: kolom wajib belum diisi — "+missing.map(function(x){return x.label}).join(", "));return}
var ok=document.getElementById("fkPreviewSuccess");if(ok)ok.classList.add("show");toast("Pratinjau: form terkirim, pesan sukses tampil")})}
bindPreview();
[["fkTitle","title"],["fkDesc","desc"],["fkButton","button"],["fkSuccess","success"]].forEach(function(pair){
var el=document.getElementById(pair[0]);if(el)el.addEventListener("input",function(){FORM_KONSULTASI[pair[1]]=el.value;updPreview()})});
document.querySelectorAll("[data-fk-label]").forEach(function(el){el.addEventListener("input",function(){FORM_KONSULTASI.fields[+el.dataset.fkLabel].label=el.value;updPreview()})});
document.querySelectorAll("[data-fk-ph]").forEach(function(el){el.addEventListener("input",function(){FORM_KONSULTASI.fields[+el.dataset.fkPh].placeholder=el.value;updPreview()})});
document.querySelectorAll("[data-fk-opts]").forEach(function(el){el.addEventListener("input",function(){FORM_KONSULTASI.fields[+el.dataset.fkOpts].options=el.value.split("\n").map(function(x){return x.trim()}).filter(Boolean);updPreview()})});
document.querySelectorAll("[data-fk-req]").forEach(function(el){el.addEventListener("change",function(){FORM_KONSULTASI.fields[+el.dataset.fkReq].required=el.value==="1";updPreview();toast("Kolom "+FORM_KONSULTASI.fields[+el.dataset.fkReq].label+" sekarang "+(el.value==="1"?"wajib":"opsional"))})});
document.querySelectorAll("[data-fk-type]").forEach(function(el){el.addEventListener("change",function(){var x=FORM_KONSULTASI.fields[+el.dataset.fkType];x.type=el.value;if(x.type==="select"&&!(x.options&&x.options.length))x.options=["Pilihan 1","Pilihan 2"];refresh("form");toast("Jenis kolom "+x.label+" diubah")})});
document.querySelectorAll("[data-fk-del]").forEach(function(b){b.addEventListener("click",function(){confirmDel(b,function(){var x=FORM_KONSULTASI.fields.splice(+b.dataset.fkDel,1)[0];refresh("form");toast("Kolom "+x.label+" dihapus dari form")})})});
var add=document.getElementById("fkAddField");if(add)add.addEventListener("click",function(){
var label=document.getElementById("fkNewLabel").value.trim();if(!label){toast("Label kolom baru wajib diisi");return}
var type=document.getElementById("fkNewType").value;
var opts=document.getElementById("fkNewOpts").value.split("\n").map(function(x){return x.trim()}).filter(Boolean);
if(type==="select"&&!opts.length){toast("Kolom pilihan butuh minimal satu pilihan dropdown");return}
FORM_KONSULTASI.fields.push({id:"kolom-"+Date.now(),label:label,placeholder:document.getElementById("fkNewPh").value.trim(),type:type,required:document.getElementById("fkNewReq").value==="1",core:false,options:type==="select"?opts:undefined});
refresh("form");toast("Kolom "+label+" ditambahkan ke form")});
var save=document.getElementById("fkSave");if(save)save.addEventListener("click",function(){toast("Form konsultasi tersimpan di prototype ini — belum tersinkron ke landing page")});
var reset=document.getElementById("fkReset");if(reset)reset.addEventListener("click",function(){if(reset.dataset.confirm==="1"){FORM_KONSULTASI=JSON.parse(JSON.stringify(FORM_KONSULTASI_DEFAULT));refresh("form");toast("Form konsultasi dikembalikan ke awal")}else{reset.dataset.confirm="1";reset.textContent="Yakin kembalikan ke awal?";setTimeout(function(){reset.dataset.confirm="";reset.textContent="Kembalikan ke Awal"},3000)}});
}
function renderDashPages(){
var e=ev();var hadir=guestsOf(e.id).filter(function(g){return g.attended}).length;
var fin=finSummary();var aktif=EVENTS.filter(function(x){return x.status!=="Selesai"});
var leadBaru=LEADS.filter(function(l){return l.status==="Baru"}).length;
var apprWait=APPROVALS.filter(function(a){return a.status==="Menunggu"}).length;
var crewAktif=CREW_DB.filter(function(c){return c.aktif}).length;
var html="";
/* Ringkasan keseluruhan menu */
var cards="";
if(state.role==="owner"){
cards=sumCard("acara","Acara",aktif.length+" acara aktif","Progres rata-rata "+Math.round(aktif.reduce(function(s,x){return s+progOf(x)},0)/Math.max(1,aktif.length))+"% · "+EVENTS.filter(function(x){return x.status==="Selesai"}).length+" acara selesai")
+sumCard("lead","Lead Konsultasi",LEADS.length+" lead",leadBaru+" lead baru belum dihubungi")
+sumCard("persetujuan","Persetujuan",apprWait+" menunggu","Diskon & pengeluaran menunggu keputusan owner")
+sumCard("laporan","Laporan Keuangan",rp(fin.totalPaid),"Pendapatan diterima · piutang "+rp(fin.piutang))
+sumCard("crew","Crew",crewAktif+" crew aktif",CREW_DB.length+" crew terdaftar beserta PIN akses");
}else if(state.role==="admin"){
cards=sumCard("lead","Lead Konsultasi",LEADS.length+" lead",leadBaru+" lead baru belum dihubungi")
+sumCard("acara","Acara",aktif.length+" acara aktif","Acara terdekat: "+(aktif[0]?aktif[0].couple+" · "+aktif[0].dateLabel:"-"))
+sumCard("rundown","Rundown",e.rundown.length+" item","Rundown "+e.couple+" · "+e.dateLabel)
+sumCard("harih","Mode Hari H",e.couple,e.venue+" · tamu check-in "+hadir+"/"+guestsOf(e.id).length)
+sumCard("galeri","Galeri Landing",GALERI_LP.length+" foto","Portofolio yang tampil di landing page")
+sumCard("layanan","Layanan Landing",LAYANAN_LP.length+" layanan","Paket yang tampil di landing page")
+sumCard("pesan","Pesan Konsultasi",LEADS.length+" kiriman",leadBaru+" kiriman baru dari landing page")
+sumCard("form","Form Konsultasi",FORM_KONSULTASI.fields.length+" kolom","Atur formulir konsultasi landing page: "+esc(FORM_KONSULTASI.title));
}
html+='<div class="dpage" id="dp-ringkasan"><div class="kpis">'
+'<div class="kpi"><div class="kl">Pendapatan diterima</div><div class="kv">'+rp(fin.totalPaid)+'</div><div class="kn">DP, termin & pelunasan client</div></div>'
+'<div class="kpi"><div class="kl">Piutang client</div><div class="kv">'+rp(fin.piutang)+'</div><div class="kn">'+fin.unpaid.length+' pembayaran belum lunas</div></div>'
+'<div class="kpi"><div class="kl">Acara aktif</div><div class="kv">'+aktif.length+'</div><div class="kn">Dari '+EVENTS.length+' acara tercatat</div></div>'
+'<div class="kpi"><div class="kl">Lead baru</div><div class="kv">'+leadBaru+'</div><div class="kn">Menunggu dihubungi admin</div></div></div>'
+'<div class="sum-grid">'+cards+'</div></div>';
/* Lead */
html+='<div class="dpage" id="dp-lead">'
+(state.role==="admin"?'<div class="page-tools"><p class="small muted">Lead dari form konsultasi landing page — tambah dan edit langsung dari sini.</p><button class="btn btn-gold btn-sm" id="leadAddBtn">+ Tambah Lead</button></div>'+leadFormHTML("lead"):"")
+leadTableHTML(state.role==="admin",false)
+"<p class='small muted' style='margin-top:10px'>Tombol Chat WA membuka WhatsApp client dengan template konfirmasi berisi nama, tanggal, venue, jumlah tamu, dan layanan yang client ajukan.</p></div>";
/* Acara: owner progres read-only / admin kelola */
if(state.role==="owner"){
html+='<div class="dpage" id="dp-acara"><div class="grid c2">'
+EVENTS.map(function(x){var p=progOf(x);var bayar=Math.round(x.paid/x.price*100);
return '<div class="panel"><div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap"><h3>'+esc(x.couple)+'</h3><span class="badge'+(x.status==="Selesai"?" badge-green":"")+'">'+esc(x.status)+'</span></div>'
+'<p class="small muted" style="margin-top:4px">'+esc(x.dateLabel)+' · '+esc(x.venue)+' · '+esc(x.pkg)+'</p>'
+'<p class="small" style="margin-top:12px">Progres persiapan: <b>'+p+'%</b> ('+x.checklist.filter(function(c){return c.done}).length+' dari '+x.checklist.length+' checklist selesai)</p><div class="prog" style="margin-top:6px"><i style="width:'+p+'%"></i></div>'
+'<p class="small" style="margin-top:12px">Pembayaran: <b>'+bayar+'%</b> · '+rp(x.paid)+' dari '+rp(x.price)+'</p><div class="prog" style="margin-top:6px"><i style="width:'+bayar+'%;background:var(--gold)"></i></div>'
+'<p class="small muted" style="margin-top:12px">Crew bertugas: '+x.crews.map(function(c){return esc(c.n)}).join(", ")+'</p></div>'}).join("")
+'</div><p class="small muted" style="margin-top:12px">Owner hanya memantau progres setiap client dari halaman ini. Pengelolaan acara dilakukan Admin.</p></div>';
}else{
html+='<div class="dpage" id="dp-acara">'
+'<div class="form-panel panel" id="acaraFormPanel"><h3>Edit Acara</h3><div class="form-grid">'
+'<div><label class="fl">Nama pasangan / client</label><input type="text" id="acNama"></div>'
+'<div><label class="fl">Tanggal (label)</label><input type="text" id="acTanggal" placeholder="Cth: Sabtu, 20 Desember 2026"></div>'
+'<div><label class="fl">Venue</label><input type="text" id="acVenue"></div>'
+'<div><label class="fl">Paket</label><select id="acPaket"><option>All In Package</option><option>Planner</option><option>On The Day</option></select></div>'
+'<div><label class="fl">Nilai kontrak (Rp)</label><input type="number" id="acHarga"></div>'
+'<div><label class="fl">Sudah dibayar (Rp)</label><input type="number" id="acPaid"></div>'
+'<div><label class="fl">Status</label><select id="acStatusEdit"><option>Persiapan</option><option>Hari H</option><option>Selesai</option></select></div></div>'
+'<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px"><button class="btn btn-gold btn-sm" id="acaraSave">Simpan Acara</button><button class="btn btn-ghost btn-sm" id="acaraCancel">Batal</button></div></div>'
+'<div class="acara-card" id="acaraCard"><div class="ac-row"><span class="ac-lab">Client</span><b class="ac-val">'+esc(e.couple)+'</b></div>'
+'<div class="ac-row"><span class="ac-lab">Tanggal & Venue</span><span class="ac-val">'+esc(e.dateLabel)+'<br><span class="small muted">'+esc(e.venue)+'</span></span></div>'
+'<div class="ac-row"><span class="ac-lab">Paket</span><span class="ac-val">'+esc(e.pkg)+'<br><span class="small muted">'+rp(e.price)+'</span></span></div>'
+'<div class="ac-row"><span class="ac-lab">Progres</span><span class="ac-val"><b>'+progOf(e)+'%</b><span class="prog ac-prog"><i style="width:'+progOf(e)+'%"></i></span></span></div>'
+'<div class="ac-row"><span class="ac-lab">Status</span><span class="ac-val"><span class="badge'+(e.status==="Selesai"?" badge-green":"")+'">'+esc(e.status)+'</span></span></div>'
+'<div class="ac-row ac-aksi"><span class="ac-lab">Aksi</span><span class="act"><button class="btn btn-sm" data-acara-pilih="'+e.id+'">Kelola</button><button class="btn btn-ghost btn-sm" data-acara-edit="'+e.id+'">Edit</button><button class="btn btn-del btn-sm" data-acara-del="'+e.id+'">Hapus</button></span></div></div>'
+'<p class="small muted" style="margin:0 0 16px">Card ini hanya menampilkan client sesuai pilihan Acara aktif di atas. Ganti dropdown untuk melihat client lain.</p>'
+'<div class="panel" id="acaraDetail"><h3>Detail: '+esc(e.couple)+'</h3><p class="small muted">'+esc(e.dateLabel)+' · '+esc(e.venue)+' · '+esc(e.pkg)+' · Status: <b>'+esc(e.status)+'</b></p>'
+'<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px"><select id="acStatus" style="width:auto"><option'+(e.status==="Persiapan"?" selected":"")+'>Persiapan</option><option'+(e.status==="Hari H"?" selected":"")+'>Hari H</option><option'+(e.status==="Selesai"?" selected":"")+'>Selesai</option></select><button class="btn btn-sm" id="acStatusBtn">Simpan Status</button><button class="btn btn-gold btn-sm" id="btnClientAccess">Buat Akses Client</button></div>'
+'<div id="clientAccessBox" style="margin-top:14px">'+clientAccessHTML(e)+'</div>'
+'<div class="tabs" id="acTabs"><button data-t="checklist" class="active">Checklist</button><button data-t="crew">Crew</button><button data-t="bayar">Pembayaran</button></div>'
+'<div class="dtab active" data-dt="checklist"><div id="acChecklist">'+e.checklist.map(function(c,i){return '<div class="rowline"><label class="check-item'+(c.done?" done":"")+'" style="border:0;padding:0;flex:1"><input type="checkbox" data-ci="'+i+'"'+(c.done?" checked":"")+'><span>'+esc(c.t)+'</span></label><span class="act"><button class="btn btn-ghost btn-sm" data-check-edit="'+i+'">Edit</button><button class="btn btn-del btn-sm" data-check-del="'+i+'">Hapus</button></span></div>'}).join("")+'</div><div class="addrow"><input type="text" id="newCheck" placeholder="Item checklist baru…"><button class="btn btn-sm" id="addCheck">Tambah Checklist</button></div></div>'
+'<div class="dtab" data-dt="crew"><div id="acCrews">'+e.crews.map(function(c,i){return '<div class="rowline"><div><b>'+esc(c.n)+'</b><br><span class="small muted">'+esc(c.r)+'</span></div><span class="act"><button class="btn btn-ghost btn-sm" data-crewtab-edit="'+i+'">Edit</button><button class="btn btn-del btn-sm" data-crewtab-del="'+i+'">Hapus</button></span></div>'}).join("")+'</div><div class="addrow"><input type="text" id="newCrewName" placeholder="Nama crew"><input type="text" id="newCrewRole" placeholder="Peran, cth: Bride Assistant"><button class="btn btn-sm" id="addCrew">Tambah Crew</button></div></div>'
+'<div class="dtab" data-dt="bayar"><div id="acPays">'+e.payments.map(function(p,i){return '<div class="rowline"><div><b>'+esc(p.l)+'</b><br><span class="small muted">'+esc(p.s)+'</span></div><b>'+rp(p.a)+'</b><span class="act"><button class="btn btn-ghost btn-sm" data-pay-edit="'+i+'">Edit</button><button class="btn btn-del btn-sm" data-pay-del="'+i+'">Hapus</button></span></div>'}).join("")+'</div><div class="addrow"><input type="text" id="newPayLabel" placeholder="Keterangan pembayaran"><input type="number" id="newPayAmt" placeholder="Nominal"><button class="btn btn-sm" id="addPay">Tambah Pembayaran</button></div></div>'
+"</div></div>";
}
/* Rundown admin */
html+='<div class="dpage" id="dp-rundown"><div class="panel"><h3>Rundown '+esc(e.couple)+'</h3><p class="small muted">'+esc(e.dateLabel)+' · '+esc(e.venue)+'</p><div id="rdList">'
+e.rundown.map(function(r,i){return '<div class="rd-item"><span class="t">'+esc(r.t)+'</span><span style="flex:1">'+esc(r.a)+'<br><span class="small muted">PIC: '+esc(r.p)+'</span></span><span class="act"><button class="btn btn-ghost btn-sm" data-rd-edit="'+i+'">Edit</button><button class="btn btn-del btn-sm" data-rd-del="'+i+'">Hapus</button></span></div>'}).join("")
+'</div><div class="addrow"><input type="text" id="rdTime" placeholder="Jam, cth: 10.00" style="flex:0 1 110px"><input type="text" id="rdAct" placeholder="Kegiatan"><input type="text" id="rdPic" placeholder="PIC"><button class="btn btn-sm" id="addRd">Tambah Rundown</button></div><p class="small muted" style="margin-top:8px">Rundown ini tampil read-only di planner client dan di dashboard crew.</p></div></div>';
/* Rundown crew read-only */
html+='<div class="dpage" id="dp-rundownc"><div class="panel"><h3>Rundown '+esc(e.couple)+'</h3><p class="small muted">'+esc(e.dateLabel)+" · "+esc(e.venue)+"</p>"+e.rundown.map(function(r){return '<div class="rd-item"><span class="t">'+esc(r.t)+"</span><span>"+esc(r.a)+'<br><span class="small muted">PIC: '+esc(r.p)+"</span></span></div>"}).join("")+"</div></div>";
/* Hari H */
html+='<div class="dpage" id="dp-harih"><div class="kpis"><div class="kpi"><div class="kl">Acara hari ini</div><div class="kv">'+esc(e.couple)+'</div><div class="kn">'+esc(e.venue)+'</div></div><div class="kpi"><div class="kl">Tamu hadir (scan)</div><div class="kv">'+hadir+'</div><div class="kn">Dari '+guestsOf(e.id).length+' tamu terdaftar acara ini</div></div><div class="kpi"><div class="kl">Crew bertugas</div><div class="kv">'+e.crews.length+'</div><div class="kn">'+e.crews.map(function(c){return esc(c.n)}).join(", ")+'</div></div><div class="kpi"><div class="kl">Status</div><div class="kv" style="font-size:1.2rem">'+esc(e.status)+'</div><div class="kn">Perbarui di halaman Acara</div></div></div><div class="panel"><h3>Rundown berjalan</h3>'+e.rundown.map(function(r){return '<div class="rd-item"><span class="t">'+esc(r.t)+"</span><span>"+esc(r.a)+"</span></div>"}).join("")+"</div></div>";
/* Persetujuan */
html+='<div class="dpage" id="dp-persetujuan"><div class="panel"><h3>Menunggu persetujuan owner</h3><div id="approvalList">'
+APPROVALS.map(function(a,i){return '<div class="rowline"><div><b>'+esc(a.t)+'</b><br><span class="small muted">'+esc(a.d)+'</span></div>'
+(a.status==="Menunggu"?'<span class="act"><button class="btn btn-sm appr-ok" data-ai="'+i+'">Setujui</button><button class="btn btn-ghost btn-sm appr-no" data-ai="'+i+'">Tolak</button></span>':'<span class="badge '+(a.status==="Disetujui"?"badge-green":"badge-red")+'">'+a.status+' owner</span>')
+'</div>'}).join("")+"</div></div></div>";
/* Laporan keuangan */
var perOpts=[["semua","Semua periode"],["2026","Tahun 2026"],["2027","Tahun 2027"],["2026-08","Agustus 2026"],["2026-09","September 2026"],["2026-10","Oktober 2026"],["2026-11","November 2026"],["2026-12","Desember 2026"],["2027-01","Januari 2027"]];
var laba=fin.totalPaid-fin.exp;var margin=fin.totalPaid?Math.round(laba/fin.totalPaid*100):0;
var perPaket={},perMetode={},perCat={};
fin.paid.filter(function(t){return finFilter(t.tgl)}).forEach(function(t){perPaket[t.pkg]=(perPaket[t.pkg]||0)+t.a;perMetode[t.metode]=(perMetode[t.metode]||0)+t.a});
FIN_EXP.filter(function(x){return finFilter(x.tgl)}).forEach(function(x){perCat[x.cat]=(perCat[x.cat]||0)+x.a});
function finRows(obj){var ks=Object.keys(obj);if(!ks.length)return '<p class="small muted">Belum ada data pada periode ini.</p>';return ks.map(function(k){return '<div class="rowline"><span>'+esc(k)+'</span><b>'+rp(obj[k])+'</b></div>'}).join("")}
html+='<div class="dpage" id="dp-laporan">'
+'<div class="fin-filter"><label class="small" style="font-weight:700" for="finPeriod">Periode laporan:</label><select id="finPeriod">'
+perOpts.map(function(o){return '<option value="'+o[0]+'"'+(state.finPeriod===o[0]?" selected":"")+'>'+o[1]+'</option>'}).join("")
+'</select><span class="small muted">Angka di bawah mengikuti periode terpilih (piutang selalu keseluruhan).</span></div>'
+'<div class="kpis">'
+'<div class="kpi"><div class="kl">Total pendapatan diterima</div><div class="kv">'+rp(fin.totalPaid)+'</div><div class="kn">Pendapatan '+BULAN[+fin.latest.slice(5,7)-1]+' '+fin.latest.slice(0,4)+': '+rp(fin.bulanIni)+'</div></div>'
+'<div class="kpi"><div class="kl">DP masuk</div><div class="kv">'+rp(fin.dp)+'</div><div class="kn">Termin: '+rp(fin.termin)+'</div></div>'
+'<div class="kpi"><div class="kl">Pelunasan diterima</div><div class="kv">'+rp(fin.pelunasan)+'</div><div class="kn">Piutang tersisa: '+rp(fin.piutang)+'</div></div>'
+'<div class="kpi"><div class="kl">Laba bersih</div><div class="kv">'+rp(laba)+'</div><div class="kn">Pengeluaran '+rp(fin.exp)+' · margin '+margin+'%</div></div></div>'
+'<div class="two"><div class="panel"><h3>Pendapatan vs pengeluaran per bulan</h3><div class="chart-box"><canvas id="finChartBar" aria-label="Grafik batang pendapatan dan pengeluaran per bulan"></canvas></div></div>'
+'<div class="panel"><h3>Komposisi pendapatan & pengeluaran</h3><div class="chart-box"><canvas id="finChartDough" aria-label="Grafik donat komposisi pendapatan dan pengeluaran"></canvas></div></div></div>'
+'<div class="two" style="margin-top:16px"><div class="panel"><h3>Pendapatan per paket / layanan</h3>'+finRows(perPaket)+'<h3 style="margin-top:16px">Pendapatan per metode bayar</h3>'+finRows(perMetode)+'</div>'
+'<div class="panel"><h3>Pengeluaran per kategori</h3>'+finRows(perCat)+'<div class="rowline"><b>Total pengeluaran</b><b>'+rp(fin.exp)+'</b></div></div></div>'
+'<div class="panel" style="margin-top:16px"><h3>Transaksi pembayaran client</h3><div class="tbl-wrap" style="margin-top:12px"><table class="tbl"><thead><tr><th>Tanggal</th><th>Client</th><th>Paket</th><th>Keterangan</th><th>Metode</th><th>Nominal</th><th>Status</th></tr></thead><tbody>'
+fin.tx.filter(function(t){return finFilter(t.tgl)}).map(function(t){return "<tr><td data-label='Tanggal'>"+tglLabel(t.tgl)+"</td><td data-label='Client'><b>"+esc(t.client)+"</b></td><td data-label='Paket'>"+esc(t.pkg)+"</td><td data-label='Keterangan'>"+esc(t.label)+" ("+esc(t.jenis)+")</td><td data-label='Metode'>"+esc(t.metode)+"</td><td data-label='Nominal'><b>"+rp(t.a)+"</b></td><td data-label='Status'><span class='badge"+(t.status==="Lunas"?" badge-green":"")+"'>"+esc(t.status)+"</span></td></tr>"}).join("")
+'</tbody></table></div></div></div>';
/* Crew (owner) */
html+='<div class="dpage" id="dp-crew">'
+'<div class="page-tools"><p class="small muted">Input seluruh crew beserta jabatan dan PIN akses panel Crew. PIN contoh di tabel bisa langsung dicoba di panel masuk.</p><button class="btn btn-gold btn-sm" id="crewAddBtn">+ Tambah Crew</button></div>'
+'<div class="form-panel panel" id="crewFormPanel"><h3 id="crewFormTitle">Tambah Crew</h3><div class="form-grid">'
+'<div><label class="fl">Nama crew</label><input type="text" id="crNama" placeholder="Cth: Sinta"></div>'
+'<div><label class="fl">Jabatan</label><select id="crJabatan"><option>PIC Acara</option><option>Planner</option><option>On The Day</option><option>Koordinator Lapangan</option><option>Bride Assistant</option><option>Runner</option><option>Guest Relation</option><option>MC</option></select></div>'
+'<div><label class="fl">Nomor WhatsApp (62…)</label><input type="tel" id="crWa" placeholder="62812…"></div>'
+'<div><label class="fl">PIN akses (4 digit)</label><input type="text" inputmode="numeric" maxlength="4" id="crPin" placeholder="Cth: 5107"></div>'
+'<div><label class="fl">Status</label><select id="crStatus"><option value="aktif">Aktif</option><option value="nonaktif">Nonaktif</option></select></div></div>'
+'<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px"><button class="btn btn-gold btn-sm" id="crewSave">Simpan Crew</button><button class="btn btn-ghost btn-sm" id="crewCancel">Batal</button></div></div>'
+'<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Nama Crew</th><th>Jabatan</th><th>WhatsApp</th><th>PIN Akses</th><th>Status</th><th>Aksi</th></tr></thead><tbody>'
+CREW_DB.map(function(c,i){return "<tr><td data-label='Nama Crew'><b>"+esc(c.n)+"</b></td><td data-label='Jabatan'>"+esc(c.j)+"</td><td data-label='WhatsApp'>"+esc(c.wa)+"</td><td data-label='PIN Akses'><span class='pin-badge'>"+esc(c.pin)+"</span></td><td data-label='Status'><span class='badge"+(c.aktif?" badge-green":" badge-red")+"'>"+(c.aktif?"Aktif":"Nonaktif")+"</span></td><td data-label='Aksi'><span class='act'><button class='btn btn-ghost btn-sm' data-crew-edit='"+i+"'>Edit</button><button class='btn btn-del btn-sm' data-crew-del='"+i+"'>Hapus</button></span></td></tr>"}).join("")
+'</tbody></table></div></div>';
/* Galeri landing (admin) */
html+='<div class="dpage" id="dp-galeri">'
+'<div class="page-tools"><p class="small muted">Foto portofolio landing page — tambah, edit, dan hapus dari sini.</p><button class="btn btn-gold btn-sm" id="galAddBtn">+ Tambah Foto</button></div>'
+'<div class="form-panel panel" id="galFormPanel"><h3 id="galFormTitle">Tambah Foto Galeri</h3><div class="form-grid">'
+'<div><label class="fl">Judul foto</label><input type="text" id="galJudul" placeholder="Cth: Dewi & Ivano"></div>'
+'<div><label class="fl">Kategori</label><input type="text" id="galKategori" placeholder="Cth: Resepsi"></div>'
+'<div class="full"><label class="fl">Keterangan</label><input type="text" id="galMeta" placeholder="Cth: Resepsi · Pontianak"></div>'
+'<div class="full"><label class="fl">Upload foto</label><input type="file" id="galFile" accept="image/*"><img id="galPreview" alt="Pratinjau foto galeri" style="display:none;width:140px;height:100px;object-fit:cover;border-radius:10px;margin-top:8px"></div></div>'
+'<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px"><button class="btn btn-gold btn-sm" id="galSave">Simpan Foto</button><button class="btn btn-ghost btn-sm" id="galCancel">Batal</button></div></div>'
+'<div class="gal-admin">'
+GALERI_LP.map(function(g,i){return '<div class="ga-card"><img src="'+esc(g.img)+'" alt="Foto galeri '+esc(g.n)+'"><div class="ga-body"><b>'+esc(g.n)+'</b><p class="small muted">'+esc(g.m)+'</p><span class="badge" style="margin-top:6px">'+esc(g.cat)+'</span><div class="act" style="margin-top:10px"><button class="btn btn-ghost btn-sm" data-gal-edit="'+i+'">Edit</button><button class="btn btn-del btn-sm" data-gal-del="'+i+'">Hapus</button></div></div></div>'}).join("")
+'</div></div>';
/* Layanan landing (admin) */
html+='<div class="dpage" id="dp-layanan">'
+'<div class="page-tools"><p class="small muted">Paket layanan landing page — nama, harga, deskripsi, dan fitur.</p><button class="btn btn-gold btn-sm" id="layAddBtn">+ Tambah Layanan</button></div>'
+'<div class="form-panel panel" id="layFormPanel"><h3 id="layFormTitle">Tambah Layanan</h3><div class="form-grid">'
+'<div><label class="fl">Nama layanan / paket</label><input type="text" id="layNama" placeholder="Cth: All In Package"></div>'
+'<div><label class="fl">Kategori</label><input type="text" id="layKategori" placeholder="Cth: Paket lengkap"></div>'
+'<div><label class="fl">Harga</label><input type="text" id="layHarga" placeholder="Cth: Rp57,5 jt untuk 1.000 tamu"></div>'
+'<div class="full"><label class="fl">Deskripsi</label><textarea id="layDesc"></textarea></div>'
+'<div class="full"><label class="fl">Fitur (satu fitur per baris)</label><textarea id="layFitur"></textarea></div></div>'
+'<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px"><button class="btn btn-gold btn-sm" id="laySave">Simpan Layanan</button><button class="btn btn-ghost btn-sm" id="layCancel">Batal</button></div></div>'
+'<div class="grid c3">'
+LAYANAN_LP.map(function(s,i){return '<div class="panel"><img src="'+esc(s.img)+'" alt="Foto layanan '+esc(s.name)+'" style="width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:12px"><h3 style="margin-top:12px">'+esc(s.name)+'</h3><p class="small muted">'+esc(s.category)+'</p><p class="small" style="margin-top:6px">'+esc(s.desc)+'</p><p style="margin-top:8px"><b>'+esc(s.price)+'</b></p><ul class="small" style="margin:8px 0 0;padding-left:18px">'+s.list.map(function(f){return "<li>"+esc(f)+"</li>"}).join("")+'</ul><div class="act" style="margin-top:12px"><button class="btn btn-ghost btn-sm" data-lay-edit="'+i+'">Edit</button><button class="btn btn-del btn-sm" data-lay-del="'+i+'">Hapus</button></div></div>'}).join("")
+'</div></div>';
/* Pesan konsultasi (admin): kiriman konsultasi client */
html+='<div class="dpage" id="dp-pesan">'
+'<div class="page-tools"><p class="small muted">Kiriman konsultasi client dari landing page — kelola status dan tindak lanjuti via WhatsApp.</p><button class="btn btn-gold btn-sm" id="pesanAddBtn">+ Tambah Kiriman</button></div>'
+leadFormHTML("pesan")+leadTableHTML(true,true)+'</div>';
/* Form konsultasi (admin): edit formulir landing page */
html+='<div class="dpage" id="dp-form">'+formEditorHTML()+'</div>';
/* Tugas crew */
var cu=state.crewUser||{n:"Crew",j:"Bride Assistant"};
var taskMap={"Bride Assistant":["Standby mendampingi pengantin wanita mulai persiapan make up","Bawa emergency kit: jarum, benang, plester, peniti, tisu, dan parfum","Pastikan buket, veil, dan sepatu pengantin siap sebelum akad","Dampingi pengantin saat sesi foto keluarga","Siapkan touch up kit selama resepsi"],
"PIC Acara":["Pegang rundown dan koordinasi seluruh vendor di venue","Briefing crew sebelum acara dimulai","Pastikan prosesi akad dan resepsi berjalan sesuai jadwal","Jadi penghubung utama keluarga dan vendor"],
"Koordinator Lapangan":["Cek kesiapan venue, sound, dan lighting sebelum acara","Koordinasi kedatangan vendor dan crew","Tangani kebutuhan mendadak di lapangan"],
"Guest Relation":["Standby di meja penerima tamu dan scan QR kehadiran","Arahkan tamu VIP ke tempat duduk yang disiapkan","Catat tamu yang hadir untuk laporan client"],
"Runner":["Siap untuk kebutuhan mendadak di lapangan","Antar perlengkapan antar area venue","Bantu PIC dan bride assistant sesuai arahan"]};
var myTasks=taskMap[cu.j]||taskMap["Runner"];
html+='<div class="dpage" id="dp-tugas"><div class="panel" style="margin-bottom:16px"><h3>Halo, '+esc(cu.n)+'</h3><p style="margin-top:6px">Kamu bertugas sebagai <b>'+esc(cu.j)+'</b> untuk acara <b>'+esc(e.couple)+'</b> di '+esc(e.venue)+' ('+esc(e.dateLabel)+'). Rundown lengkap ada di menu Rundown.</p></div>'
+'<button class="task-card" id="taskToggle"><div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap"><b style="font-size:1.05rem">Tugas Saya — '+esc(e.couple)+'</b><span class="badge badge-green">'+esc(e.dateLabel)+'</span></div><p class="small muted" style="margin-top:6px">Jam kumpul crew: <b>'+(e.rundown[0]?esc(e.rundown[0].t):"05.30")+' WIB</b> di venue · Ketuk kartu ini untuk melihat daftar tugas.</p><div class="task-list" id="taskList"><ol>'+myTasks.map(function(t){return "<li>"+esc(t)+"</li>"}).join("")+"</ol><p class='small muted' style='margin-top:8px'>Daftar ini hanya untuk dibaca — bukan checklist, karena saat hari H crew fokus mendampingi, bukan bermain HP.</p></div></button></div>";
document.getElementById("dashPages").innerHTML=html;
bindDash();
}
var finCharts=[];
function initFinCharts(){
var bar=document.getElementById("finChartBar"),dough=document.getElementById("finChartDough");if(!bar||!dough)return;
var months=["2026-08","2026-09","2026-10","2026-11","2026-12","2027-01"];
var labels=months.map(function(m){return BULAN[+m.slice(5,7)-1]+" "+m.slice(2,4)});
var paid=finTx().filter(function(t){return t.status==="Lunas"});
var inc=months.map(function(m){return paid.filter(function(t){return t.tgl.slice(0,7)===m}).reduce(function(s,t){return s+t.a},0)/1000000});
var exp=months.map(function(m){return FIN_EXP.filter(function(x){return x.tgl.slice(0,7)===m}).reduce(function(s,x){return s+x.a},0)/1000000});
var fin=finSummary();
if(window.Chart){
finCharts.forEach(function(c){c.destroy()});finCharts=[];
finCharts.push(new Chart(bar,{type:"bar",data:{labels:labels,datasets:[{label:"Pendapatan (Rp jt)",data:inc,backgroundColor:"#1E4636",borderRadius:6},{label:"Pengeluaran (Rp jt)",data:exp,backgroundColor:"#EF3E2A",borderRadius:6}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{position:"bottom"}},scales:{y:{beginAtZero:true}}}}));
finCharts.push(new Chart(dough,{type:"doughnut",data:{labels:["DP masuk","Termin","Pelunasan","Pengeluaran"],datasets:[{data:[fin.dp/1000000,fin.termin/1000000,fin.pelunasan/1000000,fin.exp/1000000],backgroundColor:["#1E4636","#7CA48C","#CFBB8F","#EF3E2A"]}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{position:"bottom"}}}}));
}else{
/* Fallback bila CDN Chart.js terblokir: gambar batang sederhana di canvas */
[bar,dough].forEach(function(cv){var box=cv.parentElement;cv.width=box.clientWidth||320;cv.height=280});
var ctx=bar.getContext("2d"),max=Math.max.apply(null,inc.concat(exp).concat([1]));
ctx.font="11px sans-serif";
labels.forEach(function(l,i){var x=30+i*((bar.width-50)/labels.length),bw=16;
ctx.fillStyle="#1E4636";var h1=inc[i]/max*210;ctx.fillRect(x,240-h1,bw,h1);
ctx.fillStyle="#EF3E2A";var h2=exp[i]/max*210;ctx.fillRect(x+bw+3,240-h2,bw,h2);
ctx.fillStyle="#4F6F60";ctx.fillText(l,x,258)});
ctx.fillStyle="#1E4636";ctx.fillText("■ Pendapatan",30,18);ctx.fillStyle="#EF3E2A";ctx.fillText("■ Pengeluaran",140,18);
var dctx=dough.getContext("2d"),vals=[fin.dp,fin.termin,fin.pelunasan,fin.exp],cols=["#1E4636","#7CA48C","#CFBB8F","#EF3E2A"],names=["DP masuk","Termin","Pelunasan","Pengeluaran"],tot=vals.reduce(function(s,v){return s+v},0)||1,ang=-Math.PI/2;
vals.forEach(function(v,i){var sweep=v/tot*Math.PI*2;dctx.beginPath();dctx.moveTo(110,130);dctx.arc(110,130,95,ang,ang+sweep);dctx.closePath();dctx.fillStyle=cols[i];dctx.fill();ang+=sweep});
dctx.beginPath();dctx.arc(110,130,52,0,Math.PI*2);dctx.fillStyle="#F8F2E1";dctx.fill();
dctx.font="12px sans-serif";names.forEach(function(n,i){dctx.fillStyle=cols[i];dctx.fillText("■ "+n+" — "+rp(vals[i]),225,80+i*26)});
}
}
function clientAccessHTML(e){if(e.clientPin)e.clientLink="planner/"+clientSlug(e)+"/";
if(!e.clientPin)return '<p class="small muted">Akses client belum dibuat. Klik <b>Buat Akses Client</b> — sistem menggenerate link khusus + PIN client 6 digit untuk acara ini.</p>';
return '<div class="panel" style="background:var(--sage2)"><b>Akses Client aktif</b><p class="small" style="margin-top:6px">Link: <button class="linklike" id="openClientLink">'+e.clientLink+'</button><br>PIN client: <b style="letter-spacing:.2em">'+e.clientPin+'</b></p><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px"><button class="btn btn-sm" id="copyAccess">Salin Link & PIN</button><a class="btn btn-wa btn-sm" target="_blank" rel="noopener" href="https://wa.me/'+e.contact+'?text='+encodeURIComponent("Halo "+e.couple+", selamat! Akses Wedding Planner Sehari Organize untuk acara kalian sudah aktif.\n\nLink: "+e.clientLink+"\nPIN: "+e.clientPin+"\n\nDi planner kalian bisa memantau administrasi, seserahan, budget, rundown, dan membuat undangan digital. Simpan PIN ini baik-baik ya.")+'">Kirim via WhatsApp</a><button class="btn btn-ghost btn-sm" id="regenPin">Ganti PIN</button></div></div>';
}
function confirmDel(btn,fn){if(btn.dataset.confirm==="1"){fn()}else{btn.dataset.confirm="1";btn.textContent="Yakin hapus?";btn.classList.add("confirm");setTimeout(function(){btn.dataset.confirm="";btn.textContent="Hapus";btn.classList.remove("confirm")},3000)}}
function refresh(page,tab){renderDashPages();goPage(page);if(tab){var b=document.querySelector('#acTabs [data-t="'+tab+'"]');if(b)b.click()}}
function bindDash(){
var e=ev();
document.querySelectorAll("[data-goto]").forEach(function(b){b.addEventListener("click",function(){goPage(b.dataset.goto)})});
var tabs=document.querySelectorAll("#acTabs button");tabs.forEach(function(b){b.addEventListener("click",function(){tabs.forEach(function(x){x.classList.remove("active")});b.classList.add("active");document.querySelectorAll("[data-dt]").forEach(function(d){d.classList.toggle("active",d.dataset.dt===b.dataset.t)})})});
var st=document.getElementById("acStatusBtn");if(st)st.addEventListener("click",function(){e.status=document.getElementById("acStatus").value;refresh("acara");toast("Status acara "+e.couple+": "+e.status)});
var ca=document.getElementById("btnClientAccess");if(ca)ca.addEventListener("click",function(){e.clientPin=String(Math.floor(100000+Math.random()*900000));e.clientLink="planner/"+clientSlug(e)+"/";document.getElementById("clientAccessBox").innerHTML=clientAccessHTML(e);bindAccess(e);toast("Akses client dibuat. PIN: "+e.clientPin)});
bindAccess(e);
/* Acara admin: pilih/edit/hapus baris */
document.querySelectorAll("[data-acara-pilih]").forEach(function(b){b.addEventListener("click",function(){state.eventId=b.dataset.acaraPilih;var sel=document.getElementById("eventSel");if(sel)sel.value=state.eventId;var det=document.getElementById("acaraDetail");if(det)det.scrollIntoView({behavior:"smooth",block:"start"});toast("Mengelola acara "+ev().couple)})});
document.querySelectorAll("[data-acara-edit]").forEach(function(b){b.addEventListener("click",function(){var x=evById(b.dataset.acaraEdit);editIdx.acara=EVENTS.indexOf(x);
document.getElementById("acNama").value=x.couple;document.getElementById("acTanggal").value=x.dateLabel;document.getElementById("acVenue").value=x.venue;document.getElementById("acPaket").value=x.pkg;document.getElementById("acHarga").value=x.price;document.getElementById("acPaid").value=x.paid;document.getElementById("acStatusEdit").value=x.status;
document.getElementById("acaraFormPanel").classList.add("open");window.scrollTo(0,0)})});
document.querySelectorAll("[data-acara-del]").forEach(function(b){b.addEventListener("click",function(){confirmDel(b,function(){var x=evById(b.dataset.acaraDel);EVENTS.splice(EVENTS.indexOf(x),1);if(state.eventId===x.id&&EVENTS.length)state.eventId=EVENTS[0].id;refresh("acara");toast("Acara "+x.couple+" dihapus")})})});
var acSave=document.getElementById("acaraSave");if(acSave)acSave.addEventListener("click",function(){var x=EVENTS[editIdx.acara];if(!x)return;
x.couple=document.getElementById("acNama").value.trim()||x.couple;x.dateLabel=document.getElementById("acTanggal").value.trim()||x.dateLabel;x.venue=document.getElementById("acVenue").value.trim()||x.venue;x.pkg=document.getElementById("acPaket").value;x.price=+document.getElementById("acHarga").value||x.price;x.paid=+document.getElementById("acPaid").value||0;x.status=document.getElementById("acStatusEdit").value;
refresh("acara");toast("Acara "+x.couple+" tersimpan")});
var acCancel=document.getElementById("acaraCancel");if(acCancel)acCancel.addEventListener("click",function(){document.getElementById("acaraFormPanel").classList.remove("open")});
/* Checklist edit/hapus/tambah */
document.querySelectorAll("[data-ci]").forEach(function(cb){cb.addEventListener("change",function(){e.checklist[+cb.dataset.ci].done=cb.checked;cb.closest(".check-item").classList.toggle("done",cb.checked)})});
document.querySelectorAll("[data-check-edit]").forEach(function(b){b.addEventListener("click",function(){editIdx.check=+b.dataset.checkEdit;document.getElementById("newCheck").value=e.checklist[editIdx.check].t;document.getElementById("addCheck").textContent="Simpan Checklist";document.getElementById("newCheck").focus()})});
document.querySelectorAll("[data-check-del]").forEach(function(b){b.addEventListener("click",function(){confirmDel(b,function(){e.checklist.splice(+b.dataset.checkDel,1);refresh("acara","checklist");toast("Checklist dihapus")})})});
var ac=document.getElementById("addCheck");if(ac)ac.addEventListener("click",function(){var v=document.getElementById("newCheck").value.trim();if(!v)return;
if(editIdx.check>=0){e.checklist[editIdx.check].t=v;editIdx.check=-1;toast("Checklist tersimpan")}else e.checklist.push({t:v,done:false});
refresh("acara","checklist")});
/* Crew tab acara */
document.querySelectorAll("[data-crewtab-edit]").forEach(function(b){b.addEventListener("click",function(){editIdx.crewtab=+b.dataset.crewtabEdit;document.getElementById("newCrewName").value=e.crews[editIdx.crewtab].n;document.getElementById("newCrewRole").value=e.crews[editIdx.crewtab].r;document.getElementById("addCrew").textContent="Simpan Crew"})});
document.querySelectorAll("[data-crewtab-del]").forEach(function(b){b.addEventListener("click",function(){confirmDel(b,function(){e.crews.splice(+b.dataset.crewtabDel,1);refresh("acara","crew");toast("Crew acara dihapus")})})});
var acr=document.getElementById("addCrew");if(acr)acr.addEventListener("click",function(){var n=document.getElementById("newCrewName").value.trim();if(!n)return;var r=document.getElementById("newCrewRole").value.trim()||"Crew";
if(editIdx.crewtab>=0){e.crews[editIdx.crewtab]={n:n,r:r};editIdx.crewtab=-1;toast("Crew acara tersimpan")}else e.crews.push({n:n,r:r});
refresh("acara","crew")});
/* Pembayaran tab */
document.querySelectorAll("[data-pay-edit]").forEach(function(b){b.addEventListener("click",function(){editIdx.pay=+b.dataset.payEdit;document.getElementById("newPayLabel").value=e.payments[editIdx.pay].l;document.getElementById("newPayAmt").value=e.payments[editIdx.pay].a;document.getElementById("addPay").textContent="Simpan Pembayaran"})});
document.querySelectorAll("[data-pay-del]").forEach(function(b){b.addEventListener("click",function(){confirmDel(b,function(){e.payments.splice(+b.dataset.payDel,1);refresh("acara","bayar");toast("Pembayaran dihapus")})})});
var ap=document.getElementById("addPay");if(ap)ap.addEventListener("click",function(){var l=document.getElementById("newPayLabel").value.trim();if(!l)return;var amt=+document.getElementById("newPayAmt").value||0;
if(editIdx.pay>=0){e.payments[editIdx.pay].l=l;e.payments[editIdx.pay].a=amt;editIdx.pay=-1;toast("Pembayaran tersimpan")}else e.payments.push({l:l,a:amt,s:"Belum"});
refresh("acara","bayar")});
/* Rundown edit/hapus/tambah */
document.querySelectorAll("[data-rd-edit]").forEach(function(b){b.addEventListener("click",function(){editIdx.rd=+b.dataset.rdEdit;var r=e.rundown[editIdx.rd];document.getElementById("rdTime").value=r.t;document.getElementById("rdAct").value=r.a;document.getElementById("rdPic").value=r.p;document.getElementById("addRd").textContent="Simpan Rundown";document.getElementById("rdAct").focus()})});
document.querySelectorAll("[data-rd-del]").forEach(function(b){b.addEventListener("click",function(){confirmDel(b,function(){e.rundown.splice(+b.dataset.rdDel,1);refresh("rundown");toast("Item rundown dihapus")})})});
var ard=document.getElementById("addRd");if(ard)ard.addEventListener("click",function(){var t=document.getElementById("rdTime").value.trim(),a=document.getElementById("rdAct").value.trim();if(!t||!a)return;var p=document.getElementById("rdPic").value.trim()||"PIC";
if(editIdx.rd>=0){e.rundown[editIdx.rd]={t:t,a:a,p:p};editIdx.rd=-1;toast("Rundown tersimpan — client & crew melihat perubahan")}else{e.rundown.push({t:t,a:a,p:p});toast("Rundown ditambahkan — client & crew bisa melihatnya")}
e.rundown.sort(function(x,y){return x.t.localeCompare(y.t)});refresh("rundown")});
/* Lead & Pesan konsultasi (data sama) */
function bindLeadForm(prefix,page){
var addBtn=document.getElementById(prefix+"AddBtn"),panel=document.getElementById(prefix+"FormPanel");if(!panel)return;
function openForm(i){editIdx[prefix]=i;document.getElementById(prefix+"FormTitle").textContent=(i>=0?"Edit ":"Tambah ")+(prefix==="lead"?"Lead":"Pesan Konsultasi");
var l=i>=0?LEADS[i]:{n:"",wa:"",tgl:"",venue:"",tamu:"",layanan:"All In Package",status:"Baru"};
document.getElementById(prefix+"Nama").value=l.n;document.getElementById(prefix+"Wa").value=l.wa;document.getElementById(prefix+"Tgl").value=l.tgl;document.getElementById(prefix+"Venue").value=l.venue;document.getElementById(prefix+"Tamu").value=l.tamu;document.getElementById(prefix+"Layanan").value=l.layanan;document.getElementById(prefix+"Status").value=l.status;
panel.classList.add("open");window.scrollTo(0,0)}
if(addBtn)addBtn.addEventListener("click",function(){openForm(-1)});
document.querySelectorAll("#dp-"+page+" [data-lead-edit]").forEach(function(b){b.addEventListener("click",function(){openForm(+b.dataset.leadEdit)})});
document.querySelectorAll("#dp-"+page+" [data-lead-del]").forEach(function(b){b.addEventListener("click",function(){confirmDel(b,function(){LEADS.splice(+b.dataset.leadDel,1);refresh(page);toast("Pesan konsultasi dihapus")})})});
document.getElementById(prefix+"Cancel").addEventListener("click",function(){panel.classList.remove("open")});
document.getElementById(prefix+"Save").addEventListener("click",function(){
var l={n:document.getElementById(prefix+"Nama").value.trim(),wa:document.getElementById(prefix+"Wa").value.trim(),tgl:document.getElementById(prefix+"Tgl").value,venue:document.getElementById(prefix+"Venue").value.trim(),tamu:+document.getElementById(prefix+"Tamu").value||0,layanan:document.getElementById(prefix+"Layanan").value,status:document.getElementById(prefix+"Status").value};
if(!l.n){toast("Nama calon client wajib diisi");return}
if(editIdx[prefix]>=0)LEADS[editIdx[prefix]]=l;else LEADS.unshift(l);
refresh(page);toast((prefix==="lead"?"Lead":"Pesan konsultasi")+" "+l.n+" tersimpan")});
}
bindLeadForm("lead","lead");bindLeadForm("pesan","pesan");bindFormEditor();
/* Persetujuan */
document.querySelectorAll(".appr-ok,.appr-no").forEach(function(b){b.addEventListener("click",function(){APPROVALS[+b.dataset.ai].status=b.classList.contains("appr-ok")?"Disetujui":"Ditolak";refresh("persetujuan");toast("Keputusan owner tersimpan")})});
/* Laporan filter */
var fp=document.getElementById("finPeriod");if(fp)fp.addEventListener("change",function(){state.finPeriod=fp.value;refresh("laporan")});
/* Crew owner CRUD */
var crewPanel=document.getElementById("crewFormPanel");
function openCrew(i){editIdx.crew=i;document.getElementById("crewFormTitle").textContent=i>=0?"Edit Crew":"Tambah Crew";
var c=i>=0?CREW_DB[i]:{n:"",j:"Bride Assistant",wa:"",pin:"",aktif:true};
document.getElementById("crNama").value=c.n;document.getElementById("crJabatan").value=c.j;document.getElementById("crWa").value=c.wa;document.getElementById("crPin").value=c.pin;document.getElementById("crStatus").value=c.aktif?"aktif":"nonaktif";
crewPanel.classList.add("open");window.scrollTo(0,0)}
var crewAdd=document.getElementById("crewAddBtn");if(crewAdd)crewAdd.addEventListener("click",function(){openCrew(-1)});
document.querySelectorAll("[data-crew-edit]").forEach(function(b){b.addEventListener("click",function(){openCrew(+b.dataset.crewEdit)})});
document.querySelectorAll("[data-crew-del]").forEach(function(b){b.addEventListener("click",function(){confirmDel(b,function(){var c=CREW_DB.splice(+b.dataset.crewDel,1)[0];refresh("crew");toast("Crew "+c.n+" dihapus — PIN-nya tidak bisa dipakai lagi")})})});
var crewSave=document.getElementById("crewSave");if(crewSave)crewSave.addEventListener("click",function(){
var c={n:document.getElementById("crNama").value.trim(),j:document.getElementById("crJabatan").value,wa:document.getElementById("crWa").value.trim(),pin:document.getElementById("crPin").value.trim(),aktif:document.getElementById("crStatus").value==="aktif"};
if(!c.n||c.pin.length!==4){toast("Nama wajib diisi dan PIN harus 4 digit");return}
var dup=CREW_DB.some(function(x,i){return x.pin===c.pin&&i!==editIdx.crew});
if(dup){toast("PIN "+c.pin+" sudah dipakai crew lain — pilih PIN berbeda");return}
if(editIdx.crew>=0)CREW_DB[editIdx.crew]=c;else CREW_DB.push(c);
refresh("crew");toast("Crew "+c.n+" tersimpan — PIN "+c.pin+" bisa dipakai masuk panel Crew")});
var crewCancel=document.getElementById("crewCancel");if(crewCancel)crewCancel.addEventListener("click",function(){crewPanel.classList.remove("open")});
/* Galeri landing CRUD */
var galPanel=document.getElementById("galFormPanel");
function openGal(i){editIdx.galeri=i;galImgData="";document.getElementById("galFormTitle").textContent=i>=0?"Edit Foto Galeri":"Tambah Foto Galeri";
var g=i>=0?GALERI_LP[i]:{n:"",cat:"Resepsi",m:"",img:""};
document.getElementById("galJudul").value=g.n;document.getElementById("galKategori").value=g.cat;document.getElementById("galMeta").value=g.m;
var prev=document.getElementById("galPreview");if(g.img){prev.src=g.img;prev.style.display="block"}else prev.style.display="none";
galPanel.classList.add("open");window.scrollTo(0,0)}
var galAdd=document.getElementById("galAddBtn");if(galAdd)galAdd.addEventListener("click",function(){openGal(-1)});
document.querySelectorAll("[data-gal-edit]").forEach(function(b){b.addEventListener("click",function(){openGal(+b.dataset.galEdit)})});
document.querySelectorAll("[data-gal-del]").forEach(function(b){b.addEventListener("click",function(){confirmDel(b,function(){var g=GALERI_LP.splice(+b.dataset.galDel,1)[0];refresh("galeri");toast("Foto "+g.n+" dihapus dari galeri")})})});
var galFile=document.getElementById("galFile");if(galFile)galFile.addEventListener("change",function(){var f=galFile.files[0];if(!f)return;var r=new FileReader();r.onload=function(){galImgData=r.result;var prev=document.getElementById("galPreview");prev.src=galImgData;prev.style.display="block"};r.readAsDataURL(f)});
var galSave=document.getElementById("galSave");if(galSave)galSave.addEventListener("click",function(){
var g={n:document.getElementById("galJudul").value.trim(),cat:document.getElementById("galKategori").value.trim()||"Resepsi",m:document.getElementById("galMeta").value.trim(),img:galImgData||(editIdx.galeri>=0?GALERI_LP[editIdx.galeri].img:(window.__BASE__||"./")+"assets/img/img-421120bd728b.jpg")};
if(!g.n){toast("Judul foto wajib diisi");return}
if(editIdx.galeri>=0)GALERI_LP[editIdx.galeri]=g;else GALERI_LP.unshift(g);
refresh("galeri");toast("Foto galeri "+g.n+" tersimpan")});
var galCancel=document.getElementById("galCancel");if(galCancel)galCancel.addEventListener("click",function(){galPanel.classList.remove("open")});
/* Layanan landing CRUD */
var layPanel=document.getElementById("layFormPanel");
function openLay(i){editIdx.layanan=i;document.getElementById("layFormTitle").textContent=i>=0?"Edit Layanan":"Tambah Layanan";
var s=i>=0?LAYANAN_LP[i]:{name:"",category:"",price:"",desc:"",list:[]};
document.getElementById("layNama").value=s.name;document.getElementById("layKategori").value=s.category;document.getElementById("layHarga").value=s.price;document.getElementById("layDesc").value=s.desc;document.getElementById("layFitur").value=s.list.join("\n");
layPanel.classList.add("open");window.scrollTo(0,0)}
var layAdd=document.getElementById("layAddBtn");if(layAdd)layAdd.addEventListener("click",function(){openLay(-1)});
document.querySelectorAll("[data-lay-edit]").forEach(function(b){b.addEventListener("click",function(){openLay(+b.dataset.layEdit)})});
document.querySelectorAll("[data-lay-del]").forEach(function(b){b.addEventListener("click",function(){confirmDel(b,function(){var s=LAYANAN_LP.splice(+b.dataset.layDel,1)[0];refresh("layanan");toast("Layanan "+s.name+" dihapus")})})});
var laySave=document.getElementById("laySave");if(laySave)laySave.addEventListener("click",function(){
var s={name:document.getElementById("layNama").value.trim(),category:document.getElementById("layKategori").value.trim(),price:document.getElementById("layHarga").value.trim()||"Harga lewat konsultasi",desc:document.getElementById("layDesc").value.trim(),list:document.getElementById("layFitur").value.split("\n").map(function(x){return x.trim()}).filter(Boolean),img:editIdx.layanan>=0?LAYANAN_LP[editIdx.layanan].img:(window.__BASE__||"./")+"assets/img/img-888b68834938.jpg"};
if(!s.name){toast("Nama layanan wajib diisi");return}
if(editIdx.layanan>=0)LAYANAN_LP[editIdx.layanan]=s;else LAYANAN_LP.push(s);
refresh("layanan");toast("Layanan "+s.name+" tersimpan")});
var layCancel=document.getElementById("layCancel");if(layCancel)layCancel.addEventListener("click",function(){layPanel.classList.remove("open")});
var tt=document.getElementById("taskToggle");if(tt)tt.addEventListener("click",function(){document.getElementById("taskList").classList.toggle("open")});
}
function bindAccess(e){
var oc=document.getElementById("openClientLink");if(oc)oc.addEventListener("click",function(){location.href=(window.__BASE__||"./")+"planner/"+clientSlug(e)+"/"});
var cp=document.getElementById("copyAccess");if(cp)cp.addEventListener("click",function(){var txt=absUrl(e.clientLink)+" · PIN: "+e.clientPin;if(navigator.clipboard)navigator.clipboard.writeText(txt);toast("Link & PIN client disalin")});
var rg=document.getElementById("regenPin");if(rg)rg.addEventListener("click",function(){e.clientPin=String(Math.floor(100000+Math.random()*900000));document.getElementById("clientAccessBox").innerHTML=clientAccessHTML(e);bindAccess(e);toast("PIN client diganti: "+e.clientPin)});
}
/* ============ CLIENT LOGIN & PORTAL ============ */
function openClientLogin(id){state.clientEventId=id;var e=evById(id);document.getElementById("clCouple").textContent=e.couple;document.getElementById("clLink").textContent="planner/"+clientSlug(e)+"/";document.getElementById("clientPinErr").classList.remove("show");document.getElementById("clientPinInput").value="";show("view-clientlogin")}
document.getElementById("clBack").addEventListener("click",function(){location.href=(window.__BASE__||"./")+"index.html"});
document.getElementById("clGo").addEventListener("click",function(){
var e=evById(state.clientEventId);var v=document.getElementById("clientPinInput").value.trim();
if(!e.clientPin){toast("Akses client belum dibuat Admin untuk acara ini");return}
if(v!==e.clientPin){document.getElementById("clientPinErr").classList.add("show");return}
state.eventId=e.id;saveSession({role:"client",eventId:e.id});buildClient();show("view-client");toast("Selamat datang di planner "+e.couple)});
document.getElementById("clientLogout").addEventListener("click",function(){clearSession();state.clientEventId=window.__BOOT__&&window.__BOOT__.eventId;openClientLogin(state.clientEventId)});
function expensesTotal(e){return e.expenses.reduce(function(a,x){return a+x.a},0)}
function buildClient(){
var e=evById(state.clientEventId);document.getElementById("cpTitle").textContent="Planner "+e.couple;
var ct=document.getElementById("clientTabbar");
ct.innerHTML=[["beranda","⌂","Beranda"],["budget","▥","Budget"],["undangan","✉","Undangan Digital"]].map(function(x){return '<button data-cp="'+x[0]+'"><span class="tb-ico" aria-hidden="true">'+x[1]+'</span><span class="tb-lbl">'+x[2]+"</span></button>"}).join("")
+'<button class="tb-more" id="clientMoreBtn" aria-label="Menu lainnya" aria-expanded="false"><span class="tb-ico" aria-hidden="true">☰</span><span class="tb-lbl">Menu</span></button>';
ct.style.gridTemplateColumns="repeat(4,minmax(0,1fr))";ct.classList.add("show");
ct.querySelectorAll("button[data-cp]").forEach(function(b){b.addEventListener("click",function(){closeClientDrawer();goCPage(b.dataset.cp)})});
var mb=document.getElementById("clientMoreBtn");if(mb)mb.addEventListener("click",openClientDrawer);
document.querySelectorAll("#clientNav button, #clientDrawerMenus button").forEach(function(b){b.addEventListener("click",function(){closeClientDrawer();goCPage(b.dataset.cp)})});
var cs=document.getElementById("clientScrim");if(cs)cs.addEventListener("click",closeClientDrawer);
var cc=document.getElementById("clientDrawerClose");if(cc)cc.addEventListener("click",closeClientDrawer);
renderClientPages();
}
function openClientDrawer(){var d=document.getElementById("clientDrawer"),sc=document.getElementById("clientScrim"),mb=document.getElementById("clientMoreBtn");if(d){d.classList.add("open");d.setAttribute("aria-hidden","false")}if(sc)sc.classList.add("open");if(mb)mb.setAttribute("aria-expanded","true")}
function closeClientDrawer(){var d=document.getElementById("clientDrawer"),sc=document.getElementById("clientScrim"),mb=document.getElementById("clientMoreBtn");if(d){d.classList.remove("open");d.setAttribute("aria-hidden","true")}if(sc)sc.classList.remove("open");if(mb)mb.setAttribute("aria-expanded","false")}
document.addEventListener("keydown",function(ev2){if(ev2.key==="Escape")closeClientDrawer()});
function goCPage(p){state.cpage=p;document.querySelectorAll("#clientNav button, #clientDrawerMenus button").forEach(function(b){b.classList.toggle("active",b.dataset.cp===p)});document.querySelectorAll("#clientTabbar button[data-cp]").forEach(function(b){b.classList.toggle("active",b.dataset.cp===p)});var inDrawer=["administrasi","seserahan","alur","rundownc","gift"].indexOf(p)>=0;var mb=document.getElementById("clientMoreBtn");if(mb)mb.classList.toggle("active",inDrawer);document.querySelectorAll(".cpage").forEach(function(d){d.classList.toggle("active",d.id==="cp-"+p)});window.scrollTo(0,0)}
function donutHTML(e){var used=expensesTotal(e);var pct=Math.min(100,Math.round(used/e.budgetTotal*100));var cats={};e.expenses.forEach(function(x){cats[x.cat]=(cats[x.cat]||0)+x.a});
var cols=["#1E4636","#EF3E2A","#7CA48C","#BC2716","#2A5A46","#CFBB8F"];var acc=0,segs=[];Object.keys(cats).forEach(function(k,i){var p=cats[k]/Math.max(1,used)*100;segs.push(cols[i%6]+" "+acc+"% "+(acc+p)+"%");acc+=p});
var grad=segs.length?("conic-gradient("+segs.join(",")+")"):"var(--sage3)";
return '<div style="display:flex;gap:20px;align-items:center;flex-wrap:wrap;justify-content:center"><div class="donut" style="background:'+grad+'"><div class="din"><div><b>'+pct+'%</b><span class="small muted">terpakai</span></div></div></div><div class="small" style="min-width:200px;flex:1">'+Object.keys(cats).map(function(k,i){return '<div style="display:flex;justify-content:space-between;gap:10px;padding:4px 0"><span><i style="display:inline-block;width:10px;height:10px;border-radius:3px;background:'+cols[i%6]+';margin-right:6px"></i>'+k+'</span><b>'+rp(cats[k])+"</b></div>"}).join("")+'<div style="border-top:1px solid var(--line);margin-top:6px;padding-top:6px;display:flex;justify-content:space-between"><span>Total budget</span><b>'+rp(e.budgetTotal)+'</b></div><div style="display:flex;justify-content:space-between"><span>Terpakai</span><b>'+rp(used)+'</b></div><div style="display:flex;justify-content:space-between"><span>Sisa</span><b style="color:var(--ok)">'+rp(e.budgetTotal-used)+"</b></div></div></div>"}
function renderClientPages(){
var e=evById(state.clientEventId);var gs=guestsOf(e.id);var rsvp=gs.filter(function(g){return g.rsvp==="Hadir"}).length;var hadir=gs.filter(function(g){return g.attended}).length;
var used=expensesTotal(e);var docDone=e.docs.filter(function(d){return d.done}).length;
var html="";
/* Beranda */
html+='<div class="cpage" id="cp-beranda"><div class="hero-client"><img src="'+e.photo+'" alt="Foto pasangan '+e.couple+'"><div class="hc-in"><span class="badge">MENUJU HARI BAHAGIA</span><h1 class="serif" style="margin-top:8px">Halo, '+e.couple+'!</h1><p>Akad & resepsi: '+e.dateLabel+' · '+e.venue+'</p><div style="display:flex;gap:8px;margin-top:14px;flex-wrap:wrap"><span class="count-chip"><b data-cd="d">–</b><span>HARI</span></span><span class="count-chip"><b data-cd="h">–</b><span>JAM</span></span><span class="count-chip"><b data-cd="m">–</b><span>MENIT</span></span><span class="count-chip"><b data-cd="s">–</b><span>DETIK</span></span></div></div></div>'
+'<div class="grid c3" style="margin-top:16px"><div class="panel"><h3>Budget Pernikahan</h3><div style="margin-top:12px">'+donutHTML(e)+'</div></div>'
+'<div class="panel"><h3>Tamu & RSVP</h3><p style="margin-top:8px">Total tamu di daftar: <b>'+gs.length+'</b><br>RSVP hadir masuk: <b>'+rsvp+'</b><br>Sudah check-in hari H: <b>'+hadir+'</b></p><p class="small muted" style="margin-top:8px">RSVP masuk dari undangan digital yang tamu isi. Kelola daftar tamu di menu Undangan Digital.</p></div>'
+'<div class="panel"><h3>Hadiah dari Tamu</h3><p style="margin-top:8px">Total gift tercatat: <b>'+rp(giftsOf(e.id).reduce(function(s,x){return s+(+x.a||0)},0))+'</b> dari '+giftsOf(e.id).length+' gift · '+wishesOf(e.id).length+' ucapan masuk</p><button class="btn btn-sm" data-goto-cp="gift" style="margin-top:10px">Lihat Gift & Ucapan</button><p class="small muted" style="margin-top:8px">Rekening & e-wallet yang tampil di undangan diatur di editor Undangan Digital.</p><h3 style="margin-top:16px">Persiapan Dokumen</h3><div class="prog" style="margin-top:8px"><i style="width:'+Math.round(docDone/e.docs.length*100)+'%"></i></div><p class="small muted" style="margin-top:6px">'+docDone+' dari '+e.docs.length+' dokumen KUA selesai — detail di menu Administrasi.</p></div></div></div>';
/* Administrasi */
html+='<div class="cpage" id="cp-administrasi"><h2>Peta Persiapan & Administrasi</h2><p class="muted" style="margin:6px 0 16px">Ikuti tahapnya dari RT/RW sampai resepsi. Ubah status tiap tahap dan centang dokumen KUA yang sudah siap — progres bergerak otomatis.</p><div class="two"><div class="panel"><h3>Tahap Persiapan</h3><div id="stageList">'
+e.stages.map(function(s,i){return '<div class="stage"><span class="dot">'+(i+1)+'</span><div><b>'+s.n+'</b><br><span class="small muted">Tahap '+(i+1)+' dari '+e.stages.length+'</span></div><select data-stage="'+i+'"><option'+(s.s==="Belum"?" selected":"")+'>Belum</option><option'+(s.s==="Proses"?" selected":"")+'>Proses</option><option'+(s.s==="Selesai"?" selected":"")+'>Selesai</option></select></div>'}).join("")
+'</div></div><div class="panel"><h3>Checklist Dokumen KUA</h3><div class="prog" style="margin:12px 0 6px"><i id="docProg" style="width:'+Math.round(docDone/e.docs.length*100)+'%"></i></div><p class="small muted" id="docProgTxt">'+docDone+' dari '+e.docs.length+' dokumen siap</p><div id="docList">'
+e.docs.map(function(d,i){return '<label class="check-item'+(d.done?" done":"")+'"><input type="checkbox" data-doc="'+i+'"'+(d.done?" checked":"")+'><span>'+d.n+"</span></label>"}).join("")+"</div><p class='small muted' style='margin-top:10px'>Bawa dokumen asli + fotokopi rangkap 3 saat mendaftar ke KUA, paling lambat 10 hari kerja sebelum akad.</p></div></div></div>";
/* Seserahan */
var cats=["Semua","Alat Ibadah","Make Up","Bodycare","Toiletries","Pakaian","Skincare","Pakaian Dalam","Aksesoris","Set Perhiasan"];
html+='<div class="cpage" id="cp-seserahan"><h2>Seserahan</h2><p class="muted" style="margin:6px 0 4px">Daftar seserahan per kategori, lengkap dengan harga dan link pembelian. Centang yang sudah dibeli.</p><div class="fchips" id="sesChips">'+cats.map(function(c,i){return '<button data-cat="'+c+'"'+(i===0?' class="active"':"")+">"+c+"</button>"}).join("")+'</div><div class="panel"><div id="sesList"></div><div class="addrow"><input type="text" id="sesName" placeholder="Nama item baru"><select id="sesCat" style="flex:0 1 170px">'+cats.slice(1).map(function(c){return "<option>"+c+"</option>"}).join("")+'</select><input type="number" id="sesPrice" placeholder="Harga (Rp)"><input type="text" id="sesLink" placeholder="Link pembelian (opsional)"><button class="btn btn-sm" id="sesAdd">Tambah Item</button></div><p style="margin-top:12px">Total semua item: <b id="sesTotal"></b> · Sudah dibeli: <b id="sesBought"></b></p></div></div>';
/* Budget */
html+='<div class="cpage" id="cp-budget"><h2>Budget Pernikahan</h2><p class="muted" style="margin:6px 0 16px">Semua angka saling terhubung ke Beranda planner.</p><div class="two"><div class="panel"><h3>Ringkasan Budget</h3><div style="margin-top:12px">'+donutHTML(e)+'</div><label class="fl">Total budget (Rp)</label><input type="number" id="budgetTotalInput" value="'+e.budgetTotal+'"><button class="btn btn-sm" id="budgetSave" style="margin-top:10px">Simpan Total Budget</button></div><div class="panel"><h3>Daftar Pengeluaran</h3><div id="expList">'
+e.expenses.map(function(x,i){return '<div class="rowline"><div><b>'+x.n+'</b><br><span class="small muted">'+x.cat+'</span></div><span style="display:flex;gap:8px;align-items:center"><b>'+rp(x.a)+'</b><button class="btn btn-ghost btn-sm exp-del" data-ei="'+i+'">Hapus</button></span></div>'}).join("")
+'</div><div class="addrow"><input type="text" id="expName" placeholder="Nama pengeluaran"><select id="expCat" style="flex:0 1 170px"><option>Venue & Katering</option><option>Dekorasi</option><option>Busana & MUA</option><option>Dokumentasi</option><option>Seserahan</option><option>Administrasi</option><option>Lainnya</option></select><input type="number" id="expAmt" placeholder="Nominal (Rp)"><button class="btn btn-sm" id="expAdd">Tambah</button></div></div></div></div>';
/* Alur */
html+='<div class="cpage" id="cp-alur"><h2>Alur Pernikahan</h2><p class="muted" style="margin:6px 0 16px">Gambaran singkat jalur persiapan untuk kedua mempelai.</p><div class="two"><div class="panel"><h3>Jalur Laki-laki</h3><ol style="margin:10px 0 0;padding-left:20px;line-height:2"><li>Melamar & menentukan tanggal bersama keluarga</li><li>Mengurus surat pengantar RT/RW domisili pria</li><li>Cek kesehatan di Puskesmas</li><li>Mendaftar ke KUA kecamatan wanita (dengan surat rekomendasi bila beda kecamatan)</li><li>Menyiapkan mahar & seserahan</li><li>Akad nikah, lalu resepsi</li></ol></div><div class="panel"><h3>Jalur Perempuan</h3><ol style="margin:10px 0 0;padding-left:20px;line-height:2"><li>Menerima lamaran & musyawarah tanggal keluarga</li><li>Mengurus surat pengantar RT/RW domisili wanita</li><li>Cek kesehatan & imunisasi TT di Puskesmas</li><li>Wali nikah menyiapkan dokumen & hadir saat pendaftaran KUA</li><li>Fitting busana & persiapan seserahan diterima</li><li>Akad nikah, lalu resepsi</li></ol></div></div></div>';
/* Rundown client */
html+='<div class="cpage" id="cp-rundownc"><h2>Rundown Acara</h2><p class="muted" style="margin:6px 0 16px">Rundown resmi dari Admin Sehari Organize — hanya untuk dibaca.</p><div class="panel">'+e.rundown.map(function(r){return '<div class="rd-item"><span class="t">'+r.t+"</span><span>"+r.a+'<br><span class="small muted">PIC: '+r.p+"</span></span></div>"}).join("")+"</div></div>";
/* Gift & Ucapan */
var giftList=giftsOf(e.id),wishList=wishesOf(e.id);
var giftTotal=giftList.reduce(function(s,x){return s+(+x.a||0)},0);
var rsvpHadir=wishList.filter(function(w){return w.r==="Hadir"}).length;
html+='<div class="cpage" id="cp-gift"><h2>Gift & Ucapan</h2><p class="muted" style="margin:6px 0 16px">Gift, ucapan, dan RSVP tamu yang masuk dari undangan digital '+esc(e.couple)+'.</p>'
+'<div class="kpis"><div class="kpi"><div class="kl">Total gift tercatat</div><div class="kv">'+rp(giftTotal)+'</div><div class="kn">Transfer & e-wallet terkonfirmasi</div></div>'
+'<div class="kpi"><div class="kl">Gift masuk</div><div class="kv">'+giftList.length+'</div><div class="kn">'+giftList.filter(function(x){return x.status==="Diterima"}).length+' diterima · '+giftList.filter(function(x){return x.status!=="Diterima"}).length+' menunggu konfirmasi</div></div>'
+'<div class="kpi"><div class="kl">Ucapan masuk</div><div class="kv">'+wishList.length+'</div><div class="kn">Dari form RSVP & ucapan undangan</div></div>'
+'<div class="kpi"><div class="kl">RSVP hadir</div><div class="kv">'+rsvpHadir+'</div><div class="kn">Konfirmasi hadir dari ucapan masuk</div></div></div>'
+'<div class="two"><div class="panel"><h3>Data Gift Tamu</h3><div style="margin-top:6px">'
+(giftList.length?giftList.map(function(x){return '<div class="rowline gift-row"><div class="gift-main"><b>'+esc(x.n)+'</b><br><span class="small muted">'+esc(x.via)+(x.item?" · "+esc(x.item):"")+' · '+esc(x.t||"")+'</span></div><span class="gift-amt"><b>'+(+x.a?rp(x.a):"Kado")+'</b><span class="badge'+(x.status==="Diterima"?" badge-green":"")+'">'+esc(x.status)+'</span></span></div>'}).join(""):'<p class="small muted">Belum ada gift tercatat. Gift yang tamu konfirmasi dari undangan akan muncul di sini.</p>')
+'<div class="rowline"><b>Total gift</b><b>'+rp(giftTotal)+'</b></div></div></div>'
+'<div class="panel"><h3>Ucapan & RSVP Tamu</h3><div style="margin-top:6px">'
+(wishList.length?wishList.map(function(w){return '<div class="wish-item"><div class="wish-head"><b>'+esc(w.n)+'</b><span class="badge'+(w.r==="Hadir"?" badge-green":w.r==="Tidak Hadir"?" badge-red":"")+'">'+esc(w.r)+(w.c?" · "+esc(w.c)+" tamu":"")+'</span></div><p class="small" style="margin-top:4px">'+esc(w.m)+'</p>'+(w.t?'<p class="small muted" style="margin-top:4px">'+esc(w.t)+'</p>':"")+'</div>'}).join(""):'<p class="small muted">Belum ada ucapan masuk dari undangan.</p>')
+'</div></div></div></div>';
/* Undangan editor */
var inv=e.invitation;
if(inv.theme!=="marun"&&inv.theme!=="sage2")inv.theme="marun"; /* tema lama yang sudah dihapus otomatis jatuh ke Tema 1 */
html+='<div class="cpage" id="cp-undangan"><h2>Undangan Digital</h2><p class="muted" style="margin:6px 0 16px">Isi data undanganmu sendiri di form ini. Untuk melihat hasilnya, buka undangan dari tombol Buka Undangan di daftar tamu di bawah.</p>'
+'<div class="panel"><h3>Editor Undangan</h3>'
+'<label class="fl">Nama panggilan mempelai wanita</label><input type="text" data-inv="brideNick" value="'+inv.brideNick+'">'
+'<label class="fl">Nama lengkap mempelai wanita</label><input type="text" data-inv="bride" value="'+inv.bride+'">'
+'<label class="fl">Orang tua mempelai wanita</label><input type="text" data-inv="brideParents" value="'+inv.brideParents+'">'
+'<label class="fl">Nama panggilan mempelai pria</label><input type="text" data-inv="groomNick" value="'+inv.groomNick+'">'
+'<label class="fl">Nama lengkap mempelai pria</label><input type="text" data-inv="groom" value="'+inv.groom+'">'
+'<label class="fl">Orang tua mempelai pria</label><input type="text" data-inv="groomParents" value="'+inv.groomParents+'">'
+'<div class="photo-slot"><b class="ps-title">📷 Foto Cover Bulat — tampil di cover undangan (lingkaran)</b><p>Pilih foto pasangan terbaik. Foto ini yang pertama dilihat tamu di cover, berbentuk bulat berbingkai emas.</p><img class="ps-prev" id="pvCover" src="'+(inv.coverPhoto||inv.photo)+'" alt="Pratinjau foto cover bulat"><input type="file" id="invCoverFile" accept="image/*"></div>'
+'<div class="grid c2"><div class="photo-slot"><b class="ps-title">🤵 Foto Mempelai Pria — bagian Mempelai</b><p>Foto sendiri mempelai pria, tampil di section Mempelai.</p><img class="ps-prev rect" id="pvGroom" src="'+(inv.groomPhoto||inv.photo)+'" alt="Pratinjau foto mempelai pria"><input type="file" id="invGroomFile" accept="image/*"></div><div class="photo-slot"><b class="ps-title">👰 Foto Mempelai Wanita — bagian Mempelai</b><p>Foto sendiri mempelai wanita, tampil di section Mempelai.</p><img class="ps-prev rect" id="pvBride" src="'+(inv.bridePhoto||inv.photo)+'" alt="Pratinjau foto mempelai wanita"><input type="file" id="invBrideFile" accept="image/*"></div></div>'
+'<div class="grid c2"><div class="photo-slot"><b class="ps-title">💛 Foto Love Story 1 — kisah pertama</b><p>Foto pendamping kisah pertama di timeline Love Story.</p><img class="ps-prev rect" id="pvStory0" src="'+((inv.storyPhotos&&inv.storyPhotos[0])||inv.photo)+'" alt="Pratinjau foto love story 1"><input type="file" id="invStoryFile0" accept="image/*"></div><div class="photo-slot"><b class="ps-title">💛 Foto Love Story 2 — kisah kedua</b><p>Foto pendamping kisah kedua di timeline Love Story.</p><img class="ps-prev rect" id="pvStory1" src="'+((inv.storyPhotos&&inv.storyPhotos[1])||inv.photo)+'" alt="Pratinjau foto love story 2"><input type="file" id="invStoryFile1" accept="image/*"></div></div>'
+'<div class="photo-slot"><b class="ps-title">🖼️ Foto Galeri — bagian Galeri undangan</b><p>Pilih banyak file sekaligus. Foto tampil kombinasi ukuran besar-kecil berbingkai di galeri. Klik ✕ untuk menghapus satu foto.</p><input type="file" id="invGalleryFiles" accept="image/*" multiple><div class="gal-thumbs" id="galThumbs"></div></div>'
+'<div class="music-slot"><b class="ps-title" style="display:block;font-size:.9rem">🎵 Lagu Undangan — tinggal pilih, tanpa upload</b><p class="small muted" style="margin:3px 0 4px">Pilih satu lagu di bawah ini. Lagu terpilih tersimpan untuk acara ini dan diputar setelah tamu menekan Buka Undangan.</p>'
+MUSIC_TRACKS.map(function(t){var sel=musicTrack(inv.musicId).id===t.id;return '<label class="music-opt'+(sel?" sel":"")+'"><input type="radio" name="invMusic" value="'+t.id+'"'+(sel?" checked":"")+'><span style="flex:1"><b>'+t.title+'</b><span>Ketuk untuk memilih lagu ini</span></span></label>'}).join("")
+'<p class="small" style="margin-top:8px">Lagu terpilih saat ini: <b id="musicNameTxt">'+musicTrack(inv.musicId).title+'</b></p></div>'
+'<div class="grid c2"><div><label class="fl">Tanggal akad</label><input type="date" data-inv="akadDate" value="'+inv.akadDate+'"></div><div><label class="fl">Jam akad (WIB)</label><input type="text" data-inv="akadTime" value="'+inv.akadTime+'"></div><div><label class="fl">Tanggal resepsi</label><input type="date" data-inv="resepsiDate" value="'+inv.resepsiDate+'"></div><div><label class="fl">Jam resepsi (WIB)</label><input type="text" data-inv="resepsiTime" value="'+inv.resepsiTime+'"></div></div>'
+'<label class="fl">Venue</label><input type="text" data-inv="venue" value="'+inv.venue+'">'
+'<label class="fl">Alamat venue</label><input type="text" data-inv="address" value="'+inv.address+'">'
+'<label class="fl">Tautan lokasi (Google Maps)</label><input type="text" data-inv="maps" value="'+inv.maps+'">'
+'<label class="fl">Tautan Live Streaming (kosongkan bila tidak ada)</label><input type="text" data-inv="liveUrl" value="'+(inv.liveUrl||"")+'" placeholder="https://youtube.com/live/...">'
+'<div class="grid c2"><div><label class="fl">Instagram mempelai pria</label><input type="text" data-inv="groomIG" value="'+(inv.groomIG||"")+'" placeholder="@username"></div><div><label class="fl">Instagram mempelai wanita</label><input type="text" data-inv="brideIG" value="'+(inv.brideIG||"")+'" placeholder="@username"></div></div>'
+'<label class="fl">Love Story — kisah 1 (Tahun | Judul | Cerita)</label><textarea class="story-ta" id="story0" rows="6">'+inv.story[0].y+" | "+inv.story[0].t+" | "+inv.story[0].d+'</textarea>'
+'<label class="fl">Love Story — kisah 2 (Tahun | Judul | Cerita)</label><textarea class="story-ta" id="story1" rows="6">'+(inv.story[1]?inv.story[1].y+" | "+inv.story[1].t+" | "+inv.story[1].d:"")+'</textarea>'
+'<div class="grid c3"><div><label class="fl">Bank</label><input type="text" data-inv="bankName" value="'+inv.bankName+'"></div><div><label class="fl">No. rekening</label><input type="text" data-inv="bankNo" value="'+inv.bankNo+'"></div><div><label class="fl">Atas nama</label><input type="text" data-inv="bankHolder" value="'+inv.bankHolder+'"></div><div><label class="fl">E-wallet</label><input type="text" data-inv="ewalletName" value="'+inv.ewalletName+'"></div><div><label class="fl">No. e-wallet</label><input type="text" data-inv="ewalletNo" value="'+inv.ewalletNo+'"></div></div>'
+'<label class="fl">Alamat kirim hadiah fisik</label><input type="text" data-inv="giftAddress" value="'+inv.giftAddress+'">'
+'<div class="grid c2"><div><label class="fl">Nama penerima hadiah fisik</label><input type="text" data-inv="giftReceiver" value="'+(inv.giftReceiver||inv.bride)+'"></div><div><label class="fl">No. HP penerima hadiah</label><input type="text" data-inv="giftPhone" value="'+(inv.giftPhone||"")+'"></div></div>'
+'<label class="fl">Tema undangan</label><p class="small muted" style="margin:2px 0 4px">Pilih tema tampilan undangan. Mengganti tema tidak menghapus data undangan (nama, foto, galeri, lagu, amplop tetap sama).</p>'
+[{v:"marun",t:"Tema 1 — Lembah Marun",d:"Premium 03 · gerbang istana membuka, lembah mawar marun, bingkai arch emas di cover"},{v:"sage2",t:"Tema 2 — Sage Toile",d:"Toile ivory-sage-emas · merak teal, foto oval kapsul, transisi blur halus tanpa gerbang"}].map(function(o){var sel=inv.theme===o.v;return '<label class="theme-opt'+(sel?" sel":"")+'"><input type="radio" name="invTheme" value="'+o.v+'"'+(sel?" checked":"")+'><span style="flex:1"><b>'+o.t+'</b><span>'+o.d+'</span></span></label>'}).join("")
+'</div>'
/* Tamu + template */
+'<div class="panel" style="margin-top:18px"><h3>Daftar Tamu & Link Undangan Personal</h3><p class="small muted" style="margin-top:4px">Setiap tamu mendapat link personal dengan namanya di cover + QR unik untuk check-in hari H.</p>'
+'<div class="addrow"><input type="text" id="guestName" placeholder="Nama tamu, cth: Bapak Budi Santoso"><select id="guestVip" style="flex:0 1 140px"><option value="">Reguler</option><option value="vip">★ VIP</option></select><button class="btn btn-sm" id="guestAdd">Tambah Tamu</button></div>'
+'<label class="fl">Tempel daftar nama sekaligus (satu nama per baris)</label><textarea id="guestBulk" placeholder="Bapak Andi Wijaya\nIbu Sari Dewi\nKeluarga Besar Hartono"></textarea><button class="btn btn-ghost btn-sm" id="guestBulkAdd" style="margin-top:8px">Tambahkan Semua Nama</button>'
+'<label class="fl">Template chat WhatsApp — penanda: {nama_tamu} {nama_mempelai} {tanggal_acara} {venue} {link_undangan}</label>'
+'<div class="fchips" id="tplChips"><button data-tpl="islami" class="active">Formal Islami</button><button data-tpl="umum">Formal Umum</button><button data-tpl="santai">Santai</button></div>'
+'<textarea id="tplText" style="min-height:170px">'+curTemplate+'</textarea>'
+'<div id="guestList" style="margin-top:16px"></div></div></div>';
document.getElementById("clientPages").innerHTML=html;
bindClient(e);renderSeserahan(e,"Semua");renderGuestList(e);startCountdown(e);goCPage(state.cpage||"beranda");
}
var cdTimer=null;
function startCountdown(e){if(cdTimer)clearInterval(cdTimer);function tick(){var target=new Date(e.invitation.akadDate+"T08:00:00+07:00").getTime();var diff=Math.max(0,target-Date.now());var d=Math.floor(diff/864e5),h=Math.floor(diff%864e5/36e5),m=Math.floor(diff%36e5/6e4),s=Math.floor(diff%6e4/1e3);document.querySelectorAll("[data-cd]").forEach(function(el){el.textContent={d:d,h:h,m:m,s:s}[el.dataset.cd]});var iv=document.querySelectorAll("[data-icd]");iv.forEach(function(el){el.textContent={d:d,h:h,m:m,s:s}[el.dataset.icd]})}tick();cdTimer=setInterval(tick,1000)}
function renderSeserahan(e,cat){var list=document.getElementById("sesList");if(!list)return;var items=e.seserahan.map(function(it,i){return {it:it,i:i}}).filter(function(x){return cat==="Semua"||x.it.cat===cat});
list.innerHTML=items.length?items.map(function(x){var it=x.it;return '<label class="check-item'+(it.bought?" done":"")+'"><input type="checkbox" data-ses="'+x.i+'"'+(it.bought?" checked":"")+'><span style="flex:1"><b>'+it.n+'</b> <span class="badge">'+it.cat+'</span><br><span class="small muted">'+rp(it.p)+(it.link?' · <a href="'+it.link+'" target="_blank" rel="noopener">Link pembelian</a>':"")+"</span></span></label>"}).join(""):'<p class="small muted">Belum ada item di kategori ini.</p>';
var tot=e.seserahan.reduce(function(a,x){return a+x.p},0),bt=e.seserahan.filter(function(x){return x.bought}).reduce(function(a,x){return a+x.p},0);
document.getElementById("sesTotal").textContent=rp(tot);document.getElementById("sesBought").textContent=rp(bt);
list.querySelectorAll("[data-ses]").forEach(function(cb){cb.addEventListener("change",function(){e.seserahan[+cb.dataset.ses].bought=cb.checked;renderSeserahan(e,cat)})})}
function guestSlug(g){var n=String(g.n||"tamu").toLowerCase().replace(/^(bapak|ibu|saudara|saudari|sdr\.?|sdri\.?|keluarga besar|keluarga)\s+/,"").replace(/^(bapak|ibu|saudara|saudari)\s+/,"");return slugify(n)||"tamu"}
function guestLink(e,g){return "undangan/"+clientSlug(e)+"/"+guestSlug(g)}
function fillTemplate(e,g){var link=absUrl(guestLink(e,g));return curTemplate.replaceAll("{nama_tamu}",g.n).replaceAll("{nama_mempelai}",e.couple).replaceAll("{tanggal_acara}",e.dateLabel).replaceAll("{venue}",e.venue).replaceAll("{link_undangan}",link)}
function renderGuestList(e){var box=document.getElementById("guestList");if(!box)return;var gs=guestsOf(e.id);
box.innerHTML=gs.map(function(g,i){return '<div class="panel" style="padding:14px;margin-bottom:10px;background:var(--sage2)"><div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap"><b>'+g.n+'</b><span class="small muted">Kode: '+g.code+(g.vip?" · ★ VIP":" · Reguler")+(g.rsvp?" · RSVP: "+g.rsvp:"")+(g.attended?" · Sudah check-in":"")+'</span></div><div class="guest-card-body"><div class="qrbox" id="gqr-'+i+'"></div><div class="guest-actions"><button class="btn btn-ghost btn-sm" data-copy-link="'+i+'">Salin Link</button><a class="btn btn-wa btn-sm" target="_blank" rel="noopener" href="https://wa.me/?text='+encodeURIComponent(fillTemplate(e,g))+'">Chat WA Tamu</a><button class="btn btn-ghost btn-sm" data-copy-tpl="'+i+'">Salin Teks Undangan</button><button class="btn btn-sm" data-open-guest="'+i+'">Buka Undangan</button></div></div></div>'}).join("")||'<p class="small muted">Belum ada tamu.</p>';
gs.forEach(function(g,i){var el=document.getElementById("gqr-"+i);if(el&&window.QRCode)new QRCode(el,{text:g.code+"|"+e.id,width:84,height:84})});
box.querySelectorAll("[data-open-guest]").forEach(function(b){b.addEventListener("click",function(){location.href=(window.__BASE__||"./")+guestLink(e,gs[+b.dataset.openGuest])})});
box.querySelectorAll("[data-copy-link]").forEach(function(b){b.addEventListener("click",function(){var t=absUrl(guestLink(e,gs[+b.dataset.copyLink]));if(navigator.clipboard)navigator.clipboard.writeText(t);toast("Link undangan "+gs[+b.dataset.copyLink].n+" disalin")})});
box.querySelectorAll("[data-copy-tpl]").forEach(function(b){b.addEventListener("click",function(){var t=fillTemplate(e,gs[+b.dataset.copyTpl]);if(navigator.clipboard)navigator.clipboard.writeText(t);toast("Teks undangan untuk "+gs[+b.dataset.copyTpl].n+" disalin")})})}
function renderGalThumbs(e){var box=document.getElementById("galThumbs");if(!box)return;box.innerHTML=(e.invitation.gallery||[]).map(function(src,i){return '<span class="gt"><img src="'+src+'" alt="Foto galeri '+(i+1)+'"><button type="button" data-gal-del="'+i+'" aria-label="Hapus foto galeri '+(i+1)+'">✕</button></span>'}).join("")||'<span class="small muted">Belum ada foto galeri.</span>';box.querySelectorAll("[data-gal-del]").forEach(function(b){b.addEventListener("click",function(){e.invitation.gallery.splice(+b.dataset.galDel,1);renderGalThumbs(e);toast("Foto galeri dihapus")})})}
function bindClient(e){document.querySelectorAll("[data-goto-cp]").forEach(function(b){b.addEventListener("click",function(){goCPage(b.dataset.gotoCp)})});
document.querySelectorAll("[data-stage]").forEach(function(s){s.addEventListener("change",function(){e.stages[+s.dataset.stage].s=s.value;toast("Status tahap "+e.stages[+s.dataset.stage].n+": "+s.value)})});
document.querySelectorAll("[data-doc]").forEach(function(cb){cb.addEventListener("change",function(){e.docs[+cb.dataset.doc].done=cb.checked;var d=e.docs.filter(function(x){return x.done}).length;document.getElementById("docProg").style.width=Math.round(d/e.docs.length*100)+"%";document.getElementById("docProgTxt").textContent=d+" dari "+e.docs.length+" dokumen siap";cb.closest(".check-item").classList.toggle("done",cb.checked)})});
var sc=document.getElementById("sesChips");if(sc)sc.querySelectorAll("button").forEach(function(b){b.addEventListener("click",function(){sc.querySelectorAll("button").forEach(function(x){x.classList.remove("active")});b.classList.add("active");renderSeserahan(e,b.dataset.cat)})});
var sa=document.getElementById("sesAdd");if(sa)sa.addEventListener("click",function(){var n=document.getElementById("sesName").value.trim();if(!n)return;e.seserahan.push({cat:document.getElementById("sesCat").value,n:esc(n),p:+document.getElementById("sesPrice").value||0,link:esc(document.getElementById("sesLink").value.trim()),bought:false});renderSeserahan(e,"Semua");toast("Item seserahan ditambahkan")});
var ea=document.getElementById("expAdd");if(ea)ea.addEventListener("click",function(){var n=document.getElementById("expName").value.trim();if(!n)return;e.expenses.push({cat:document.getElementById("expCat").value,n:esc(n),a:+document.getElementById("expAmt").value||0});renderClientPages();goCPage("budget");toast("Pengeluaran ditambahkan — ringkasan budget diperbarui")});
document.querySelectorAll(".exp-del").forEach(function(b){b.addEventListener("click",function(){e.expenses.splice(+b.dataset.ei,1);renderClientPages();goCPage("budget")})});
var bs=document.getElementById("budgetSave");if(bs)bs.addEventListener("click",function(){e.budgetTotal=+document.getElementById("budgetTotalInput").value||e.budgetTotal;renderClientPages();goCPage("budget");toast("Total budget diperbarui")});
/* Editor undangan */
document.querySelectorAll("[data-inv]").forEach(function(inp){inp.addEventListener("input",function(){e.invitation[inp.dataset.inv]=esc(inp.value);var pv=document.querySelector('[data-pv="'+inp.dataset.inv+'"]');if(pv)pv.textContent=inp.value})});
function bindPhoto(inputId,prevId,apply){var el=document.getElementById(inputId);if(!el)return;el.addEventListener("change",function(){if(el.files&&el.files[0]){var url=URL.createObjectURL(el.files[0]);apply(url);var pv=document.getElementById(prevId);if(pv)pv.src=url;toast("Foto diperbarui — buka undangan tamu untuk melihat hasilnya")}})}
bindPhoto("invCoverFile","pvCover",function(u){e.invitation.coverPhoto=u;e.invitation.photo=u});
bindPhoto("invGroomFile","pvGroom",function(u){e.invitation.groomPhoto=u});
bindPhoto("invBrideFile","pvBride",function(u){e.invitation.bridePhoto=u});
bindPhoto("invStoryFile0","pvStory0",function(u){if(!e.invitation.storyPhotos)e.invitation.storyPhotos=[];e.invitation.storyPhotos[0]=u});
bindPhoto("invStoryFile1","pvStory1",function(u){if(!e.invitation.storyPhotos)e.invitation.storyPhotos=[];e.invitation.storyPhotos[1]=u});
renderGalThumbs(e);
var gf=document.getElementById("invGalleryFiles");if(gf)gf.addEventListener("change",function(){if(gf.files&&gf.files.length){Array.prototype.forEach.call(gf.files,function(f){e.invitation.gallery.push(URL.createObjectURL(f))});renderGalThumbs(e);toast(gf.files.length+" foto galeri ditambahkan")}});
document.querySelectorAll('input[name="invMusic"]').forEach(function(r){r.addEventListener("change",function(){e.invitation.musicId=r.value;document.querySelectorAll(".music-opt").forEach(function(o){o.classList.toggle("sel",!!o.querySelector('input[name="invMusic"]:checked'))});var mt=document.getElementById("musicNameTxt");if(mt)mt.textContent=musicTrack(r.value).title;toast("Lagu undangan dipilih: "+musicTrack(r.value).title)})});
["story0","story1"].forEach(function(id,idx){var el=document.getElementById(id);if(el)el.addEventListener("input",function(){var parts=el.value.split("|").map(function(x){return x.trim()});e.invitation.story[idx]={y:esc(parts[0]||""),t:esc(parts[1]||""),d:esc(parts[2]||"")}})});
document.querySelectorAll('input[name="invTheme"]').forEach(function(r){r.addEventListener("change",function(){e.invitation.theme=r.value;document.querySelectorAll(".theme-opt").forEach(function(o){o.classList.toggle("sel",!!o.querySelector('input[name="invTheme"]:checked'))});var lbl=r.closest(".theme-opt").querySelector("b").textContent;toast("Tema undangan: "+lbl+" — buka undangan tamu untuk melihatnya")})});
var ga=document.getElementById("guestAdd");if(ga)ga.addEventListener("click",function(){addGuest(e,document.getElementById("guestName").value.trim(),false,document.getElementById("guestVip")&&document.getElementById("guestVip").value==="vip");document.getElementById("guestName").value=""});
var gb=document.getElementById("guestBulkAdd");if(gb)gb.addEventListener("click",function(){document.getElementById("guestBulk").value.split("\n").forEach(function(n){addGuest(e,n.trim(),true)});document.getElementById("guestBulk").value="";renderGuestList(e);toast("Daftar tamu ditambahkan — link & QR tergenerate")});
var tt=document.getElementById("tplText");if(tt)tt.addEventListener("input",function(){curTemplate=tt.value;renderGuestList(e)});
var tc=document.getElementById("tplChips");if(tc)tc.querySelectorAll("button").forEach(function(b){b.addEventListener("click",function(){tc.querySelectorAll("button").forEach(function(x){x.classList.remove("active")});b.classList.add("active");curTemplate=TEMPLATES[b.dataset.tpl];document.getElementById("tplText").value=curTemplate;renderGuestList(e)})});
}
function addGuest(e,name,silent,vip){if(!name)return;var gs=guestsOf(e.id);var prefix=e.id.slice(0,1).toUpperCase()+e.id.split("-").map(function(w){return w[0]}).join("").toUpperCase();var code=prefix+"-"+String(gs.length+1).padStart(3,"0");while(gs.some(function(g){return g.code===code}))code=prefix+"-"+String(++gs.length).padStart(3,"0");gs.push({n:esc(name),code:code,attended:false,rsvp:"",vip:!!vip});if(!silent){renderGuestList(e);toast("Tamu "+name+" ditambahkan — link & QR tergenerate")}}
/* ============ UNDANGAN TAMU — ROMBAKAN RUMAH UNDANGAN (GSAP ScrollTrigger) ============ */
var IG_ICON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="2.6" y="2.6" width="18.8" height="18.8" rx="5.4"/><circle cx="12" cy="12" r="4.3"/><circle cx="17.5" cy="6.5" r="1.35" fill="currentColor" stroke="none"/></svg>';
var PEACOCK='<svg viewBox="0 0 320 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">'
+'<g stroke="ACCENT" stroke-width="2" fill="none" opacity="0.9">'
+'<path d="M160 112 C150 70 120 38 74 22"/><path d="M160 112 C156 62 140 28 108 8"/><path d="M160 112 C160 58 160 24 160 4"/><path d="M160 112 C164 62 180 28 212 8"/><path d="M160 112 C170 70 200 38 246 22"/></g>'
+'<g fill="MAIN"><circle cx="74" cy="22" r="9"/><circle cx="108" cy="10" r="10"/><circle cx="160" cy="6" r="11"/><circle cx="212" cy="10" r="10"/><circle cx="246" cy="22" r="9"/></g>'
+'<g fill="ACCENT"><circle cx="74" cy="22" r="4"/><circle cx="108" cy="10" r="4.5"/><circle cx="160" cy="6" r="5"/><circle cx="212" cy="10" r="4.5"/><circle cx="246" cy="22" r="4"/></g>'
+'<g fill="ACCENT2" opacity="0.85"><circle cx="46" cy="66" r="7"/><circle cx="60" cy="88" r="5"/><circle cx="274" cy="66" r="7"/><circle cx="260" cy="88" r="5"/><circle cx="130" cy="98" r="5"/><circle cx="190" cy="98" r="5"/></g>'
+'<path d="M160 112 c-7-12-7-24 0-34 c7 10 7 22 0 34z" fill="MAIN"/>'
+'<circle cx="160" cy="72" r="4" fill="ACCENT"/></svg>';
function ornSVG(w,flip){var main="#1E3A5C",acc="#B98A2F",acc2="#7A9CC4";var th=(state&&state._invTheme)||"marun";if(th==="marun"){main="#571E28";acc="#A9822F";acc2="#C08A94"}if(th==="sage"){main="#3E5648";acc="#8C6E33";acc2="#A9C3AE"}if(th==="beige"){main="#8C6E33";acc="#B98A2F";acc2="#C6A15B"}return '<div class="orn'+(flip?" orn-flip":"")+' plx" data-plx="26" style="width:'+(w||210)+'px">'+PEACOCK.split("MAIN").join(main).split("ACCENT2").join(acc2).split("ACCENT").join(acc)+"</div>"}
function wfHTML(){return '<div class="wf"><i></i><i></i><i></i><div class="wf-mist"></div></div>'}
function cornerSpans(){var sv='<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 94 V40 Q6 6 40 6 H94"/><path d="M18 94 V46 Q18 18 46 18 H94" opacity=".55"/><circle cx="30" cy="30" r="5" fill="currentColor" stroke="none"/><circle cx="54" cy="15" r="3.5" fill="currentColor" stroke="none"/><circle cx="15" cy="54" r="3.5" fill="currentColor" stroke="none"/><path d="M32 46 q7 11 0 22 q-7-11 0-22" fill="currentColor" stroke="none" opacity=".8"/></svg>';return '<span class="corner tl">'+sv+'</span><span class="corner tr">'+sv+'</span><span class="corner bl">'+sv+'</span><span class="corner br">'+sv+'</span>'}
var FLOR='<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><g stroke="currentColor" stroke-width="2" fill="none" opacity=".85"><path d="M8 112 C10 70 26 38 58 18"/><path d="M8 112 C34 96 62 92 96 100" opacity=".6"/></g><g fill="currentColor"><circle cx="58" cy="18" r="10" opacity=".9"/><circle cx="42" cy="30" r="7" opacity=".65"/><circle cx="72" cy="28" r="7" opacity=".65"/><circle cx="30" cy="52" r="6" opacity=".5"/><circle cx="84" cy="48" r="6" opacity=".5"/></g><g fill="#D9C08A"><circle cx="58" cy="18" r="4"/><circle cx="42" cy="30" r="2.6"/><circle cx="72" cy="28" r="2.6"/></g><path d="M22 78 q12-4 20 6 q-12 4-20-6z" fill="currentColor" opacity=".55"/><path d="M52 66 q12-4 20 6 q-12 4-20-6z" fill="currentColor" opacity=".4"/></svg>';
function secFlorals(){return '<div class="sec-florals" aria-hidden="true"><span class="fc tl plx" data-plx="18">'+FLOR+'</span><span class="fc tr plx" data-plx="24">'+FLOR+'</span><span class="fc bl plx" data-plx="20">'+FLOR+'</span><span class="fc br plx" data-plx="16">'+FLOR+'</span><span class="leaf-float plx" data-plx="34" style="top:16%;left:7%">❧</span><span class="leaf-float plx" data-plx="28" style="bottom:14%;right:8%">❧</span></div>'}
var FLORDIV='<svg viewBox="0 0 300 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><g stroke="ACCENT" stroke-width="1.6"><path d="M6 18 H104 M196 18 H294"/></g><g fill="MAIN"><circle cx="132" cy="18" r="7"/><circle cx="150" cy="10" r="9"/><circle cx="168" cy="18" r="7"/></g><g fill="ACCENT"><circle cx="150" cy="10" r="3.6"/><circle cx="118" cy="18" r="3"/><circle cx="182" cy="18" r="3"/></g><path d="M138 26 q6-8 12 0 q-6 5-12 0z M150 26 q6-8 12 0 q-6 5-12 0z" fill="ACCENT2" opacity=".8"/></svg>';
function florDivider(w){var main="#1E3A5C",acc="#B98A2F",acc2="#7A9CC4";var th=(state&&state._invTheme)||"marun";if(th==="marun"){main="#571E28";acc="#A9822F";acc2="#C08A94"}if(th==="sage"){main="#3E5648";acc="#8C6E33";acc2="#A9C3AE"}if(th==="beige"){main="#8C6E33";acc="#B98A2F";acc2="#C6A15B"}return '<div class="flor-div plx" data-plx="14" style="width:'+(w||230)+'px;margin:14px auto 0">'+FLORDIV.split("MAIN").join(main).split("ACCENT2").join(acc2).split("ACCENT").join(acc)+"</div>"}
function fmtDots(dstr){if(!dstr)return "";var p=dstr.split("-");return p[2]+" . "+p[1]+" . "+p[0]}
function dayLabel(dstr){try{return new Date(dstr+"T00:00:00+07:00").toLocaleDateString("id-ID",{weekday:"long",day:"numeric",month:"long",year:"numeric",timeZone:"Asia/Jakarta"})}catch(e){return dstr}}
var invCtx=null;
function cleanupInvitationMotion(){if(invCtx){try{invCtx.revert()}catch(e){}invCtx=null}if(window.__t2IO){try{window.__t2IO.disconnect()}catch(e){}window.__t2IO=null}if(window.__t2Scroll){var rr2=document.getElementById("invRoot");if(rr2)rr2.removeEventListener("scroll",window.__t2Scroll);window.__t2Scroll=null}if(pkgIO){try{pkgIO.disconnect()}catch(e){}pkgIO=null}if(pkgScrollHandler){var rr=document.getElementById("invRoot");if(rr)rr.removeEventListener("scroll",pkgScrollHandler);pkgScrollHandler=null}if(window.ScrollTrigger){ScrollTrigger.getAll().forEach(function(t){var r=document.getElementById("invRoot");if(t.trigger&&r&&r.contains(t.trigger)){t.kill()}})}}
function initInvitationMotion(){
cleanupInvitationMotion();
var root=document.getElementById("invRoot");if(!root)return;
if(!window.gsap||!window.ScrollTrigger)return;
if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return; /* fallback: konten tetap terlihat penuh */
gsap.registerPlugin(ScrollTrigger);ScrollTrigger.defaults({scroller:root});
invCtx=gsap.context(function(){
var prio=0;
var rr=root.getBoundingClientRect();
function visNow(el){var r=el.getBoundingClientRect();return r.bottom>rr.top+2&&r.top<rr.bottom-2} /* elemen yang sudah terlihat saat undangan dibuka tidak di-replay animasinya — hero sudah fade-in utuh lewat crossfade gerbang */
root.querySelectorAll("[data-zone]").forEach(function(zone){
prio++;
/* Parallax ornamen & foto mengikuti scroll (scrub) */
zone.querySelectorAll(".plx").forEach(function(el){var amt=parseFloat(el.getAttribute("data-plx")||"50");gsap.fromTo(el,{y:-amt/2},{y:amt/2,ease:"none",refreshPriority:prio,scrollTrigger:{trigger:zone,start:"top bottom",end:"bottom top",scrub:1}})});
/* Reveal berurutan satu arah */
zone.querySelectorAll(".rv").forEach(function(el){if(visNow(el))return;var dir=el.getAttribute("data-rv")||"up";var v={opacity:0,duration:0.95,ease:"power3.out",refreshPriority:prio,scrollTrigger:{trigger:el,start:"top 88%",toggleActions:"play none none reverse"}};if(dir==="up")v.y=58;else if(dir==="left")v.x=-66;else if(dir==="right")v.x=66;else if(dir==="zoom"){v.scale=0.86}gsap.from(el,v)});
zone.querySelectorAll(".rv-group").forEach(function(gr){if(visNow(gr))return;gsap.from(gr.children,{opacity:0,y:46,stagger:0.14,duration:0.85,ease:"power3.out",refreshPriority:prio,scrollTrigger:{trigger:gr,start:"top 85%",toggleActions:"play none none reverse"}})});
/* Galeri: foto membesar halus + parallax scrub */
zone.querySelectorAll(".gal img,.gal03 img").forEach(function(img,i){gsap.fromTo(img,{scale:1.14,y:(i%2?16:-16)},{scale:1.02,y:0,ease:"none",refreshPriority:prio,scrollTrigger:{trigger:img,start:"top bottom",end:"bottom top",scrub:1}})});
});
/* Garis timeline tergambar mengikuti scroll */
var line=root.querySelector(".tl-line");
if(line){gsap.fromTo(line,{scaleY:0},{scaleY:1,ease:"none",scrollTrigger:{trigger:root.querySelector(".tl"),start:"top 78%",end:"bottom 60%",scrub:1}})}
/* Section hitung mundur pinned sebentar, kotaknya membesar mengikuti scrub */
var pinSec=root.querySelector(".pin-sec");
if(pinSec){gsap.fromTo(pinSec.querySelector(".cd-wrap"),{scale:0.88,opacity:0.55},{scale:1,opacity:1,ease:"none",scrollTrigger:{trigger:pinSec,start:"top top",end:"+=300",scrub:1,pin:true,pinSpacing:true,anticipatePin:1}})}
/* Penutup: foto melayang mengikuti scrub */
var closeImg=root.querySelector(".close-photo");
if(closeImg){gsap.fromTo(closeImg,{y:36,scale:1.06},{y:-20,scale:1,ease:"none",scrollTrigger:{trigger:closeImg,start:"top bottom",end:"bottom top",scrub:1}})}
},root);
ScrollTrigger.refresh();
}
function saveTheDateICS(e,inv){
var sd=new Date((inv.akadDate||"2026-12-20")+"T"+String(inv.akadTime||"08.00").replace(".",":")+":00+07:00");
var ed=new Date(sd.getTime()+2*3600*1000);
function f(x){return x.toISOString().replace(/[-:]/g,"").split(".")[0]+"Z"}
var url="https://calendar.google.com/calendar/render?action=TEMPLATE&text="+encodeURIComponent("Pernikahan "+inv.groom+" & "+inv.bride)+"&dates="+f(sd)+"/"+f(ed)+"&details="+encodeURIComponent("Akad nikah "+e.couple+" — undangan digital Sehari Organize")+"&location="+encodeURIComponent(inv.venue+", "+inv.address);
window.open(url,"_blank","noopener");toast("Membuka Google Calendar — simpan tanggal "+e.dateLabel);
}
function roundRectPath(x,px,py,w,h,r){x.beginPath();x.moveTo(px+r,py);x.arcTo(px+w,py,px+w,py+h,r);x.arcTo(px+w,py+h,px,py+h,r);x.arcTo(px,py+h,px,py,r);x.arcTo(px,py,px+w,py,r);x.closePath()}
function downloadTicket(e,g,inv){
try{
var c=document.createElement("canvas");c.width=760;c.height=1080;var x=c.getContext("2d");
var gr=x.createLinearGradient(0,0,0,1080);gr.addColorStop(0,"#2E0D13");gr.addColorStop(.38,"#571E28");gr.addColorStop(.62,"#C08A94");gr.addColorStop(1,"#F3E9D7");x.fillStyle=gr;x.fillRect(0,0,760,1080);
x.strokeStyle="#B98A2F";x.lineWidth=3;x.strokeRect(24,24,712,1032);
x.textAlign="center";x.fillStyle="#D9C08A";x.font="700 21px sans-serif";x.fillText("S E H A R I   O R G A N I Z E  ·  E - T I C K E T",380,92);
x.fillStyle="#FFFFFF";x.font="italic 700 42px Georgia,serif";x.fillText(inv.groomNick+" & "+inv.brideNick,380,158);
x.font="23px sans-serif";x.fillStyle="#F1E6D2";x.fillText(dayLabel(inv.akadDate),380,202);x.fillText(inv.venue,380,236);
x.fillStyle=g.vip?"#B98A2F":"#7E2A38";roundRectPath(x,275,268,210,46,23);x.fill();x.fillStyle="#FFFFFF";x.font="800 21px sans-serif";x.fillText(g.vip?"★ VIP GUEST":"REGULER",380,297);
x.fillStyle="#FFFFFF";roundRectPath(x,130,342,500,512,18);x.fill();
var qsrc=document.querySelector("#invGuestQr canvas")||document.querySelector("#invGuestQr img");
if(qsrc){try{x.drawImage(qsrc,200,362,360,360)}catch(e2){}}
x.fillStyle="#2B3440";x.font="700 27px sans-serif";x.fillText(g.n,380,782);x.font="800 30px sans-serif";x.fillText(g.code,380,822);
x.fillStyle="#571E28";x.font="22px sans-serif";x.fillText("Tunjukkan QR ini di meja penerima tamu",380,916);x.fillText("saat tiba di venue.",380,948);
x.font="19px sans-serif";x.fillStyle="#7A5A48";x.fillText("E-Ticket personal — satu QR berlaku untuk satu tamu",380,1002);
var a=document.createElement("a");a.href=c.toDataURL("image/png");a.download="e-ticket-"+g.code+".png";document.body.appendChild(a);a.click();a.remove();toast("E-Ticket "+g.code+" terunduh sebagai gambar");
}catch(err){toast("Unduhan e-ticket tidak tersedia di browser ini")}
}
/* ============ ORNAMEN PREMIUM 03 — SVG buatan sendiri (gaya ukiran vintage) ============ */
var ENGRAVE='<svg viewBox="0 0 400 160" preserveAspectRatio="none" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true">'
+'<circle cx="200" cy="26" r="11"/><circle cx="200" cy="26" r="17" opacity=".5"/>'
+'<path d="M0 128 L52 74 L88 104 L132 52 L176 100 L200 78 L224 100 L268 52 L312 104 L348 74 L400 128"/>'
+'<path d="M0 140 L60 92 L110 122 L160 84 L200 112 L240 84 L290 122 L340 92 L400 140" opacity=".6"/>'
+'<g><rect x="186" y="34" width="28" height="26"/><path d="M184 34 L200 22 L216 34"/><rect x="195" y="46" width="10" height="14"/><path d="M150 60 v-8 M150 52 l-5-6 M150 52 l5-6 M250 60 v-8 M250 52 l-5-6 M250 52 l5-6" opacity=".8"/></g>'
+'<g opacity=".85"><path d="M196 62 v66 M200 62 v70 M204 62 v66"/><path d="M188 128 q12 7 24 0 M182 140 q18 8 36 0" /></g>'
+'<g opacity=".7"><path d="M28 128 v-16 M28 112 l-8-9 M28 112 l8-9 M28 118 l-10-5 M28 118 l10-5"/><path d="M372 128 v-16 M372 112 l-8-9 M372 112 l8-9 M372 118 l-10-5 M372 118 l10-5"/><path d="M66 134 v-12 M66 122 l-6-7 M66 122 l6-7"/><path d="M334 134 v-12 M334 122 l-6-7 M334 122 l6-7"/></g>'
+'<path d="M0 152 q25-8 50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0" opacity=".55"/></svg>';
function engraveHTML(cls){return ""} /* Ornamen garis gunung geometris dihapus dari semua section atas permintaan — pengisi latar kini asset real (awan kabut / pegunungan cat air) yang sudah terpasang di tiap section. */
var ROSE='<svg viewBox="0 0 80 80" fill="none" aria-hidden="true"><g fill="currentColor"><circle cx="40" cy="34" r="15" opacity=".92"/><circle cx="24" cy="46" r="10" opacity=".65"/><circle cx="57" cy="46" r="10" opacity=".65"/><circle cx="31" cy="24" r="8" opacity=".5"/><circle cx="50" cy="24" r="8" opacity=".5"/></g><g fill="#E9CF9E"><circle cx="40" cy="34" r="6"/><circle cx="24" cy="46" r="3.4"/><circle cx="57" cy="46" r="3.4"/></g><path d="M14 62 q14-8 26 0 q-14 6-26 0z M40 66 q14-8 26 0 q-14 6-26 0z" fill="currentColor" opacity=".5"/></svg>';
function roseHTML(cls,style){return '<span class="rose-side '+(cls||"")+'" style="'+(style||"")+'" aria-hidden="true">'+ROSE+'</span>'}
var BRANCH='<svg viewBox="0 0 120 150" fill="none" aria-hidden="true"><g stroke="currentColor" stroke-width="2" fill="none" opacity=".8"><path d="M10 0 C14 44 8 84 22 128"/><path d="M12 34 q20-4 30 10 M14 66 q18-2 26 12 M18 96 q16 0 24 12" opacity=".65"/></g><g fill="currentColor"><circle cx="44" cy="46" r="8" opacity=".85"/><circle cx="42" cy="80" r="6.5" opacity=".6"/><circle cx="44" cy="112" r="6" opacity=".5"/></g><g fill="#E9CF9E"><circle cx="44" cy="46" r="3.2"/><circle cx="42" cy="80" r="2.5"/></g><path d="M24 20 q10 2 12 12 q-10-2-12-12z M28 52 q10 2 12 12 q-10-2-12-12z M32 84 q10 2 12 12 q-10-2-12-12z" fill="currentColor" opacity=".55"/></svg>';
function branchHTML(){return '<span class="branch l plx" data-plx="16" aria-hidden="true">'+BRANCH+'</span><span class="branch r plx" data-plx="20" aria-hidden="true">'+BRANCH+'</span>'}
var BIRD='<svg viewBox="0 0 40 18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M3 12 Q11 3 20 11 Q29 3 37 12"/></svg>';
function birdsHTML(){return '<div class="birds" aria-hidden="true"><span class="bird b1">'+BIRD+'</span><span class="bird b2">'+BIRD+'</span><span class="bird b3">'+BIRD+'</span></div>'}
var PEACOCK_ONE='<g><g stroke="ACC" stroke-width="1.8" fill="none" opacity=".9"><path d="M52 96 C44 62 26 38 4 26"/><path d="M52 96 C50 56 40 26 24 10"/><path d="M52 96 C52 52 52 22 52 4"/><path d="M52 96 C54 56 64 26 80 10"/><path d="M52 96 C60 62 78 38 100 26"/></g><g fill="MAIN"><circle cx="4" cy="26" r="7"/><circle cx="24" cy="11" r="8"/><circle cx="52" cy="6" r="9"/><circle cx="80" cy="11" r="8"/><circle cx="100" cy="26" r="7"/></g><g fill="#E9CF9E"><circle cx="4" cy="26" r="3"/><circle cx="24" cy="11" r="3.4"/><circle cx="52" cy="6" r="3.8"/><circle cx="80" cy="11" r="3.4"/><circle cx="100" cy="26" r="3"/></g><path d="M52 98 c-8-13-8-27 0-39 c8 12 8 26 0 39z" fill="MAIN"/><circle cx="52" cy="54" r="4" fill="ACC"/><path d="M52 98 q14 5 26 2 M52 98 q-14 5-26 2" stroke="MAIN" stroke-width="2" fill="none"/></g>';
function peacockPairHTML(w){var main="#571E28",acc="#A9822F";var th=(state&&state._invTheme)||"marun";if(th==="biru"){main="#571E28";acc="#B98A2F"}if(th==="sage"){main="#3E5648";acc="#8C6E33"}if(th==="beige"){main="#8C6E33";acc="#B98A2F"}
var one=PEACOCK_ONE.split("MAIN").join(main).split("ACC").join(acc);
return '<div class="plx" data-plx="12" style="width:'+(w||250)+'px;margin:0 auto;line-height:0" aria-hidden="true"><svg viewBox="0 0 230 105" fill="none" xmlns="http://www.w3.org/2000/svg"><g transform="translate(6,2)">'+one+'</g><g transform="translate(224,2) scale(-1,1)">'+one+'</g></svg></div>'}
var PEACOCK_BIG='<svg viewBox="0 0 200 190" fill="none" aria-hidden="true"><g stroke="#A9822F" stroke-width="2" fill="none" opacity=".9"><path d="M104 178 C92 118 58 66 12 40"/><path d="M104 178 C100 104 82 46 48 14"/><path d="M104 178 C104 96 104 40 104 8"/><path d="M104 178 C108 104 126 46 160 14"/><path d="M104 178 C116 118 150 66 196 40"/></g><g fill="#7E2A38"><circle cx="12" cy="40" r="11"/><circle cx="48" cy="16" r="12"/><circle cx="104" cy="10" r="13"/><circle cx="160" cy="16" r="12"/><circle cx="196" cy="40" r="11"/></g><g fill="#E9CF9E"><circle cx="12" cy="40" r="4.5"/><circle cx="48" cy="16" r="5"/><circle cx="104" cy="10" r="5.5"/><circle cx="160" cy="16" r="5"/><circle cx="196" cy="40" r="4.5"/></g><path d="M104 180 c-10-17-10-35 0-50 c10 15 10 33 0 50z" fill="#571E28"/><circle cx="104" cy="122" r="5" fill="#A9822F"/></svg>';
function peacockBigHTML(){return '<div class="peacock-big plx" data-plx="20" aria-hidden="true">'+PEACOCK_BIG+'</div>'}
var SCALLOP='<svg viewBox="0 0 340 450" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">'
+'<path d="M22 438 V170 C22 84 88 18 170 18 C252 18 318 84 318 170 V438 Z" fill="#F7EDD6" stroke="#A9822F" stroke-width="3"/>'
+'<path d="M38 438 V174 C38 94 96 34 170 34 C244 34 302 94 302 174 V438 Z" fill="none" stroke="#A9822F" stroke-width="1.4" stroke-dasharray="1 7" stroke-linecap="round"/>'
+'<g stroke="#571E28" stroke-width="1.4" fill="none" opacity=".75"><path d="M58 300 L104 236 L138 272 L186 208 L228 262 L258 230 L292 300"/><path d="M58 322 L112 262 L152 300 L196 246 L240 296 L268 268 L292 322" opacity=".6"/><rect x="196" y="150" width="26" height="24"/><path d="M194 150 L209 138 L224 150"/><rect x="204" y="160" width="9" height="14"/><circle cx="96" cy="120" r="12"/><circle cx="96" cy="120" r="19" opacity=".5"/></g>'
+'<g stroke="#571E28" stroke-width="1.4" opacity=".8"><path d="M205 176 v52 M209 176 v56 M213 176 v52"/><path d="M196 232 q13 7 26 0"/></g>'
+'<g transform="translate(38,318) scale(.62)">'+PEACOCK_ONE.split("MAIN").join("#571E28").split("ACC").join("#A9822F")+'</g>'
+'<g transform="translate(302,318) scale(-.62,.62)">'+PEACOCK_ONE.split("MAIN").join("#571E28").split("ACC").join("#A9822F")+'</g>'
+'<g fill="#7E2A38"><circle cx="52" cy="70" r="11" opacity=".9"/><circle cx="288" cy="70" r="11" opacity=".9"/><circle cx="170" cy="52" r="9" opacity=".7"/></g><g fill="#E9CF9E"><circle cx="52" cy="70" r="4"/><circle cx="288" cy="70" r="4"/><circle cx="170" cy="52" r="3.4"/></g>'
+'<path d="M120 420 q50-14 100 0" stroke="#A9822F" stroke-width="2" fill="none"/><circle cx="170" cy="410" r="4" fill="#A9822F"/></svg>';
function scallopHTML(){return '<div class="scallop" id="scallopTrans" aria-hidden="true"><div class="sc-in">'+SCALLOP+'</div></div>'}

/* ============ ASSET PAKET PREMIUM 03 — SVG asli + motion paket ============ */
var PKG_ON=true,pkgIO=null,pkgScrollHandler=null;
function oImg(file,cls,style,mirror,plx){if(!PKG_ON)return "";var base=file.replace(".svg","");var MAP={"ranting-atas":"garland-atas","ranting-tepi":"sulur-tepi","lanskap-engraving":"pegunungan","daun":"kelopak-daun","kolom-klasik":"kolom","gerbang-daun":"gerbang","bingkai-arch-scallop":"bingkai-arch","vinyl-musik":"vinyl"};var real=(MAP[base]||base)+"-real.webp";return '<span class="orn-pkg '+(cls||"")+'" style="'+(style||"")+'"'+(plx?' data-parallax="'+plx+'"':"")+' aria-hidden="true">'+(mirror?'<span style="display:block;transform:scaleX(-1)">':"")+'<img src="'+(window.__BASE__||"./")+'assets/img/'+real+'" alt="">'+(mirror?"</span>":"")+"</span>"}
function pkgBirds(t1,t2){if(!PKG_ON)return "";return '<img class="orn-fly" src="'+(window.__BASE__||"./")+'assets/img/img-489e27050f4d.webp'+'" style="top:'+(t1||64)+'px" alt="" aria-hidden="true"><img class="orn-fly lambat" src="'+(window.__BASE__||"./")+'assets/img/img-dcf9ad98874c.webp'+'" style="top:'+(t2||124)+'px" alt="" aria-hidden="true">'}
function pkgDaun(){if(!PKG_ON)return "";return '<span class="kelopak-jatuh" style="left:10%;top:0;width:30%" aria-hidden="true"><img src="'+(window.__BASE__||"./")+'assets/img/img-eb191b0628b8.webp'+'" style="width:100%;display:block" alt=""></span><span class="kelopak-jatuh" style="left:64%;top:0;width:24%;animation-delay:-6s" aria-hidden="true"><img src="'+(window.__BASE__||"./")+'assets/img/img-eb191b0628b8.webp'+'" style="width:100%;display:block" alt=""></span>'}
function medaliHTML(){if(!PKG_ON)return '<div class="medallion rv" data-rv="zoom">'+ROSE+'</div>';return '<img class="pkg-reveal-zoom" src="'+(window.__BASE__||"./")+'assets/img/img-0552100c75c4.webp'+'" alt="Medali buket tulip" style="width:158px;max-width:60vw">'}
function peacockColsHTML(){if(!PKG_ON)return "";return '<div style="display:flex;justify-content:space-between;align-items:flex-end;margin-top:26px" aria-hidden="true"><div class="pkg-reveal-kiri" style="width:40%"><img class="sway" src="'+(window.__BASE__||"./")+'assets/img/img-25d58ae6895f.webp'+'" alt="" style="width:100%;display:block"><img src="'+(window.__BASE__||"./")+'assets/img/img-617ad726d335.webp'+'" alt="" style="width:46%;display:block;margin:-12px auto 0"></div><div class="pkg-reveal-kanan" style="width:40%"><span style="display:block;transform:scaleX(-1)"><img class="sway" src="'+(window.__BASE__||"./")+'assets/img/img-25d58ae6895f.webp'+'" alt="" style="width:100%;display:block"></span><img src="'+(window.__BASE__||"./")+'assets/img/img-617ad726d335.webp'+'" alt="" style="width:46%;display:block;margin:-12px auto 0"></div></div>'}
function merakPairHTML(){if(!PKG_ON)return peacockPairHTML(250);return '<div style="display:flex;justify-content:center;margin-top:6px" aria-hidden="true"><span style="display:block;width:33%"><img class="sway" src="'+(window.__BASE__||"./")+'assets/img/img-25d58ae6895f.webp'+'" alt="" style="width:100%;display:block"></span><span style="display:block;width:33%;transform:scaleX(-1)"><img class="sway" src="'+(window.__BASE__||"./")+'assets/img/img-25d58ae6895f.webp'+'" alt="" style="width:100%;display:block"></span></div>'}
function coverOrnsHTML(){return '<span class="cov-orn" style="top:-14px;left:-18px;width:54%;max-height:19%;overflow:hidden;opacity:.96" aria-hidden="true"><img src="'+(window.__BASE__||"./")+'assets/img/img-e2526c8ed952.webp'+'" alt=""></span>'
+'<span class="cov-orn cermin" style="top:-14px;right:-18px;width:54%;max-height:19%;overflow:hidden;opacity:.96" aria-hidden="true"><img src="'+(window.__BASE__||"./")+'assets/img/img-e2526c8ed952.webp'+'" alt=""></span>'
+'<span class="cov-orn cov-merak sway" style="left:-22px;bottom:12px;width:21%" aria-hidden="true"><img src="'+(window.__BASE__||"./")+'assets/img/img-25d58ae6895f.webp'+'" alt=""></span>'
+'<span class="cov-orn cov-merak sway cermin" style="right:-22px;bottom:12px;width:21%" aria-hidden="true"><img src="'+(window.__BASE__||"./")+'assets/img/img-25d58ae6895f.webp'+'" alt=""></span>'
+'<span class="cov-orn cov-mawar breathe" style="left:-34px;bottom:-30px;width:34%" aria-hidden="true"><img src="'+(window.__BASE__||"./")+'assets/img/img-b1e5e753dd81.webp'+'" alt=""></span>'
+'<span class="cov-orn cov-mawar breathe cermin" style="right:-34px;bottom:-30px;width:34%" aria-hidden="true"><img src="'+(window.__BASE__||"./")+'assets/img/img-b1e5e753dd81.webp'+'" alt=""></span>'
+'<span class="cov-orn gantung" style="top:34px;right:10px;width:13%" aria-hidden="true"><img src="'+(window.__BASE__||"./")+'assets/img/img-d4d5964a3f82.webp'+'" alt=""></span>'
+'<span class="cov-orn kepak" style="top:21%;left:14px;width:13%" aria-hidden="true"><img src="'+(window.__BASE__||"./")+'assets/img/img-313e736298f7.webp'+'" alt=""></span>'}
function gateSceneHTML(){return '<div class="gate-scene" id="gateScene" aria-hidden="true">'
+'<img class="gate-bg" src="'+(window.__BASE__||"./")+'assets/img/img-f71816fcb412.jpg'+'" alt="">'
+'<img class="gate-frame" src="'+(window.__BASE__||"./")+'assets/img/img-f31d047ba7ef.webp'+'" alt="">'
+'<img class="gate-leaf kiri" src="'+(window.__BASE__||"./")+'assets/img/img-b3c6ea46e9cb.webp'+'" alt="">'
+'<img class="gate-leaf kanan" src="'+(window.__BASE__||"./")+'assets/img/img-b3c6ea46e9cb.webp'+'" alt="">'
+'<img class="gate-peacock kiri" src="'+(window.__BASE__||"./")+'assets/img/img-25d58ae6895f.webp'+'" alt="">'
+'<img class="gate-peacock kanan" src="'+(window.__BASE__||"./")+'assets/img/img-25d58ae6895f.webp'+'" alt=""><img class="gate-rose breathe" src="'+(window.__BASE__||"./")+'assets/img/img-b1e5e753dd81.webp'+'" style="left:-38px" alt=""><img class="gate-rose breathe cermin" src="'+(window.__BASE__||"./")+'assets/img/img-b1e5e753dd81.webp'+'" style="right:-38px" alt=""></div>'}
/* Motion paket: entrance .pkg-reveal* via IntersectionObserver + parallax data-parallax (scroller = kolom undangan) */
function initPkgMotion(){
var root=document.getElementById("invRoot");if(!root)return;
if(pkgIO){try{pkgIO.disconnect()}catch(e){}pkgIO=null}
if(pkgScrollHandler){root.removeEventListener("scroll",pkgScrollHandler);pkgScrollHandler=null}
if(!PKG_ON)return;
if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){root.querySelectorAll(".pkg-reveal,.pkg-reveal-kiri,.pkg-reveal-kanan,.pkg-reveal-zoom").forEach(function(el){el.classList.add("in")});return}
pkgIO=new IntersectionObserver(function(entries){entries.forEach(function(en){if(en.isIntersecting){en.target.classList.add("in");pkgIO.unobserve(en.target)}})},{root:root,threshold:0.15});
root.querySelectorAll(".pkg-reveal,.pkg-reveal-kiri,.pkg-reveal-kanan,.pkg-reveal-zoom").forEach(function(el){pkgIO.observe(el)});
var layers=Array.prototype.slice.call(root.querySelectorAll("[data-parallax]"));
if(!layers.length)return;
var ticking=false;
function upd(){ticking=false;var vh=root.clientHeight;layers.forEach(function(el){var r=el.getBoundingClientRect();if(r.bottom<-80||r.top>vh+80)return;var sp=parseFloat(el.getAttribute("data-parallax"))||0.1;var off=(r.top+r.height/2-vh/2)*-sp;el.style.translate="0 "+off.toFixed(1)+"px"})}
pkgScrollHandler=function(){if(!ticking){ticking=true;requestAnimationFrame(upd)}};
root.addEventListener("scroll",pkgScrollHandler,{passive:true});upd();
}
/* ============ TEMA 2 — SAGE TOILE: builder undangan + motion ============ */
function t2o(file,cls,style,mirror){return '<span class="t2-orn '+(cls||"")+'" style="'+(style||"")+'" aria-hidden="true">'+(mirror?'<span style="display:block;transform:scaleX(-1)">':"")+'<img src="'+(window.__BASE__||"./")+'assets/img/'+file+'" alt="">'+(mirror?"</span>":"")+"</span>"}
function t2Flourish(){return '<span class="t2-flourish" aria-hidden="true"><img src="'+(window.__BASE__||"./")+'assets/img/img-c97b27f243b9.webp'+'" alt=""></span>'}
function tema2HTML(e,g,inv,wishes,galImgs){
var storyBlocks=inv.story.concat([{y:"",t:"Menuju Pernikahan",d:"Kini kami melangkah ke babak baru — menyempurnakan separuh agama dan membangun keluarga yang sakinah, mawaddah, warahmah. "+dayLabel(inv.akadDate)+"."}]);
var tglHero=dayLabel(inv.akadDate).split(",")[0].toUpperCase()+" · "+fmtDots(inv.akadDate).split(" . ").join(" · ");
var coverPhoto=inv.coverPhoto||inv.photo;
return ''
/* ===== COVER TEMA 2: toile ivory, foto oval kapsul border putih, tombol pill charcoal ===== */
+'<section class="t2-cover" id="invCover">'
+t2o("garland-daun-atas-sage2.webp","breathe","top:-34px;left:50%;transform:translateX(-50%);width:310px;opacity:.95")
+t2o("ranting-sage2.webp","sway","top:16%;left:-58px;width:118px;opacity:.8")
+t2o("daun-eucalyptus-sage2.webp","sway","top:30%;right:-44px;width:104px;opacity:.8",true)
+t2o("merak-teal-sage2.webp","sway","bottom:-6px;left:-12px;width:104px")
+t2o("cluster-bunga-peach-sage2.webp","breathe","bottom:-8px;right:-14px;width:112px")
+t2o("burung-kecil-sage2.webp","floaty","top:11%;right:9%;width:62px")
+t2o("kupu-kupu-sage2.webp","kepak","top:17%;left:9%;width:46px")
+t2o("lentera-taman-sage2.webp","gantung","top:0;right:7%;width:48px")
+t2o("kelopak-daun-sage2.webp","kelopak-jatuh","top:0;left:16%;width:44px")
+t2o("kelopak-daun-sage2.webp","kelopak-jatuh","top:0;right:20%;width:36px;animation-delay:-6s")
+'<p class="t2-kicker">The Wedding Of</p>'
+'<img class="t2-foto-oval" src="'+coverPhoto+'" alt="Foto pasangan '+e.couple+' berbentuk oval kapsul berbingkai putih pada cover undangan tema Sage Toile">'
+'<h1 class="t2-nama">'+inv.groomNick+' &amp; '+inv.brideNick+'</h1>'
+'<p class="t2-tamu">Kepada Yth.<br>Bapak/Ibu/Saudara/i<br><b>'+g.n+'</b></p>'
+'<p class="t2-catatan">*Mohon maaf bila terdapat kesalahan penulisan nama &amp; gelar</p>'
+'<button class="t2-btn" id="openInvBtn">✉&nbsp; Buka Undangan</button>'
+'</section>'
+'<div id="invBody" style="opacity:0">'
/* ===== HERO TEMA 2: bingkai garis emas scalloped, nama bertumpuk ===== */
+'<section class="t2-sec t2-ivory t2-hero" id="sec-beranda">'
+'<span class="t2-bingkai" aria-hidden="true"><img src="'+(window.__BASE__||"./")+'assets/img/img-7ff00a830dca.webp'+'" alt=""></span>'
+t2o("garland-daun-atas-sage2.webp","breathe","top:2px;left:50%;transform:translateX(-50%);width:330px")
+t2o("sudut-bunga-sage2.webp","breathe","bottom:-8px;left:-14px;width:150px")
+t2o("sudut-bunga-sage2.webp","breathe","bottom:-8px;right:-14px;width:150px",true)
+t2o("merak-bertengger-sage2.webp","sway","bottom:4%;right:-8px;width:104px")
+t2o("burung-kecil-sage2.webp","terbang-jauh","top:15%;left:0;width:76px")
+t2o("kupu-kupu-sage2.webp","kepak","top:26%;left:11%;width:48px")
+t2o("kelopak-daun-sage2.webp","kelopak-jatuh","top:0;left:24%;width:42px")
+t2o("awan-kabut-ivory-sage2.webp","drift","bottom:12%;left:-30px;width:260px;opacity:.8")
+t2o("ranting-sage2.webp","sway","top:6%;left:-92px;width:118px;opacity:.5")
+'<div style="position:relative;z-index:2"><p class="t2-kicker">The Wedding Of</p>'
+'<h2 class="t2-nama" style="margin-top:18px">'+inv.groomNick+'</h2><p class="t2-amp">&amp;</p><h2 class="t2-nama">'+inv.brideNick+'</h2>'
+'<p class="t2-tanggal">'+tglHero+'</p>'
+'<div><button class="t2-btn t2-sage-btn" id="saveDateBtn" style="margin-top:20px">♥&nbsp; Save The Date</button></div>'
+'<div class="t2-scroll-hint">⌄</div></div></section>'
/* ===== AYAT: section sage polos ===== */
+'<section class="t2-sec t2-sage">'
+t2o("medali-daun-emas-sage2.webp","floaty","top:26px;left:50%;transform:translateX(-50%);width:86px")
+t2o("daun-eucalyptus-sage2.webp","sway","bottom:-16px;left:-30px;width:130px;opacity:.9")
+t2o("daun-eucalyptus-sage2.webp","sway","bottom:-16px;right:-30px;width:130px;opacity:.9",true)
+t2o("kelopak-daun-sage2.webp","kelopak-jatuh","top:0;left:20%;width:40px")
+t2o("burung-kecil-sage2.webp","floaty","top:12%;right:8%;width:58px;opacity:.9")
+'<div class="t2-reveal" style="margin-top:96px;position:relative;z-index:1"><p class="t2-kicker">QS. Ar-Rum · 21</p>'
+'<p class="t2-ayat">“Dan di antara tanda-tanda kebesaran-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang.”</p></div></section>'
/* ===== MEMPELAI: foto oval ===== */
+'<section class="t2-sec t2-ivory t2-mempelai" id="sec-mempelai">'
+t2o("pohon-toile-sage2.webp","sway","top:4%;left:-72px;width:180px;opacity:.9")
+t2o("pohon-rindang-sage2.webp","sway","top:34%;right:-78px;width:190px;opacity:.9")
+t2o("merak-pucat-sage2.webp","sway","bottom:2%;left:-14px;width:118px")
+t2o("cluster-bunga-peach-sage2.webp","breathe","bottom:-8px;right:-16px;width:140px")
+t2o("bunga-liar-sage2.webp","breathe","top:1%;right:-24px;width:120px")
+t2o("kupu-kupu-sage2.webp","kepak","top:44%;left:8%;width:46px")
+'<div class="t2-reveal" style="position:relative;z-index:2"><p class="t2-kicker">Assalamu\'alaikum Warahmatullahi Wabarakatuh</p>'
+'<p class="t2-teks" style="margin-top:16px">Dengan memohon rahmat dan ridha Allah SWT, kami bermaksud menyelenggarakan pernikahan putra-putri kami:</p>'
+t2Flourish()
+'<img class="t2-foto-oval" src="'+(inv.groomPhoto||inv.photo)+'" alt="Foto oval mempelai pria '+inv.groom+'">'
+'<h3>'+inv.groom+'</h3><p class="t2-teks">'+inv.groomParents+'</p>'
+(inv.groomIG?'<span style="display:inline-block"><a class="ig-chip" target="_blank" rel="noopener" href="https://instagram.com/'+String(inv.groomIG).replace("@","")+'" aria-label="Instagram '+inv.groomIG+'">'+IG_ICON+'</a><span class="ig-name" style="color:#4A5A43">'+inv.groomIG+'</span></span>':"")
+'<div class="t2-amp-besar">&amp;</div>'
+'<img class="t2-foto-oval" src="'+(inv.bridePhoto||inv.photo)+'" alt="Foto oval mempelai wanita '+inv.bride+'">'
+'<h3>'+inv.bride+'</h3><p class="t2-teks">'+inv.brideParents+'</p>'
+(inv.brideIG?'<span style="display:inline-block"><a class="ig-chip" target="_blank" rel="noopener" href="https://instagram.com/'+String(inv.brideIG).replace("@","")+'" aria-label="Instagram '+inv.brideIG+'">'+IG_ICON+'</a><span class="ig-name" style="color:#4A5A43">'+inv.brideIG+'</span></span>':"")
+'</div></section>'
/* ===== SAVE THE DATE: countdown 4 kartu putih di sage ===== */
+'<section class="t2-sec t2-sage">'
+t2o("matahari-emas-sage2.webp","kilau","top:22px;right:7%;width:78px")
+t2o("awan-kabut-ivory-sage2.webp","drift","top:8%;left:-40px;width:250px;opacity:.75")
+t2o("burung-kecil-sage2.webp","terbang-jauh","top:20%;left:0;width:66px")
+t2o("kelopak-daun-sage2.webp","kelopak-jatuh","top:0;left:18%;width:40px")
+t2o("kelopak-daun-sage2.webp","kelopak-jatuh","top:0;right:16%;width:34px;animation-delay:-5s")
+t2o("daun-eucalyptus-sage2.webp","sway","bottom:-18px;left:-26px;width:124px")
+'<div class="t2-reveal" style="position:relative;z-index:2"><p class="t2-kicker">Save The Date</p><h2 class="t2-judul">Menghitung Hari</h2>'
+'<div class="t2-cd"><div><b data-icd="d">–</b><span>Hari</span></div><div><b data-icd="h">–</b><span>Jam</span></div><div><b data-icd="m">–</b><span>Menit</span></div><div><b data-icd="s">–</b><span>Detik</span></div></div>'
+'<p class="t2-teks" style="margin-top:16px">'+dayLabel(inv.akadDate)+'</p>'
+'<button class="t2-btn" id="gcalBtn" style="margin-top:18px;background:#F7F3E9;color:#4A5A43">Simpan ke Google Calendar</button></div></section>'
/* ===== ACARA: kartu arch ivory + flourish + sulur ivy ===== */
+'<section class="t2-sec t2-ivory" id="sec-acara">'
+t2o("lentera-taman-sage2.webp","gantung","top:0;left:8%;width:54px")
+t2o("lentera-taman-sage2.webp","gantung","top:0;right:8%;width:54px;animation-delay:-2s")
+t2o("gazebo-taman-sage2.webp","sway","bottom:3%;left:-40px;width:170px;opacity:.92")
+t2o("jembatan-taman-sage2.webp","sway","bottom:1%;right:-46px;width:190px;opacity:.92")
+t2o("merak-teal-sage2.webp","sway","top:6%;right:-10px;width:96px")
+t2o("cluster-bunga-peach-sage2.webp","breathe","top:44%;left:-34px;width:118px")
+'<div class="t2-reveal" style="position:relative;z-index:2"><p class="t2-kicker">Rangkaian Acara</p><h2 class="t2-judul">Waktu &amp; Tempat</h2>'
+'<div class="t2-kartu-arch">'+t2o("sulur-ivy-sage2.webp","sway","top:-6px;left:-16px;width:74px")+t2o("sulur-ivy-sage2.webp","sway","top:-6px;right:-16px;width:74px",true)
+'<h3>Akad Nikah</h3><p class="t2-hari">'+dayLabel(inv.akadDate)+'</p><p>Pukul '+inv.akadTime+' WIB — selesai<br><b>'+inv.venue+'</b><br>'+inv.address+'</p><a class="t2-btn t2-sage-btn t2-sm" target="_blank" rel="noopener" href="'+inv.maps+'">Lihat Lokasi</a></div>'
+t2Flourish()
+'<div class="t2-kartu-arch">'+t2o("sulur-ivy-sage2.webp","sway","top:-6px;left:-16px;width:74px")+t2o("sulur-ivy-sage2.webp","sway","top:-6px;right:-16px;width:74px",true)
+'<h3>Resepsi</h3><p class="t2-hari">'+dayLabel(inv.resepsiDate)+'</p><p>Pukul '+inv.resepsiTime+' WIB — selesai<br><b>'+inv.venue+'</b><br>'+inv.address+'</p><a class="t2-btn t2-sage-btn t2-sm" target="_blank" rel="noopener" href="'+inv.maps+'">Lihat Lokasi</a></div>'
+'</div></section>'
/* ===== LIVE STREAMING (bila ada) ===== */
+(inv.liveUrl?'<section class="t2-sec t2-ivory-polos">'+t2o("air-terjun-samar-sage2.webp","sway","right:-24px;bottom:-10px;width:110px;opacity:.85")+t2o("merak-teal-sage2.webp","sway","left:-30px;bottom:-8px;width:110px")
+'<div class="t2-reveal" style="position:relative;z-index:2"><p class="t2-kicker">Live Streaming</p><h2 class="t2-judul">Saksikan dari Rumah</h2><p class="t2-teks">Bagi yang berhalangan hadir, saksikan momen bahagia kami secara langsung:</p><a class="t2-btn t2-sage-btn" style="margin-top:16px" target="_blank" rel="noopener" href="'+inv.liveUrl+'">▶&nbsp; Tonton Live Streaming</a></div></section>':"")
/* ===== GALERI + lightbox ===== */
+'<section class="t2-sec t2-ivory-polos" id="sec-galeri">'
+t2o("garland-daun-atas-sage2.webp","breathe","top:-12px;left:50%;transform:translateX(-50%);width:360px")
+t2o("sudut-bunga-sage2.webp","breathe","bottom:-8px;left:-14px;width:132px")
+t2o("sudut-bunga-sage2.webp","breathe","bottom:-8px;right:-14px;width:132px",true)
+t2o("kupu-kupu-sage2.webp","kepak","top:12%;right:9%;width:46px")
+t2o("ranting-sage2.webp","sway","top:8%;left:-52px;width:124px;opacity:.85")
+t2o("semak-bunga-sage2.webp","breathe","bottom:-6px;left:50%;transform:translateX(-50%);width:190px")
+'<div class="t2-reveal" style="position:relative;z-index:2;margin-top:44px"><p class="t2-kicker">Galeri</p><h2 class="t2-judul">Momen Kami</h2><p class="t2-teks">Ketuk foto untuk melihat lebih besar.</p><div class="t2-galeri">'
+galImgs.map(function(src,i){return '<figure><img class="t2-reveal-zoom" src="'+src+'" alt="Foto galeri '+(i+1)+' pasangan '+e.couple+'" data-lb="'+src+'"></figure>'}).join("")
+'</div></div></section>'
/* ===== LOVE STORY bertumpuk ===== */
+'<section class="t2-sec t2-ivory">'
+t2o("wreath-daun-sage2.webp","floaty","top:20px;left:50%;transform:translateX(-50%);width:150px")
+t2o("pohon-toile-sage2.webp","sway","bottom:4%;left:-70px;width:176px;opacity:.9")
+t2o("perahu-danau-sage2.webp","floaty","bottom:1%;right:-30px;width:170px")
+t2o("bangau-taman-sage2.webp","floaty","top:16%;right:-8px;width:92px")
+t2o("cluster-bunga-peach-sage2.webp","breathe","bottom:-8px;left:-16px;width:132px")
+t2o("kelopak-daun-sage2.webp","kelopak-jatuh","top:0;right:22%;width:40px")
+'<div class="t2-reveal" style="position:relative;z-index:2;margin-top:130px"><p class="t2-kicker">Love Story</p><h2 class="t2-judul">Kisah Kami</h2><div class="t2-story">'
+storyBlocks.map(function(s,i){return (i? t2Flourish():"")+'<p class="t2-tahun">'+(s.y||"")+'</p><h4>'+s.t+'</h4><p>'+s.d+'</p>'}).join("")
+'</div></div></section>'
/* ===== AMPLOP DIGITAL: section sage, kartu ivory mengembang, bank/DANA kartu fisik ===== */
+'<section class="t2-sec t2-sage">'
+t2o("medali-daun-emas-sage2.webp","floaty","top:24px;left:50%;transform:translateX(-50%);width:80px")
+t2o("daun-eucalyptus-sage2.webp","sway","bottom:-16px;right:-28px;width:126px")
+t2o("burung-kecil-sage2.webp","floaty","top:11%;left:8%;width:56px")
+t2o("kelopak-daun-sage2.webp","kelopak-jatuh","top:0;right:18%;width:38px")
+'<div class="t2-reveal" style="position:relative;z-index:2;margin-top:84px"><p class="t2-kicker">Amplop Digital</p><h2 class="t2-judul">Tanda Kasih</h2>'
+'<p class="t2-teks">Doa restu Bapak/Ibu/Saudara/i adalah hadiah terindah bagi kami. Namun bila berkenan memberi tanda kasih, kami sediakan:</p>'
+'<div class="t2-kartu-amplop">'+t2o("sulur-ivy-sage2.webp","sway","top:-8px;left:-14px;width:70px")+t2o("sulur-ivy-sage2.webp","sway","top:-8px;right:-14px;width:70px",true)
+'<button class="t2-btn t2-sage-btn" id="giftToggle">✉&nbsp; Buka Amplop</button>'
+'<div class="amplop-isi" id="giftCards">'
+'<div><div class="bank-card bank"><div class="bc-top"><div class="bc-brand">'+inv.bankName+'<small>KARTU DEBIT · SEHARI GIFT</small></div><span class="bc-wave">)))</span></div><div><div class="bc-chip"></div><p class="bc-num">'+inv.bankNo+'</p><div class="bc-bot"><div><div class="bc-lab">CARD HOLDER</div><div class="bc-name">'+inv.bankHolder+'</div></div><span class="bc-logo">❀</span></div></div></div><button class="t2-btn t2-sage-btn t2-sm copy-under copy-num" data-num="'+inv.bankNo+'">⧉&nbsp; Copy No. Rekening '+inv.bankName+'</button></div>'
+'<div><div class="bank-card wallet dana"><div class="bc-top"><div class="bc-brand">'+inv.ewalletName+'<small>E-WALLET · SEHARI GIFT</small></div><span class="bc-wave">)))</span></div><div><div class="bc-chip"></div><p class="bc-num">'+inv.ewalletNo+'</p><div class="bc-bot"><div><div class="bc-lab">ACCOUNT HOLDER</div><div class="bc-name">'+inv.bankHolder+'</div></div><span class="bc-logo">✿</span></div></div></div><button class="t2-btn t2-sage-btn t2-sm copy-under copy-num" data-num="'+inv.ewalletNo+'">⧉&nbsp; Copy Nomor '+inv.ewalletName+'</button></div>'
+'<div class="inv-card" style="text-align:center;margin-top:16px"><b>Kirim Hadiah Fisik</b><p class="small" style="margin-top:6px">Penerima: <b>'+(inv.giftReceiver||inv.bride)+'</b>'+(inv.giftPhone?'<br>No. HP: '+inv.giftPhone:"")+'<br>'+inv.giftAddress+'</p></div>'
+giftConfirmHTML(inv,g,"t2-btn t2-sage-btn")
+'</div></div></div></section>'
/* ===== RSVP & UCAPAN ===== */
+'<section class="t2-sec t2-ivory-polos" id="sec-rsvp">'
+t2o("garland-daun-atas-sage2.webp","breathe","top:-12px;left:50%;transform:translateX(-50%);width:350px")
+t2o("sudut-bunga-sage2.webp","breathe","bottom:-8px;right:-14px;width:132px")
+t2o("bunga-liar-sage2.webp","breathe","bottom:-8px;left:-18px;width:128px")
+t2o("kupu-kupu-sage2.webp","kepak","top:13%;left:9%;width:44px")
+t2o("ranting-sage2.webp","sway","top:9%;right:-54px;width:122px;opacity:.85")
+'<div class="t2-reveal" style="position:relative;z-index:2;margin-top:44px"><p class="t2-kicker">RSVP &amp; Ucapan</p><h2 class="t2-judul">Konfirmasi Kehadiran</h2>'
+'<div class="inv-card" style="text-align:left;margin-top:18px;max-width:350px;margin-left:auto;margin-right:auto"><label class="fl">Nama</label><input type="text" id="wishName" value="'+g.n+'"><label class="fl">Ucapan</label><textarea id="wishMsg" placeholder="Selamat untuk kedua mempelai…"></textarea><label class="fl">Konfirmasi kehadiran</label><div class="rsvp-toggle"><button type="button" id="rsvpYes" class="sel-yes">✓ Hadir</button><button type="button" id="rsvpNo">✕ Tidak Hadir</button></div><select id="wishRsvp" style="display:none"><option>Hadir</option><option>Belum Pasti</option><option>Tidak Hadir</option></select><label class="fl">Jumlah tamu yang hadir</label><select id="wishCount"><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option></select><button class="t2-btn t2-sage-btn" style="margin-top:14px;width:100%" id="wishSend">Kirim Ucapan</button></div>'
+'<div id="wishList" class="wishes-wall" style="text-align:left;max-width:350px;margin:0 auto">'+wishes.map(function(w){return '<div class="inv-card wish-card" style="margin-top:10px"><b>'+w.n+'</b> <span class="badge">'+w.r+(w.c?" · "+w.c+" tamu":"")+'</span><p class="small" style="margin-top:4px">'+w.m+"</p></div>"}).join("")+"</div>"
+'</div></section>'
/* ===== E-TICKET ===== */
+'<section class="t2-sec t2-ivory-polos">'
+t2o("garland-daun-atas-sage2.webp","breathe","top:-12px;left:50%;transform:translateX(-50%);width:340px")
+t2o("cluster-bunga-peach-sage2.webp","breathe","left:-40px;bottom:-24px;width:150px")
+t2o("cluster-bunga-peach-sage2.webp","breathe","bottom:-24px;right:-40px;width:150px",true)
+'<div class="t2-reveal" style="position:relative;z-index:2"><p class="t2-kicker">E-Ticket Kehadiran</p><h2 class="t2-judul" style="font-size:30px">Tiket Masuk Tamu</h2><p class="t2-teks" style="margin:8px auto 14px">Tunjukkan QR ini di meja penerima tamu saat tiba di venue.</p><div class="eticket t2-reveal-zoom"><div class="et-head"><span style="letter-spacing:.22em;font-size:.7rem;font-weight:800;color:#F1E3C8">SEHARI ORGANIZE · E-TICKET</span><div class="serif" style="font-size:1.3rem;margin-top:4px;font-weight:600">'+inv.groomNick+' &amp; '+inv.brideNick+'</div><div class="small" style="opacity:.85">'+dayLabel(inv.akadDate)+' · '+inv.venue+'</div></div><div class="et-body"><span class="et-badge '+(g.vip?"vip":"reg")+'">'+(g.vip?"★ VIP GUEST":"REGULER")+'</span><div class="qrbox" id="invGuestQr" style="border:1px solid #ddd;margin-top:14px"></div><b style="display:block;margin-top:10px;font-size:1.15rem;letter-spacing:.06em">'+g.code+'</b><p>'+g.n+'</p><p class="small" style="color:#6F665A">Kode ini terhubung ke check-in WO — satu QR berlaku untuk satu tamu.</p></div><div class="et-perf"></div><div class="et-body" style="padding-top:14px"><button class="t2-btn t2-sage-btn" id="dlTicket" style="width:100%">⬇&nbsp; Download E-Ticket</button></div></div></div></section>'
/* ===== PENUTUP: foto oval ===== */
+'<section class="t2-sec t2-ivory">'
+t2o("wreath-daun-sage2.webp","floaty","top:16px;left:50%;transform:translateX(-50%);width:170px")
+t2o("merak-teal-sage2.webp","sway","bottom:0;left:-14px;width:126px")
+t2o("merak-pucat-sage2.webp","sway","bottom:0;right:-14px;width:120px",true)
+t2o("cluster-bunga-peach-sage2.webp","breathe","bottom:-10px;left:16%;width:118px")
+t2o("cluster-bunga-peach-sage2.webp","breathe","bottom:-10px;right:16%;width:118px",true)
+t2o("burung-kecil-sage2.webp","terbang-jauh","top:14%;left:0;width:64px")
+t2o("awan-kabut-ivory-sage2.webp","drift","bottom:16%;left:-34px;width:240px;opacity:.8")
+t2o("kelopak-daun-sage2.webp","kelopak-jatuh","top:0;left:26%;width:40px")
+'<div class="t2-reveal" style="position:relative;z-index:2;margin-top:140px"><img class="t2-foto-oval" src="'+coverPhoto+'" style="width:150px;height:200px" alt="Foto oval penutup pasangan '+e.couple+'">'
+'<p class="t2-teks" style="margin-top:22px">Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu kepada kedua mempelai.</p>'
+'<p class="t2-kicker" style="margin-top:22px">Kami yang berbahagia</p>'
+'<h2 class="t2-nama" style="font-size:42px;margin-top:10px">'+inv.groomNick+' &amp; '+inv.brideNick+'</h2>'
+'<p class="t2-teks" style="margin-top:12px">Wassalamu\'alaikum Warahmatullahi Wabarakatuh</p>'
+'</div></section>'
+"</div>"
+'<div class="lightbox" id="invLightbox"><button id="lbClose" aria-label="Tutup foto">✕</button><img id="lbImg" src="'+inv.photo+'" alt="Foto galeri ukuran besar"></div>';
}
/* Motion tema 2: entrance .t2-reveal/.t2-reveal-zoom via IntersectionObserver (root = kolom undangan) */
function initTema2Motion(){
var root=document.getElementById("invRoot");if(!root)return;
if(window.__t2IO){try{window.__t2IO.disconnect()}catch(e){}window.__t2IO=null}
if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){root.querySelectorAll(".t2-reveal,.t2-reveal-zoom").forEach(function(el){el.classList.add("in")});return}
window.__t2IO=new IntersectionObserver(function(entries){entries.forEach(function(en){if(en.isIntersecting){en.target.classList.add("in");window.__t2IO.unobserve(en.target)}})},{root:root,threshold:0.15});
root.querySelectorAll(".t2-reveal,.t2-reveal-zoom").forEach(function(el){window.__t2IO.observe(el)});
}
function openInvitation(e,g){
cleanupInvitationMotion();
state.guest=g;state.clientEventId=state.clientEventId||e.id;state._invTheme=e.invitation.theme;
var inv=e.invitation;if(inv.theme!=="marun"&&inv.theme!=="sage2")inv.theme="marun";var root=document.getElementById("invRoot");root.setAttribute("data-theme",inv.theme);
var isMarun=inv.theme==="marun";var isSage2=inv.theme==="sage2";PKG_ON=isMarun;
var view=document.getElementById("view-invite");view.classList.toggle("has-side",isMarun||isSage2);view.classList.toggle("marun-mode",isMarun);view.classList.toggle("sage2-mode",isSage2);
var side=document.getElementById("invSide");
if(isMarun){side.innerHTML='<img src="'+(window.__BASE__||"./")+'assets/img/img-f71816fcb412.jpg'+'" alt=""><img src="'+(window.__BASE__||"./")+'assets/img/img-25d58ae6895f.webp'+'" alt="" style="position:absolute;left:2%;bottom:3%;top:auto;right:auto;width:24%;height:auto;object-fit:contain"><img src="'+(window.__BASE__||"./")+'assets/img/img-25d58ae6895f.webp'+'" alt="" style="position:absolute;right:2%;bottom:3%;top:auto;left:auto;width:24%;height:auto;object-fit:contain;transform:scaleX(-1)">'
+'<div class="side-in"><p class="side-script">The Wedding Of</p><h2>'+inv.groomNick+' &amp; '+inv.brideNick+'</h2><p style="letter-spacing:.22em;margin-top:12px;font-weight:600">'+dayLabel(inv.akadDate)+'</p><p style="opacity:.85;margin-top:6px">'+inv.venue+'</p></div>'}
else if(isSage2){side.innerHTML='<img src="'+(window.__BASE__||"./")+'assets/img/img-1a2389c85cad.jpg'+'" alt=""><img src="'+(window.__BASE__||"./")+'assets/img/img-c3d2bcc23889.webp'+'" alt="" style="position:absolute;left:2%;bottom:3%;top:auto;right:auto;width:22%;height:auto;object-fit:contain"><img src="'+(window.__BASE__||"./")+'assets/img/img-2195a860c770.webp'+'" alt="" style="position:absolute;right:2%;bottom:3%;top:auto;left:auto;width:20%;height:auto;object-fit:contain">'
+'<div class="side-in"><p class="side-script">The Wedding Of</p><h2>'+inv.groomNick+' &amp; '+inv.brideNick+'</h2><p style="letter-spacing:.22em;margin-top:12px;font-weight:600">'+dayLabel(inv.akadDate)+'</p><p style="opacity:.85;margin-top:6px">'+inv.venue+'</p></div>'}
else{side.innerHTML=""}
var wishes=WISHES[e.id]||[];
var galImgs=(inv.gallery&&inv.gallery.length?inv.gallery.slice():[(window.__BASE__||"./")+"assets/img/img-eb9bdcc41927.jpg",(window.__BASE__||"./")+"assets/img/img-888b68834938.jpg",(window.__BASE__||"./")+"assets/img/img-014962cf24a7.jpg",(window.__BASE__||"./")+"assets/img/img-421120bd728b.jpg",(window.__BASE__||"./")+"assets/img/img-1a331716072d.webp"]);if(galImgs.indexOf(inv.photo)<0)galImgs.push(inv.photo);
var galAlts=["Foto pasangan pertama","Dekorasi acara pernikahan","Pelaminan pernikahan","Venue pernikahan","Foto pasangan kedua","Foto utama pasangan"];
var storyBlocks=inv.story.concat([{y:"",t:"Menuju Pernikahan",d:"Kini kami melangkah ke babak baru — menyempurnakan separuh agama dan membangun keluarga yang sakinah, mawaddah, warahmah. "+dayLabel(inv.akadDate)+"."}]);
if(isSage2){root.innerHTML=tema2HTML(e,g,inv,wishes,galImgs)}else{
root.innerHTML=
/* ===== COVER PREMIUM 03: foto full-bleed bersih, satu layar, scroll terkunci ===== */
'<section class="cover03 cov-lock" id="invCover" data-zone><img class="cover-bg" src="'+(isMarun?(window.__BASE__||"./")+"assets/img/img-f71816fcb412.jpg":(inv.coverPhoto||inv.photo))+'" alt="'+(isMarun?"Lukisan lembah pegunungan berkabut merah muda dengan pagoda, air terjun, dan mawar memenuhi cover undangan":"Foto pasangan "+e.couple+" memenuhi cover undangan")+'">'
+(isMarun?coverOrnsHTML()+gateSceneHTML():scallopHTML())
+'<div class="cover-in">'
+'<p class="cover-kicker">THE WEDDING OF</p>'
+(isMarun?'<span class="cov-frame"><span class="cov-frame-medal" aria-hidden="true">❀</span><span class="cov-frame-clip"><img class="cov-frame-photo" src="'+(inv.coverPhoto||inv.photo)+'" alt="Foto pasangan '+e.couple+' di dalam bingkai lengkung emas pada cover undangan"></span><span class="cov-frame-fl l" aria-hidden="true"><img src="'+(window.__BASE__||"./")+'assets/img/img-b1e5e753dd81.webp'+'" alt=""></span><span class="cov-frame-fl r" aria-hidden="true"><img src="'+(window.__BASE__||"./")+'assets/img/img-b1e5e753dd81.webp'+'" alt=""></span></span>':"")
+'<h1>'+inv.groomNick+' &amp; '+inv.brideNick+'</h1>'
+'<p class="c-date">'+dayLabel(inv.akadDate)+'</p>'
+'<p class="cover-to" style="margin-top:clamp(4px,1.2dvh,10px);font-size:.88rem;opacity:.96">Kepada Yth.<br>Bapak/Ibu/Saudara/i</p>'
+'<p class="guest-name">'+g.n+'</p>'
+'<p class="cover-note" style="font-size:.72rem;opacity:.85;max-width:300px">*Mohon maaf bila terdapat kesalahan penulisan nama &amp; gelar</p>'
+'<button class="open-pill" id="openInvBtn">✉&nbsp; Buka Undangan</button>'
+'</div></section>'
+'<div id="invBody" style="opacity:0">'
/* ===== 1. HERO: perkamen, ukiran samar, burung melintas, foto oval diapit mawar ===== */
+'<section class="inv-sec paper-tex" id="sec-beranda" data-zone>'+engraveHTML("top")+(PKG_ON?"":birdsHTML())
+oImg("ranting-atas.svg","pkg-reveal-kiri","top:-26px;left:-24px;width:47%")
+oImg("ranting-atas.svg","pkg-reveal-kanan","top:-26px;right:-24px;width:47%",true)
+pkgBirds(58,118)+pkgDaun()+oImg("sudut-bunga.svg","pkg-reveal-kiri","top:-14px;left:-18px;width:44%")+oImg("sudut-bunga.svg","pkg-reveal-kanan","top:-14px;right:-18px;width:44%",true)+oImg("sulur-tepi.svg","","left:-26px;top:300px;width:20%",false,"0.14")+oImg("sulur-tepi.svg","","right:-26px;top:300px;width:20%",true,"0.14")+oImg("lampion.svg","gantung","top:52px;right:12px;width:20%")+oImg("awan-kabut.svg","drift","left:-12%;bottom:44px;width:124%;opacity:.5")
+oImg("lanskap-engraving.svg","","left:-25%;bottom:-30px;width:150%;opacity:.35",false,"0.08")
+oImg("cluster-mawar.svg","breathe","left:-44px;bottom:-24px;width:56%")
+oImg("peony.svg","breathe","right:-44px;bottom:-24px;width:52%",true)
+oImg("merak.svg","sway","right:-34px;bottom:8px;width:32%")
+'<div style="position:relative;z-index:1"><p class="script-t rv" data-rv="up" style="font-size:2.05rem;color:var(--iv-rose)">The Wedding Of</p>'
+'<div class="rv" data-rv="zoom" style="margin-top:12px"><span class="oval-frame"><img src="'+(window.__BASE__||"./")+'assets/img/img-26118bee088e.webp'+'" alt="" aria-hidden="true" style="position:absolute;inset:-24px;width:calc(100% + 48px);max-width:none;pointer-events:none">'+roseHTML("l")+roseHTML("r")+'<img class="oval-photo" src="'+(inv.coverPhoto||inv.photo)+'" alt="Foto oval vertikal pasangan '+e.couple+' diapit ornamen mawar"></span></div>'
+'<h2 class="serif rv" data-rv="up" style="color:var(--iv-main);font-size:clamp(1.95rem,8.4vw,2.5rem);line-height:1.12;margin-top:16px;font-weight:600">'+inv.groomNick+'<br><span style="color:var(--iv-accent);font-size:.6em">&amp;</span><br>'+inv.brideNick+'</h2>'
+'<p class="date-dots rv" data-rv="zoom" style="margin-top:10px">'+fmtDots(inv.akadDate)+'</p>'
+'<p class="small rv" data-rv="up" style="color:var(--iv-rose);font-weight:600">'+dayLabel(inv.akadDate)+'</p>'
+'<button class="btn btn-goldgrad rv" data-rv="up" id="saveDateBtn" style="margin-top:12px;font-family:\'Plus Jakarta Sans\',sans-serif">♥&nbsp; SAVE THE DATE</button>'
+'<div><span class="scroll-pill"><i></i>SCROLL</span></div></div></section>'
/* ===== 2. AYAT SUCI: latar marun gelap, medali bunga ===== */
+'<section class="inv-sec dark-sec dark-tex" data-zone>'+engraveHTML()+oImg("lanskap-engraving.svg","","left:-30%;right:-30%;bottom:-12%;width:160%;opacity:.16",false,"0.08")
+oImg("ranting-sakura.svg","pkg-reveal-kiri","top:-16px;left:-22px;width:62%")
+oImg("ranting-sakura.svg","pkg-reveal-kanan","top:-16px;right:-22px;width:62%",true)
+oImg("lampion.svg","gantung","top:44px;left:14px;width:19%")
+oImg("hydrangea.svg","breathe","left:-36px;bottom:-96px;width:34%;opacity:.45")
+oImg("hydrangea.svg","breathe","right:-36px;bottom:-96px;width:34%;opacity:.45",true)
+oImg("awan-kabut.svg","drift","left:-14%;bottom:-38px;width:128%;opacity:.35")
+'<div style="position:relative;z-index:1;padding-bottom:70px">'+medaliHTML()
+'<p class="serif rv" data-rv="up" style="font-style:italic;font-size:1.14rem;line-height:1.8;margin-top:22px">“Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang.”</p>'
+'<b class="rv" data-rv="up" style="color:#E9CF9E;display:block;margin-top:12px;letter-spacing:.12em">— QS. AR-RUM : 21 —</b></div></section>'
/* ===== 3. MEMPELAI: perkamen, ranting menjuntai, merak besar sudut bawah ===== */
+'<section class="inv-sec paper-tex" id="sec-mempelai" data-zone>'+(PKG_ON?"":branchHTML()+peacockBigHTML())
+oImg("ranting-tepi.svg","pkg-reveal-kiri","left:-58px;top:0;width:96px")
+oImg("ranting-tepi.svg","pkg-reveal-kanan","right:-58px;top:0;width:96px",true)
+oImg("pohon-sakura.svg","sway","left:-64px;top:300px;width:58%;opacity:.95",false,"0.1")
+oImg("pohon-sakura.svg","sway","right:-64px;top:300px;width:58%;opacity:.95",true,"0.1")
+oImg("merak-pucat.svg","sway","left:-70px;bottom:120px;width:42%;opacity:.6")
+oImg("kupu-kupu.svg","floaty","right:20px;top:52px;width:70px")
+oImg("cluster-mawar.svg","breathe","left:-40px;bottom:-24px;width:52%")
+oImg("cluster-mawar.svg","breathe","right:-40px;bottom:-24px;width:52%",true)
+'<div style="position:relative;z-index:1"><h3 class="sec-title rv" data-rv="up">Mempelai</h3>'
+'<p class="rv" data-rv="up" style="margin-top:12px">Assalamu\'alaikum Warahmatullahi Wabarakatuh.<br>Dengan memohon rahmat dan ridho Allah SWT, kami bermaksud menyempurnakan separuh agama dan membangun keluarga yang sakinah, mawaddah, warahmah.</p>'
+'<div style="margin-top:30px"><img class="oval-photo plx" data-plx="14" src="'+(inv.groomPhoto||inv.photo)+'" alt="Foto oval mempelai pria '+inv.groom+'">'
+'<h3 class="serif rv" data-rv="left" style="color:var(--iv-main);font-size:1.65rem;margin-top:18px;font-weight:600">'+inv.groom+'</h3>'
+'<p class="small rv" data-rv="left" style="margin-top:6px;color:var(--iv-ink2,#6F665A)">'+inv.groomParents+'</p>'
+(inv.groomIG?'<span class="rv" data-rv="left" style="display:inline-block"><a class="ig-chip" target="_blank" rel="noopener" href="https://instagram.com/'+String(inv.groomIG).replace("@","")+'" aria-label="Instagram '+inv.groomIG+'">'+IG_ICON+'</a><span class="ig-name">'+inv.groomIG+'</span></span>':"")
+'</div>'
+'<div class="serif" style="font-size:2.4rem;color:var(--iv-accent);margin:28px 0 4px">&amp;</div>'
+'<div><img class="oval-photo plx" data-plx="14" src="'+(inv.bridePhoto||inv.photo)+'" alt="Foto oval mempelai wanita '+inv.bride+'">'
+'<h3 class="serif rv" data-rv="right" style="color:var(--iv-main);font-size:1.65rem;margin-top:18px;font-weight:600">'+inv.bride+'</h3>'
+'<p class="small rv" data-rv="right" style="margin-top:6px;color:var(--iv-ink2,#6F665A)">'+inv.brideParents+'</p>'
+(inv.brideIG?'<span class="rv" data-rv="right" style="display:inline-block"><a class="ig-chip" target="_blank" rel="noopener" href="https://instagram.com/'+String(inv.brideIG).replace("@","")+'" aria-label="Instagram '+inv.brideIG+'">'+IG_ICON+'</a><span class="ig-name">'+inv.brideIG+'</span></span>':"")
+'</div>'
+'<img class="pkg-reveal-zoom floaty" src="'+(window.__BASE__||"./")+'assets/img/img-0d0f05562a27.webp'+'" alt="" aria-hidden="true" style="width:110px;display:block;margin:24px auto 0">'
+'<div style="width:190px;margin:26px auto 0;position:relative;height:56px"><span class="rose-side l" style="top:0;left:8px">'+ROSE+'</span><span class="rose-side r" style="top:0;right:8px">'+ROSE+'</span></div>'
+'</div></section>'
/* ===== 4. MENUJU HARI BAHAGIA: latar marun, kartu krem berfoto, angka serif besar ===== */
+'<section class="inv-sec dark-sec dark-tex pin-sec" data-zone>'+engraveHTML()
+oImg("matahari.svg","kilau","top:-30px;left:11%;width:78%",false,"0.06")
+oImg("bangau.svg","terbang-jauh","top:64px;left:0;width:46%")
+oImg("pagoda.svg","sway","left:-46px;top:150px;width:52%",false,"0.11")
+oImg("air-terjun.svg","sway","right:-46px;top:150px;width:52%",true,"0.11")
+'<div class="cd-wrap" style="position:relative;z-index:1">'+oImg("kupu-kupu.svg","floaty","right:2px;top:-16px;width:56px;opacity:.7")+'<h3 class="sec-title rv" data-rv="up">Menuju Hari Bahagia</h3>'
+'<div class="cd-card rv" data-rv="zoom" style="margin-top:20px"><div class="cd-photo-wrap"><img class="cd-photo" src="'+inv.photo+'" alt="Foto landscape pasangan '+e.couple+' di kartu hitung mundur"></div>'
+'<div class="cd-nums rv-group"><span class="cd-chip"><b data-icd="d">–</b><span>HARI</span></span><span class="cd-chip"><b data-icd="h">–</b><span>JAM</span></span><span class="cd-chip"><b data-icd="m">–</b><span>MENIT</span></span><span class="cd-chip"><b data-icd="s">–</b><span>DETIK</span></span></div>'
+'<p style="color:var(--iv-rose);font-weight:600;padding-bottom:4px">'+dayLabel(inv.akadDate)+'</p>'
+'<div style="padding:8px 18px 20px"><button class="btn btn-maroon" id="gcalBtn" style="width:100%;font-family:\'Plus Jakarta Sans\',sans-serif">Simpan ke Google Calendar</button></div></div></div></section>'
/* ===== 5. AKAD & RESEPSI: kartu krem bertumpuk ===== */
+'<section class="inv-sec paper-tex" id="sec-acara" data-zone>'+engraveHTML("top")+oImg("lanskap-engraving.svg","","top:-6px;left:-25%;width:150%;opacity:.30",false,"0.07")
+'<div style="position:relative;z-index:1"><h3 class="sec-title rv" data-rv="up">Akad &amp; Resepsi</h3>'
+'<div class="inv-card rv" data-rv="left"><div class="inv-frame"><h3 class="serif" style="color:var(--iv-main);font-size:1.45rem;font-weight:600">Akad Nikah</h3><div class="event-div"></div><p><b>'+dayLabel(inv.akadDate)+'</b><br>Pukul '+inv.akadTime+' WIB — selesai<br><b>'+inv.venue+'</b><br><span class="small" style="color:#6F665A">'+inv.address+'</span></p><a class="btn btn-maroon btn-sm" style="margin-top:14px;font-family:\'Plus Jakarta Sans\',sans-serif" target="_blank" rel="noopener" href="'+inv.maps+'">Lihat Lokasi</a></div></div>'
+'<div class="inv-card rv" data-rv="right"><div class="inv-frame"><h3 class="serif" style="color:var(--iv-main);font-size:1.45rem;font-weight:600">Resepsi</h3><div class="event-div"></div><p><b>'+dayLabel(inv.resepsiDate)+'</b><br>Pukul '+inv.resepsiTime+' WIB — selesai<br><b>'+inv.venue+'</b><br><span class="small" style="color:#6F665A">'+inv.address+'</span></p><a class="btn btn-maroon btn-sm" style="margin-top:14px;font-family:\'Plus Jakarta Sans\',sans-serif" target="_blank" rel="noopener" href="'+inv.maps+'">Lihat Lokasi</a></div></div>'+peacockColsHTML()+'</div></section>'
/* ===== 6. LIVE STREAMING: kartu melayang di atas ilustrasi air terjun ===== */
+(inv.liveUrl?'<section class="inv-sec paper-tex" data-zone><div class="ls-scene" aria-hidden="true"><img src="'+(window.__BASE__||"./")+'assets/img/img-e96ef09a409b.webp'+'" alt="" style="width:100%;height:100%;object-fit:cover;display:block"></div>'+(PKG_ON?"":peacockBigHTML())+oImg("air-terjun.svg","","right:-24px;bottom:-10px;width:110px;opacity:.85")+oImg("merak.svg","sway","left:-30px;bottom:-8px;width:34%")
+'<div class="ls-card rv" data-rv="zoom"><h3 class="sec-title">Live Streaming</h3><p style="margin-top:8px">Bagi yang berhalangan hadir, saksikan momen bahagia kami secara langsung:</p><a class="btn btn-maroon" style="margin-top:16px;font-family:\'Plus Jakarta Sans\',sans-serif" target="_blank" rel="noopener" href="'+inv.liveUrl+'">▶&nbsp; Tonton Live Streaming</a></div></section>':"")
/* ===== 7. GALERI: latar marun gelap, pola 1 lebar lalu 2 portrait ===== */
+'<section class="inv-sec dark-sec dark-tex" id="sec-galeri" data-zone>'
+oImg("cluster-mawar.svg","breathe","left:-40px;top:-64px;width:30%;opacity:.45")
+oImg("cluster-mawar.svg","breathe","right:-40px;top:-64px;width:30%;opacity:.45",true)
+oImg("kupu-kupu.svg","floaty","right:16px;top:34px;width:60px;opacity:.8")
+oImg("peony.svg","breathe","left:-40px;bottom:-32px;width:54%")
+oImg("peony.svg","breathe","right:-40px;bottom:-32px;width:54%",true)
+'<h3 class="sec-title rv" data-rv="up">Galeri Foto</h3><p class="small rv" data-rv="up" style="margin-top:4px;color:#D8C4A8">Ketuk foto untuk melihat lebih besar.</p><div class="gal03">'
+galImgs.map(function(src,i){var cls=(i%3===0)?"gw":"gp";return '<figure class="'+cls+'"><img src="'+src+'" alt="'+(galAlts[i]||'Foto galeri pasangan')+'" data-lb="'+src+'"></figure>'}).join("")
+'</div></section>'
/* ===== 8. LOVE STORY: kartu krem besar + kartu kecil kanan-kiri di latar marun ===== */
+'<section class="inv-sec dark-sec dark-tex" data-zone>'+engraveHTML()
+oImg("tebing-pinus.svg","sway","left:-52px;top:340px;width:42%;opacity:.6",false,"0.1")
+oImg("perahu.svg","sway","right:-52px;top:340px;width:42%;opacity:.6",true,"0.1")
+oImg("daun-eucalyptus.svg","","right:-44px;top:320px;width:46%;opacity:.9")
+oImg("jembatan.svg","sway","left:-30px;bottom:40px;width:40%")
+oImg("gazebo.svg","sway","right:-30px;bottom:40px;width:40%",true)
+oImg("hydrangea.svg","breathe","left:-36px;bottom:-96px;width:34%;opacity:.45")
+oImg("hydrangea.svg","breathe","right:-36px;bottom:-96px;width:34%;opacity:.45",true)
+oImg("ranting-tepi.svg","","left:-54px;top:10px;width:112px;opacity:.55")
+oImg("ranting-tepi.svg","","right:-54px;top:10px;width:112px;opacity:.55",true)
+'<div style="position:relative;z-index:1"><h3 class="sec-title rv" data-rv="up">Love Story</h3>'
+'<div class="story-big rv" data-rv="zoom" style="margin-top:20px"><img src="'+galImgs[1%galImgs.length]+'" alt="Foto landscape kisah cinta '+e.couple+'">'
+storyBlocks.map(function(s){return '<div class="story-block"><p class="script-t" style="font-size:1.75rem;color:var(--iv-rose)">'+(s.y?s.y+" · ":"")+s.t+'</p><p style="margin-top:5px">'+s.d+"</p></div>"}).join("")
+'<div style="height:18px"></div></div>'
+'</div></section>'
/* ===== 9. AMPLOP DIGITAL: tombol Klik Disini mengembang ===== */
+'<section class="inv-sec paper-tex" data-zone>'+engraveHTML("top")+(PKG_ON?"":peacockBigHTML())+oImg("lanskap-engraving.svg","","left:-25%;bottom:-24px;width:150%;opacity:.22",false,"0.06")+oImg("merak.svg","sway","right:-40px;bottom:-14px;width:42%")
+oImg("ranting-sakura.svg","sway","top:-36px;left:-24px;width:40%")
+oImg("ranting-sakura.svg","sway","top:-36px;right:-24px;width:40%",true)
+oImg("lampion.svg","gantung","top:118px;right:10px;width:17%")
+oImg("peony.svg","breathe","right:-42px;bottom:-72px;width:36%;opacity:.7",true)
+'<div style="position:relative;z-index:1;padding-top:100px"><h3 class="sec-title rv" data-rv="up">Amplop Digital</h3>'
+'<p class="rv" data-rv="up" style="margin-top:8px">Doa restu adalah hadiah terindah. Bila ingin memberi tanda kasih, silakan tekan tombol di bawah ini:</p>'
+'<button class="btn btn-maroon rv" data-rv="zoom" id="giftToggle" style="margin-top:16px;font-family:\'Plus Jakarta Sans\',sans-serif">✉&nbsp; Klik Disini</button>'
+'<div class="amplop-isi" id="giftCards">'
+'<div><div class="bank-card bank"><div class="bc-top"><div class="bc-brand">'+inv.bankName+'<small>KARTU DEBIT · SEHARI GIFT</small></div><span class="bc-wave">)))</span></div><div><div class="bc-chip"></div><p class="bc-num">'+inv.bankNo+'</p><div class="bc-bot"><div><div class="bc-lab">CARD HOLDER</div><div class="bc-name">'+inv.bankHolder+'</div></div><span class="bc-logo">❀</span></div></div></div><button class="btn btn-maroon copy-under copy-num" data-num="'+inv.bankNo+'" style="font-family:\'Plus Jakarta Sans\',sans-serif">⧉&nbsp; Copy No. Rekening '+inv.bankName+'</button></div>'
+'<div><div class="bank-card wallet dana"><div class="bc-top"><div class="bc-brand">'+inv.ewalletName+'<small>E-WALLET · SEHARI GIFT</small></div><span class="bc-wave">)))</span></div><div><div class="bc-chip"></div><p class="bc-num">'+inv.ewalletNo+'</p><div class="bc-bot"><div><div class="bc-lab">ACCOUNT HOLDER</div><div class="bc-name">'+inv.bankHolder+'</div></div><span class="bc-logo">✿</span></div></div></div><button class="btn btn-maroon copy-under copy-num" data-num="'+inv.ewalletNo+'" style="font-family:\'Plus Jakarta Sans\',sans-serif">⧉&nbsp; Copy Nomor '+inv.ewalletName+'</button></div>'
+'<div class="inv-card" style="text-align:center"><b>Kirim Hadiah Fisik</b><p class="small" style="margin-top:6px">Penerima: <b>'+(inv.giftReceiver||inv.bride)+'</b>'+(inv.giftPhone?'<br>No. HP: '+inv.giftPhone:"")+'<br>'+inv.giftAddress+'</p></div>'
+giftConfirmHTML(inv,g,"btn btn-maroon")
+'</div></div></section>'
/* ===== 10. UCAPKAN SESUATU: latar marun, Hadir hijau / Tidak Hadir merah ===== */
+'<section class="inv-sec dark-sec dark-tex" id="sec-rsvp" data-zone>'
+oImg("cluster-mawar.svg","breathe","left:50%;margin-left:-22%;top:-140px;width:44%;opacity:.35")
+oImg("sulur-tepi.svg","","left:-22px;top:120px;width:26%")
+oImg("sulur-tepi.svg","","right:-22px;top:120px;width:26%",true)
+oImg("hydrangea.svg","breathe","left:-36px;bottom:-96px;width:34%;opacity:.45")
+oImg("cluster-mawar.svg","breathe","right:-40px;bottom:-30px;width:54%",true)
+'<h3 class="sec-title rv" data-rv="up">Ucapkan Sesuatu</h3>'
+'<div class="inv-card rv" data-rv="up" style="text-align:left;margin-top:18px"><label class="fl">Nama</label><input type="text" id="wishName" value="'+g.n+'"><label class="fl">Ucapan</label><textarea id="wishMsg" placeholder="Selamat untuk kedua mempelai…"></textarea><label class="fl">Konfirmasi kehadiran</label><div class="rsvp-toggle"><button type="button" id="rsvpYes" class="sel-yes">✓ Hadir</button><button type="button" id="rsvpNo">✕ Tidak Hadir</button></div><select id="wishRsvp" style="display:none"><option>Hadir</option><option>Belum Pasti</option><option>Tidak Hadir</option></select><label class="fl">Jumlah tamu yang hadir</label><select id="wishCount"><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option></select><button class="btn btn-goldgrad" style="margin-top:14px;width:100%;font-family:\'Plus Jakarta Sans\',sans-serif" id="wishSend">Kirim Ucapan</button></div>'
+'<div id="wishList" class="wishes-wall" style="text-align:left">'+wishes.map(function(w){return '<div class="inv-card wish-card" style="margin-top:10px"><b>'+w.n+'</b> <span class="badge">'+w.r+(w.c?" · "+w.c+" tamu":"")+'</span><p class="small" style="margin-top:4px">'+w.m+"</p></div>"}).join("")+"</div></section>"
/* ===== 11. E-TICKET QR PERSONAL ===== */
+'<section class="inv-sec paper-tex" id="sec-eticket" data-zone>'+(PKG_ON?"":secFlorals())+oImg("ranting-atas.svg","pkg-reveal-kiri","top:-26px;left:-24px;width:47%")+oImg("ranting-atas.svg","pkg-reveal-kanan","top:-26px;right:-24px;width:47%",true)+oImg("cluster-mawar.svg","breathe","left:-42px;bottom:-22px;width:50%")+oImg("cluster-mawar.svg","breathe","right:-42px;bottom:-22px;width:50%",true)+'<h3 class="sec-title rv" data-rv="up" style="font-family:\'Cormorant Garamond\',serif;font-size:1.6rem">E-Ticket Kehadiran</h3><p class="small rv" data-rv="up" style="margin:8px 0 14px;color:#6F665A">Tunjukkan QR ini di meja penerima tamu saat tiba di venue.</p><div class="eticket rv" data-rv="zoom"><div class="et-head"><span style="letter-spacing:.22em;font-size:.7rem;font-weight:800;color:#E9CF9E">SEHARI ORGANIZE · E-TICKET</span><div class="serif" style="font-size:1.3rem;margin-top:4px;font-weight:600">'+inv.groomNick+' &amp; '+inv.brideNick+'</div><div class="small" style="opacity:.85">'+dayLabel(inv.akadDate)+' · '+inv.venue+'</div></div><div class="et-body"><span class="et-badge '+(g.vip?"vip":"reg")+'">'+(g.vip?"★ VIP GUEST":"REGULER")+'</span><div class="qrbox" id="invGuestQr" style="border:1px solid #ddd;margin-top:14px"></div><b style="display:block;margin-top:10px;font-size:1.15rem;letter-spacing:.06em">'+g.code+'</b><p>'+g.n+'</p><p class="small" style="color:#6F665A">Kode ini terhubung ke check-in WO — satu QR berlaku untuk satu tamu.</p></div><div class="et-perf"></div><div class="et-body" style="padding-top:14px"><button class="btn btn-maroon" id="dlTicket" style="width:100%;font-family:\'Plus Jakarta Sans\',sans-serif">⬇&nbsp; Download E-Ticket</button></div></div></section>'
/* ===== 12. PENUTUP: perkamen, foto oval, dua merak berhadapan, rumpun mawar ===== */
+'<section class="inv-sec paper-tex" data-zone>'+engraveHTML()
+oImg("ranting-atas.svg","pkg-reveal-kiri","top:-26px;left:-24px;width:47%")
+oImg("ranting-atas.svg","pkg-reveal-kanan","top:-26px;right:-24px;width:47%",true)
+pkgBirds(50,110)+oImg("sudut-bunga.svg","sway","top:-14px;left:-18px;width:56%")+oImg("sudut-bunga.svg","sway","top:-14px;right:-18px;width:56%",true)+oImg("lampion.svg","gantung","top:48px;left:16px;width:20%")+oImg("awan-kabut.svg","drift","left:-14%;bottom:44px;width:128%")
+oImg("cluster-mawar.svg","breathe","left:-46px;bottom:-26px;width:54%")
+oImg("cluster-mawar.svg","breathe","right:-46px;bottom:-26px;width:54%",true)
+oImg("merak.svg","sway","left:-30px;bottom:-6px;width:34%")
+oImg("merak.svg","sway","right:-30px;bottom:-6px;width:34%",true)
+'<div style="position:relative;z-index:1"><div style="position:relative;width:min(200px,58vw);margin:0 auto"><img src="'+(window.__BASE__||"./")+'assets/img/img-26118bee088e.webp'+'" alt="" aria-hidden="true" style="width:100%;display:block"><img class="oval-photo close-photo" src="'+(inv.coverPhoto||inv.photo)+'" alt="Foto oval penutup '+e.couple+'" style="position:absolute;inset:12% 16%;width:68%;height:76%;margin:0"></div>'
+'<p class="rv" data-rv="up" style="margin-top:16px">Merupakan suatu kehormatan dan kebahagiaan bagi kami beserta keluarga apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.<br><br>Terima kasih atas segala doa dan restu yang diberikan.<br><br>Wassalamu\'alaikum Warahmatullahi Wabarakatuh.</p>'
+'<p class="rv" data-rv="up" style="margin-top:14px;font-size:.92rem;letter-spacing:.06em">Kami yang berbahagia,</p>'
+'<p class="serif rv" data-rv="zoom" style="font-size:2rem;margin-top:4px;color:var(--iv-main);font-weight:600">'+inv.groomNick+' &amp; '+inv.brideNick+'</p>'
+'<p class="small rv" data-rv="up" style="color:#6F665A;margin-top:6px">Beserta keluarga besar kedua mempelai</p>'
+merakPairHTML()
+'<div style="width:210px;margin:4px auto 0;position:relative;height:50px"><span class="rose-side l" style="top:0;left:16px">'+ROSE+'</span><span class="rose-side" style="top:2px;left:50%;margin-left:-28px">'+ROSE+'</span><span class="rose-side r" style="top:0;right:16px">'+ROSE+'</span></div>'
+'</div></section>'
+"</div>"
+'<div class="lightbox" id="invLightbox"><button id="lbClose" aria-label="Tutup foto">✕</button><img id="lbImg" src="'+inv.photo+'" alt="Foto galeri ukuran besar"></div>';
}
var q0=document.getElementById("invGuestQr");if(q0&&window.QRCode)new QRCode(q0,{text:g.code+"|"+e.id,width:150,height:150});
var mb=document.getElementById("musicBtn");mb.classList.remove("show");mb.style.background="";mb.classList.toggle("vinyl-mode",isMarun);mb.classList.toggle("vinyl-t2",isSage2);if(typeof stopInvitationMusic==="function")stopInvitationMusic();window.__invMusicId=musicTrack(inv.musicId).id;window.__invMusicTitle=musicTrack(inv.musicId).title;window.__invMusicUrl="";window.__invMusicName=window.__invMusicTitle;var ia=document.getElementById("invAudio");if(ia){var tf=musicTrack(inv.musicId).file;if(ia.getAttribute("src")!==tf){ia.src=tf;ia.load()}}if(typeof prepMusicBlob==="function")prepMusicBlob(tf); /* unduh utuh jadi Blob sejak cover tampil — jalur anti-bisu di HP, lihat mesin musik di bawah */
var amb=document.getElementById("invAmbient");if(amb)amb.style.backgroundImage="url('"+(isMarun?(window.__BASE__||"./")+"assets/img/img-f71816fcb412.jpg":isSage2?(window.__BASE__||"./")+"assets/img/img-1a2389c85cad.jpg":inv.photo)+"')";
show("view-invite");
root.style.overflowY="hidden";root.scrollTop=0;
document.body.style.overflow="hidden"; /* cover terkunci — tidak bisa scroll sebelum dibuka */
window.scrollTo(0,0);
startCountdown(e);
/* Preload asset transisi + hero: tombol Buka aktif setelah gambar kunci siap (maks 2,5 dtk) */
(function(){var btn=document.getElementById("openInvBtn");if(!btn)return;btn.disabled=true;btn.style.opacity=".55";
var urls=isSage2?[(window.__BASE__||"./")+"assets/img/img-1a2389c85cad.jpg",(window.__BASE__||"./")+"assets/img/img-7ff00a830dca.webp",(window.__BASE__||"./")+"assets/img/img-23f6bd34eedf.webp",(window.__BASE__||"./")+"assets/img/img-c3d2bcc23889.webp",(window.__BASE__||"./")+"assets/img/img-f787f72860ab.webp",(window.__BASE__||"./")+"assets/img/img-cfebac34c003.webp",(window.__BASE__||"./")+"assets/img/img-ad1ecd4579ea.webp",(window.__BASE__||"./")+"assets/img/img-c97b27f243b9.webp",(window.__BASE__||"./")+"assets/img/img-1f068689fec5.webp"]:[(window.__BASE__||"./")+"assets/img/img-f71816fcb412.jpg",(window.__BASE__||"./")+"assets/img/img-b3c6ea46e9cb.webp",(window.__BASE__||"./")+"assets/img/img-f31d047ba7ef.webp",(window.__BASE__||"./")+"assets/img/img-25d58ae6895f.webp",(window.__BASE__||"./")+"assets/img/img-b1e5e753dd81.webp",(window.__BASE__||"./")+"assets/img/img-26118bee088e.webp",(window.__BASE__||"./")+"assets/img/img-b7391d6f64cb.webp",(window.__BASE__||"./")+"assets/img/img-e2526c8ed952.webp",(window.__BASE__||"./")+"assets/img/img-d4d5964a3f82.webp",(window.__BASE__||"./")+"assets/img/img-313e736298f7.webp"];
var done=0;function ready(){btn.disabled=false;btn.style.opacity=""}
urls.forEach(function(u){var im=new Image();var called=false;function fin(){if(called)return;called=true;if(++done>=urls.length)ready()}im.onload=fin;im.onerror=fin;im.src=u;if(im.decode)im.decode().then(fin).catch(function(){})});
setTimeout(ready,2500);
})();
/* Cover intro */
if(window.gsap&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches){
gsap.registerPlugin(ScrollTrigger);
var ctl=gsap.timeline({defaults:{ease:"power3.out",duration:0.85}});
ctl.from("#invCover .cover-in > *",{y:30,opacity:0,stagger:0.09});
}
document.getElementById("openInvBtn").addEventListener("click",function(){
/* Musik WAJIB dimulai sinkron di baris pertama handler klik ini. Izin putar browser
   (transient activation) hangus bila play() baru dipanggil setelah animasi gerbang
   selesai (~3,5 detik) — itulah akar lagu bisu di HP. Jangan pindahkan ke finishOpen. */
if(typeof startInvitationMusic==="function")startInvitationMusic();
var cover=document.getElementById("invCover");
var bodyEl=document.getElementById("invBody");
this.disabled=true;
function finishOpen(){
cover.style.display="none";bodyEl.style.opacity="";bodyEl.style.transition="";document.body.style.overflow="";root.style.overflowY="auto";root.scrollTop=0;window.scrollTo(0,0);
initInvitationMotion();initPkgMotion();if(isSage2)initTema2Motion();
if(window.ScrollTrigger)setTimeout(function(){ScrollTrigger.refresh()},350);
var mb2=document.getElementById("musicBtn");mb2.classList.add("show");mb2.style.opacity="0";mb2.style.transition="opacity .8s ease";requestAnimationFrame(function(){requestAnimationFrame(function(){mb2.style.opacity="1"})});
var iaF=document.getElementById("invAudio");if(iaF&&iaF.paused&&!window.__musicBlocked&&typeof startInvitationMusic==="function")startInvitationMusic(); /* cadangan bila putar sinkron saat klik belum jalan; jalur utama sudah diputar di handler klik */
}
var reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
var gate=document.getElementById("gateScene");
if(reduce){bodyEl.style.opacity="1";cover.style.transition="opacity .38s ease";cover.style.opacity="0";setTimeout(function(){cover.style.opacity="";cover.style.transition="";finishOpen()},400);return}
if(isSage2){
/* Ciri tema 2: TANPA gerbang — cover hilang cepat (.45 dtk), hero yang sudah
   ter-render di bawahnya masuk blur+fade lalu perlahan menajam (1,8 dtk). */
var hero2=root.querySelector(".t2-hero");
bodyEl.style.transition="opacity .3s ease";bodyEl.style.opacity="1";
requestAnimationFrame(function(){requestAnimationFrame(function(){if(hero2)hero2.classList.add("tajam")})});
cover.classList.add("t2-hilang");
setTimeout(finishOpen,540);
return}
if(window.gsap&&isMarun&&gate){
/* Satu gerakan berkesinambungan: isi cover memudar -> adegan gerbang memudar masuk,
   daun gerbang membuka + latar zoom -> CROSSFADE tumpang tindih: seluruh adegan gerbang
   (di dalam cover) opacity 1->0 SELAGI hero (#invBody) opacity 0->1 di bawahnya,
   dimulai di detik 2,1 — sebelum zoom latar 2,6 dtk benar-benar berhenti — selama
   1,45 dtk. Cover baru display:none SETELAH opacity-nya 0 (finishOpen). */
var otl=gsap.timeline({defaults:{ease:"power2.inOut"}});
otl.to("#invCover .cover-in, #invCover .cov-orn",{opacity:0,y:-18,duration:.5,ease:"power2.in"},0)
.call(function(){gate.classList.add("tampil");requestAnimationFrame(function(){requestAnimationFrame(function(){gate.classList.add("open")})})},null,.45)
.to(cover,{opacity:0,duration:1.45,ease:"power1.inOut"},2.1)
.to(bodyEl,{opacity:1,duration:1.45,ease:"power1.inOut",onComplete:finishOpen},2.1);
}else if(window.gsap){
gsap.timeline({onComplete:finishOpen})
.to("#invCover .cover-in",{y:-30,opacity:0,duration:.45,ease:"power2.in"})
.to(cover,{opacity:0,duration:1.25,ease:"power1.inOut"},"-=0.05")
.to(bodyEl,{opacity:1,duration:1.25,ease:"power1.inOut"},"<");
}else{
/* Fallback CSS murni: fase yang sama digerakkan transisi CSS (kelas .css-anim),
   crossfade cover+gerbang keluar / hero masuk mulai sebelum zoom latar berhenti. */
cover.classList.add("css-anim");
cover.classList.add("lepas");
setTimeout(function(){if(gate){gate.classList.add("tampil");requestAnimationFrame(function(){requestAnimationFrame(function(){gate.classList.add("open")})})}},480);
setTimeout(function(){if(gate)gate.classList.add("done");bodyEl.style.transition="opacity 1.45s ease";bodyEl.style.opacity="1";cover.classList.add("fadeout")},2100);
setTimeout(function(){finishOpen()},3650);
}
});
document.getElementById("saveDateBtn").addEventListener("click",function(){saveTheDateICS(e,inv)});
var gcb=document.getElementById("gcalBtn");if(gcb)gcb.addEventListener("click",function(){saveTheDateICS(e,inv)});
var dtb=document.getElementById("dlTicket");if(dtb)dtb.addEventListener("click",function(){downloadTicket(e,g,inv)});
var gt=document.getElementById("giftToggle");if(gt)gt.addEventListener("click",function(){var gc=document.getElementById("giftCards");var open=gc.classList.toggle("open");gt.innerHTML=open?"✉&nbsp; Sembunyikan Amplop":(isSage2?"✉&nbsp; Buka Amplop":"✉&nbsp; Klik Disini");if(open&&window.gsap&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches)gsap.from(gc.children,{opacity:0,y:26,stagger:0.12,duration:0.6,ease:"power3.out"});if(open&&window.ScrollTrigger)setTimeout(function(){ScrollTrigger.refresh()},120);toast(open?"Amplop digital dibuka":"Amplop digital ditutup")});
var ry=document.getElementById("rsvpYes"),rn=document.getElementById("rsvpNo"),rs=document.getElementById("wishRsvp");
if(ry&&rn&&rs){ry.addEventListener("click",function(){rs.value="Hadir";ry.classList.add("sel-yes");rn.classList.remove("sel-no")});rn.addEventListener("click",function(){rs.value="Tidak Hadir";rn.classList.add("sel-no");ry.classList.remove("sel-yes");var wc=document.getElementById("wishCount");if(wc)wc.value="1"})}
var invBackBtn=document.getElementById("invBack");if(invBackBtn)invBackBtn.addEventListener("click",function(){cleanupInvitationMotion();stopInvitationMusic();document.body.style.overflow="";root.style.overflowY="auto";document.getElementById("musicBtn").classList.remove("show");document.getElementById("musicBtn").classList.remove("vinyl-mode");document.getElementById("musicBtn").classList.remove("vinyl-t2");var v2=document.getElementById("view-invite");v2.classList.remove("has-side");v2.classList.remove("marun-mode");v2.classList.remove("sage2-mode");show("view-client")});
root.querySelectorAll(".copy-num").forEach(function(b){b.addEventListener("click",function(){if(navigator.clipboard)navigator.clipboard.writeText(b.getAttribute("data-num"));toast("Nomor disalin: "+b.getAttribute("data-num"))})});
root.querySelectorAll("[data-lb]").forEach(function(img){img.addEventListener("click",function(){var lb=document.getElementById("invLightbox");document.getElementById("lbImg").src=img.getAttribute("data-lb");lb.classList.add("open")})});
document.getElementById("lbClose").addEventListener("click",function(){document.getElementById("invLightbox").classList.remove("open")});
document.getElementById("invLightbox").addEventListener("click",function(ev2){if(ev2.target===this)this.classList.remove("open")});
document.getElementById("wishSend").addEventListener("click",function(){
var n=esc(document.getElementById("wishName").value.trim()||g.n);var m=esc(document.getElementById("wishMsg").value.trim());var r=document.getElementById("wishRsvp").value;var cnt=document.getElementById("wishCount")?document.getElementById("wishCount").value:"1";if(!m){toast("Tulis ucapannya dulu ya");return}
if(!WISHES[e.id])WISHES[e.id]=[];WISHES[e.id].unshift({n:n,m:m,r:r,c:cnt,t:nowLabel()});g.rsvp=r;
var wl=document.getElementById("wishList");var card=document.createElement("div");card.className="inv-card wish-card";card.style.marginTop="10px";card.innerHTML="<b>"+n+'</b> <span class="badge">'+r+" · "+cnt+" tamu</span><p class=\"small\" style=\"margin-top:4px\">"+m+"</p>";wl.insertBefore(card,wl.firstChild);
if(window.gsap&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches)gsap.from(card,{opacity:0,y:26,duration:0.7,ease:"power3.out"});
toast("Ucapan & RSVP terkirim — tercatat di planner client & Admin");if(state.clientEventId===e.id)renderClientPages()});
var giftSendBtn=document.getElementById("giftSend");if(giftSendBtn)giftSendBtn.addEventListener("click",function(){
var gn=esc(document.getElementById("giftName").value.trim()||g.n);var via=document.getElementById("giftVia").value;var raw=document.getElementById("giftAmt").value.trim();
var amt=parseInt(raw.replace(/[^0-9]/g,""),10)||0;var isKado=via==="Kado Fisik";
if(!isKado&&!amt){toast("Isi nominal gift dulu ya");return}
if(isKado&&!raw){toast("Isi keterangan kadonya dulu ya");return}
if(!GIFTS[e.id])GIFTS[e.id]=[];GIFTS[e.id].unshift({n:gn,via:via,a:isKado?0:amt,item:isKado?esc(raw):"",t:nowLabel(),status:"Diterima"});
var gd=document.getElementById("giftDone");if(gd)gd.style.display="block";giftSendBtn.disabled=true;giftSendBtn.textContent="Gift Tercatat ✓";
if(window.__persistSehari)window.__persistSehari();
toast("Gift tercatat — terima kasih, "+gn);if(state.clientEventId===e.id)renderClientPages()});
}

/* Musik: 3 lagu pilihan sebagai file MP3 lokal (HTMLAudio) — tanpa YouTube, tanpa WebAudio.
   Mesin putar berlapis supaya lagu tidak bisu lagi di HP:
   1) Sejak cover tampil, file lagu diunduh utuh via fetch menjadi Blob URL. Blob kebal
      masalah range-request (penyebab klasik MP3 menolak berputar di iOS/Safari & webview
      aplikasi walau di Chrome desktop normal) karena file sudah utuh di memori.
   2) Klik "Buka Undangan" tetap memanggil play() sinkron di handler klik (izin gestur).
   3) Bila play() ditolak, file error/stall, atau posisi putar tidak bergerak (watchdog),
      pemutar otomatis pindah ke Blob URL dan mencoba lagi.
   4) Bila masih terblokir kebijakan browser, ketukan pertama di mana pun pada undangan
      mencoba memutar lagi; tombol piringan berdenyut sebagai penanda. */
var invAudio=document.getElementById("invAudio");
var __musicWanted=false,__blobUrl=null,__blobFor="",__blobWait=null,__onBlob=false,__watchT=null;
function setVinyl(on){var mb=document.getElementById("musicBtn");if(!mb)return;var gl=mb.querySelector(".music-glyph");if(gl)gl.textContent=on?"\u275A\u275A":"\u266A";else mb.textContent=on?"\u275A\u275A":"\u266A";mb.classList.toggle("spinning",!!on)}
function prepMusicBlob(file){
if(!file||!window.fetch||!window.URL||!URL.createObjectURL)return null;
if(__blobFor===file&&(__blobUrl||__blobWait))return __blobWait;
if(__blobUrl){try{URL.revokeObjectURL(__blobUrl)}catch(e){}}
__blobFor=file;__blobUrl=null;__onBlob=false;
__blobWait=fetch(file).then(function(r){if(!r.ok)throw new Error("http "+r.status);return r.blob()}).then(function(b){__blobUrl=URL.createObjectURL(b);return __blobUrl}).catch(function(){__blobWait=null;return null});
return __blobWait}
function musicSrc(file){return (__blobFor===file&&__blobUrl)?__blobUrl:file}
function markMusicBlocked(){window.__musicBlocked=true;var mb=document.getElementById("musicBtn");if(mb)mb.classList.add("need-tap")}
function playNow(){invAudio.loop=true;invAudio.muted=false;invAudio.volume=1;var pr=null;try{pr=invAudio.play()}catch(e){}if(pr&&pr.catch)pr.catch(function(){if(__onBlob){markMusicBlocked()}else{fallbackToBlob(true)}});armWatchdog();return pr}
function armWatchdog(){if(__watchT)clearTimeout(__watchT);__watchT=setTimeout(function(){if(!__musicWanted||!invAudio)return;if(invAudio.paused){if(!__onBlob&&__blobUrl)fallbackToBlob(true);else playNow()}else if(!__onBlob&&__blobUrl&&invAudio.readyState<3&&invAudio.currentTime===0){fallbackToBlob(true)}},2800)}
function fallbackToBlob(replay){var w=prepMusicBlob(musicTrack(window.__invMusicId).file);if(!w){markMusicBlocked();return}w.then(function(u){if(!u){if(__musicWanted)markMusicBlocked();return}if(!__musicWanted||!invAudio||__onBlob)return;__onBlob=true;try{invAudio.src=u;invAudio.load()}catch(e){}if(replay)playNow()})}
function startInvitationMusic(){var tr=musicTrack(window.__invMusicId);if(!invAudio){state.music=false;setVinyl(false);return null}__musicWanted=true;window.__musicBlocked=false;prepMusicBlob(tr.file);var want=musicSrc(tr.file);try{if(invAudio.getAttribute("src")!==want){invAudio.src=want;__onBlob=(want!==tr.file);invAudio.load()}}catch(e){}return playNow()}
function pauseInvitationMusic(){__musicWanted=false;if(__watchT)clearTimeout(__watchT);if(invAudio){try{invAudio.pause()}catch(e){}}state.music=false;setVinyl(false)}
function stopInvitationMusic(){pauseInvitationMusic();if(invAudio){try{invAudio.currentTime=0}catch(e){}}}
function stopCustomMusic(){stopInvitationMusic()}
if(invAudio){
invAudio.addEventListener("play",function(){state.music=true;setVinyl(true);window.__musicBlocked=false;var mb=document.getElementById("musicBtn");if(mb)mb.classList.remove("need-tap")});
invAudio.addEventListener("pause",function(){state.music=false;setVinyl(false)});
invAudio.addEventListener("error",function(){if(__musicWanted&&!__onBlob){fallbackToBlob(true);return}state.music=false;setVinyl(false)});
invAudio.addEventListener("stalled",function(){if(__musicWanted&&!__onBlob)fallbackToBlob(true)});
document.addEventListener("pointerdown",function(ev){if(!__musicWanted||!invAudio||!invAudio.paused)return;if(ev.target&&ev.target.closest&&ev.target.closest("#musicBtn,#invBack"))return;startInvitationMusic()},true);
}
document.getElementById("musicBtn").addEventListener("click",function(){
if(state.music){pauseInvitationMusic()}else{startInvitationMusic()}
});
