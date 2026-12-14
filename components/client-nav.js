/* Komponen bersama — nav planner desktop + sidebar kanan mobile (menu sisa tab bar) */
(function(){var el=document.getElementById("cmp-client-nav");if(!el)return;el.outerHTML=("<nav class=\"client-nav\" id=\"clientNav\" aria-label=\"Menu planner\">"
+"<button data-cp=\"beranda\" class=\"active\">Beranda</button><button data-cp=\"administrasi\">Administrasi</button><button data-cp=\"seserahan\">Seserahan</button><button data-cp=\"budget\">Budget</button><button data-cp=\"alur\">Alur Pernikahan</button><button data-cp=\"rundownc\">Rundown</button><button data-cp=\"undangan\">Undangan Digital</button><button data-cp=\"ucapan\">Ucapan &amp; RSVP</button></nav>"
+"<div class=\"drawer-scrim\" id=\"clientScrim\"></div>"
+"<aside class=\"mobile-drawer\" id=\"clientDrawer\" aria-hidden=\"true\" aria-label=\"Menu planner lainnya\">"
+"<div class=\"drawer-head\"><img src=\"@@BASE@@assets/img/img-fe5f768cc5dc.jpg\" alt=\"Logo Sehari\"><div><b>SEHARI ORGANIZE</b><span>WEDDING PLANNER</span></div><button class=\"drawer-close\" id=\"clientDrawerClose\" aria-label=\"Tutup menu\">\u2715</button></div>"
+"<div class=\"side-label\" style=\"padding-left:6px\">MENU LAINNYA</div>"
+"<nav class=\"drawer-nav\" id=\"clientDrawerMenus\">"
+"<button data-cp=\"administrasi\">Administrasi</button><button data-cp=\"seserahan\">Seserahan</button><button data-cp=\"alur\">Alur Pernikahan</button><button data-cp=\"rundownc\">Rundown</button><button data-cp=\"ucapan\">Ucapan &amp; RSVP</button></nav>"
+"<div class=\"drawer-foot\"><button id=\"clientLogout\">\u21a9 Keluar</button></div></aside>").replace(/@@BASE@@/g,window.__BASE__||"./");})();
