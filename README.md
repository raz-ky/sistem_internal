# Sistem Internal Sehari Organize — Paket HTML Multipage

Prototype Sistem Internal WO Sehari Organize, setiap halaman dipisah file HTML-nya.
Komponen bersama (sidebar, header/topbar, bottom tab bar + drawer, header/nav client)
berada di folder `components/` dan dimuat semua halaman lewat placeholder —
tidak ditulis ulang per halaman. CSS/JS/gambar/audio di folder `assets/`.

## Cara menjalankan

**Wajib lewat server lokal atau hosting** (komponen + routing folder tidak jalan dari `file://`):

```bash
cd sistem-internal-sehari-organize-zip
python3 -m http.server 8000
# buka http://localhost:8000
```

Atau unggah seluruh isi folder ini ke hosting statis (Netlify, Vercel, GitHub Pages,
hosting biasa) lalu buka domainnya. Library chart/animasi/QR dimuat dari CDN,
jadi butuh internet untuk fitur tersebut (grafik punya fallback canvas bila CDN gagal).

## Struktur halaman

```
index.html                  Panel masuk PIN Owner/Admin/Crew/Scan
owner/ringkasan.html        Ringkasan seluruh menu (kartu)
owner/acara.html            Progres tiap client (read-only)
owner/lead.html             Lead konsultasi
owner/persetujuan.html      Persetujuan
owner/laporan.html          Laporan keuangan + chart
owner/crew.html             Kelola crew + PIN per crew
admin/ringkasan.html        Ringkasan seluruh menu (kartu)
admin/lead.html             Lead konsultasi (tambah/edit)
admin/acara.html            Kelola acara (edit/hapus, Buat Akses Client)
admin/rundown.html          Rundown (edit/hapus per item)
admin/hari-h.html           Mode Hari H
admin/galeri.html           Kelola galeri landing page
admin/layanan.html          Kelola layanan/paket landing page
admin/pesan-konsultasi.html Pesan konsultasi client
admin/form-konsultasi.html  Edit formulir konsultasi + pratinjau
crew/tugas.html             Tugas crew (masuk pakai PIN pribadi)
crew/rundown.html           Rundown crew
scan/index.html             Scan QR tamu (tanpa tab bar/hamburger)
planner/<slug>/index.html   Wedding planner client (URL per pasangan)
planner/<slug>/ucapan-rsvp.html  Ucapan & RSVP tamu per client
undangan/<slug>/index.html  Undangan digital tamu
undangan/<slug>/<nama-tamu>  Link pendek per tamu (rewrite vercel.json)
components/                 sidebar.js, header.js, tabbar.js, client-header.js, client-nav.js
assets/css/app.css          Seluruh CSS
assets/js/app.js            Logika aplikasi + data contoh
assets/js/router.js         Sesi peran, persistensi data, boot per halaman
assets/js/scan.js           Scan QR
assets/img/                 Gambar ornamen, foto, logo
assets/audio/               3 lagu MP3 undangan
```

## URL client (bersih, singkat, sesuai nama pasangan)

| Client | Wedding Planner | Undangan Tamu |
|---|---|---|
| Ivano & Dewi | `planner/ivano-dewi/` | `undangan/ivano-dewi/budi-santoso` |
| Ricky & Dini | `planner/ricky-dini/` | `undangan/ricky-dini/nama-tamu` |
| Budi & Mariani | `planner/budi-mariani/` | `undangan/budi-mariani/nama-tamu` |
| Beni & Putri | `planner/beni-putri/` | `undangan/beni-putri/nama-tamu` |
| Fadzlur & Monica | `planner/fadzlur-monica/` | `undangan/fadzlur-monica/nama-tamu` |

Di Admin → Acara → **Buat Akses Client**, link `planner/<slug-pasangan>/` + PIN client
6 digit tampil siap disalin/dikirim via WhatsApp. Di portal client, daftar tamu
menghasilkan link pendek `undangan/<slug-pasangan>/<slug-nama-tamu>` per tamu (sapaan Bapak/Ibu dibuang dari slug). Ucapan dan RSVP yang tamu kirim dari undangan masuk ke halaman **Ucapan & RSVP** planner client (`planner/<slug>/ucapan-rsvp.html`, menu di hamburger mobile/nav desktop), dengan card Ucapan Tamu dan card RSVP terpisah. File `vercel.json` di root berisi rewrite `undangan/:couple/:guest` ke halaman undangan pasangan tersebut; di hosting lain buat aturan rewrite yang setara. Format lama `?to=&code=` tetap diterima.

## PIN demo

| Peran | PIN |
|---|---|
| Owner | 1111 |
| Admin | 2222 |
| Scan Tamu | 4444 |
| Crew Sinta (PIC Acara) | 5101 |
| Crew Raka | 5102 |
| Crew Putri | 5103 |
| Crew Dimas | 5104 |
| Crew Bima | 5105 |
| Client | dibuat Admin lewat Buat Akses Client (6 digit, per acara) |

Sesi peran tersimpan di `sessionStorage`, jadi pindah halaman tidak login ulang;
tombol Keluar menghapus sesi. Data contoh dan hasil CRUD tersimpan di
`localStorage` browser yang sama (`sehari-data-v1`) dan dipakai bersama antar halaman.
Untuk mengembalikan data ke awal: hapus localStorage situs ini di browser.

## Catatan prototype (jujur)

- Ini prototype statis: PIN masih PIN demo di sisi client dan data hanya tersimpan
  di browser ini. Jangan pakai untuk data operasional asli sebelum ada backend +
  database (skema final: landing page + sistem internal satu database).
- Perubahan Galeri/Layanan/Form Konsultasi di Sistem Internal belum tersinkron ke
  landing page sampai integrasi database itu dibuat.
- Undangan digital 2 tema: Tema 1 Lembah Marun (gerbang) dan Tema 2 Sage Toile
  (blur-fade), dipilih client di editor undangan; musik 3 MP3 pilihan client.
