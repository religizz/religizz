/* HEADER BERSAMA RELIGIZZ — SATU SUMBER, SEMUA HALAMAN SAMA.
   Perintah permanen Fariz 2026-12-28: header + tombol semua halaman Religizz
   harus sama persis, termasuk halaman baru. Halaman baru WAJIB memuat file ini:
   <script src="ikon.js?v=20261228audit1"></script>,
   <script src="akun-bersama.js?v=20261228audit1"></script>, lalu
   <script src="header-bersama.js?v=20261228audit1" defer></script> sebelum </body>,
   dengan struktur <header><div class="logo"><a href="./">…</a></div><nav></nav><div class="hdr-aksi"></div></header>
   Navigasi (kesepakatan Fariz 2026-12-28): logo klik = Beranda; header HP
   🔔 🌙 👤 (tema di antara Notifikasi dan Akun; Kiblat hanya di tombol
   mengambang); desktop: menu header jadi SATU hamburger paling kanan
   sejajar 🔔 🌙 👤 ⚙️ (klik = daftar menu lengkap; Fariz 2026-12-28);
   menu bawah HP: Quran, Sholat, Agenda (halaman sendiri agenda.html),
   Pengaturan (Pengaturan Adzan sebelah Agenda, bukan di popup Akun;
   tanpa Beranda; Masjid, Makkah
   & Doa hanya di tombol mengambang); di atas menu bawah kanan ada SATU
   tombol mengambang bulat; klik mengembang Kiblat (halaman sendiri kiblat.html), Masjid, Makkah, Doa,
   klik lagi menutup (Fariz 2026-12-28). File ini juga menyediakan
   window.ReligizzBagikan (menu Share bersama semua halaman). */
(function(){
"use strict";
var NAV=[["sholat.html#adzan","🕐 Jadwal Adzan",""],["agenda.html","✅ Agenda","agenda.html"],["artikel.html","📰 Artikel",""],
["quran.html","📖 Quran","quran.html"],["sholat.html?v=20261226c","🧎 Sholat","sholat.html"],["kiblat.html","🧭 Kiblat","kiblat.html"],["masjid.html","🕌 Masjid","masjid.html"],
["makkah-madinah.html","🕋 Makkah & Madinah","makkah-madinah.html"],["doa.html","🤲 Doa","doa.html"],
["tasbih.html","📿 Tasbih","tasbih.html"],["asmaul-husna.html","🌟 99 Name","asmaul-husna.html"],["zakat.html","🧮 Zakat","zakat.html"],["syahadat.html","☝️ Syahadat","syahadat.html"],["pengaturan-adzan.html","🕌 Adzan","pengaturan-adzan.html"],
["https://farizgenz.github.io/farizgenz/","🏠 farizgenz",""]];
var DIAPK=!!window.ReligizzAndroid||/ReligizzApp\//i.test(navigator.userAgent);
function mbIkon(n){return '<img class="rg-ikon rg-3d" src="ikon3d/'+n+'.svg?v=20261230cepat1" alt="" decoding="async">';}
/* Menu bawah sama web+APK (Fariz 2026-12-30): Beranda paling kiri,
   Agenda TIDAK di menu bawah (tetap di Fitur/menu lain). */
var BAWAH=[["./","beranda",mbIkon("home"),"Beranda"],
["quran.html","quran",mbIkon("book"),"Quran"],
["sholat.html?v=20261226c","sholat",mbIkon("kneeling"),"Sholat"],
["pengaturan-adzan.html","pengaturan",'<img class="rg-ikon rg-3d" src="ikon3d/adzan.svg?v=20261231adzan1" alt="" decoding="async">',"Adzan"]];
var TOMBOL=[["btnNotifHdr","🔔","Notifikasi adzan dan artikel baru","Notifikasi adzan & artikel baru"],
["btnTema","","Mode gelap / terang","Mode gelap / terang"],
["btnAkun","👤","Akun Religizz","Akun Religizz"],
["btnPengaturan",'<img class="rg-ikon rg-3d" src="ikon3d/adzan.svg?v=20261231adzan1" alt="" decoding="async" style="width:26px;height:26px">',"Adzan","Adzan"],
["btnAgendaHdr","✅","Agenda Sholat","Agenda Sholat"],
["btnKiblatHdr","🧭","Arah Kiblat","Arah Kiblat"]];
function siap(fn){if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",fn);else fn();}
siap(function(){
  var header=document.querySelector("header");if(!header)return;
  /* Beranda tetap header + menu bawah; halaman/menu lain tanpa header
     bersama & menu bawah mengambang (Fariz 2027-01-01). Elemen tetap
     dibangun tersembunyi di halaman lain agar fungsi bersama tidak rusak. */
  var berkas=(location.pathname.split("/").pop()||"index.html");
  var diBeranda=(berkas===""||berkas==="index.html");
  if(!diBeranda&&!document.getElementById("tanpaHeaderMenuSemua")){
    var stH=document.createElement("style");stH.id="tanpaHeaderMenuSemua";
    stH.textContent="body>header,#menuBawah,#menuApung{display:none!important}body{padding-bottom:0!important}"+
    ".rg-kembali-beranda{display:inline-flex;align-items:center;gap:8px;font-weight:800;color:#14532d;text-decoration:none;margin:4px 0 14px;font-size:1.05rem}"+
    "html[data-tema=\"gelap\"] .rg-kembali-beranda{color:#e8c96a}";
    document.head.appendChild(stH);
  }
  /* Halaman tanpa jalan kembali sendiri: beri tautan Beranda kecil */
  if(["artikel.html","menu.html","pengaturan-adzan.html","sholat.html"].indexOf(berkas)>-1){
    var utama=document.querySelector("main");
    if(utama&&!utama.querySelector(".rg-kembali-beranda")){
      var kb=document.createElement("a");kb.className="rg-kembali-beranda";kb.href="./";kb.textContent="\u2190 Beranda";
      utama.insertBefore(kb,utama.firstChild);
    }
  }
  /* Footer dihilangkan (Fariz 2026-12-30) */
  document.querySelectorAll("footer").forEach(function(ft){ft.remove();});
  /* CSS seragam */
  if(!document.getElementById("headerBersamaCss")){
    var st=document.createElement("style");st.id="headerBersamaCss";
    st.textContent=
    "body{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}"+
    "input,textarea,select,[contenteditable]{-webkit-user-select:text;user-select:text;-webkit-touch-callout:default}"+
    "img{-webkit-user-drag:none}"+
    "header{position:sticky;top:0;z-index:60}"+
    "header .hdr-aksi{display:flex;gap:8px;align-items:center;margin-left:6px;flex:none}"+
    "header .hdr-aksi button{width:44px;height:44px;border-radius:50%;border:1.5px solid #e8c96a;background:#fff;font-size:1.25rem;padding:0;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;flex:none}"+
    "header .hdr-aksi button.aktif{background:linear-gradient(135deg,#d4a017,#b8860b);border-color:#b8860b}"+
    "#btnNotifHdr{position:relative!important;overflow:visible!important}"+
    "#btnNotifHdr.notif-aktif{border-color:#1e7a46!important;box-shadow:0 0 0 2px rgba(30,122,70,.28),0 6px 16px rgba(30,122,70,.28)!important}"+
    "#btnNotifHdr.notif-aktif::after{content:'\u2713';position:absolute;top:-4px;right:-4px;width:17px;height:17px;border-radius:50%;background:#16a34a;color:#fff;border:2px solid #fff;font-size:11px;font-weight:900;line-height:13px;text-align:center;box-shadow:0 2px 7px rgba(0,0,0,.35);z-index:3;pointer-events:none}"+
    "#btnAgendaHdr,#btnKiblatHdr{display:none!important;background:transparent!important;box-shadow:none!important}"+
    "#btnHamburger{display:none!important}"+
    "@media(min-width:761px){header{position:sticky;top:0;z-index:60}header nav{display:none!important}header .hdr-aksi{margin-left:auto!important}"+
    "#btnMenuDesktop{display:inline-flex!important}"+
    "#panelMenuDesktop{position:absolute;top:calc(100% + 10px);right:14px;z-index:120;min-width:250px;background:rgba(255,253,245,.98);border:1.5px solid #e8c96a;border-radius:18px;box-shadow:0 18px 40px rgba(20,83,45,.28);padding:10px;display:none;flex-direction:column;gap:2px}"+
    "#panelMenuDesktop.buka{display:flex!important}"+
    "#panelMenuDesktop a{display:flex;align-items:center;gap:10px;padding:11px 14px;border-radius:12px;color:#14532d;text-decoration:none;font-weight:700;font-size:.98rem}"+
    "#panelMenuDesktop a:hover{background:rgba(30,122,70,.10)}"+
    "#panelMenuDesktop a.aktif{background:linear-gradient(135deg,#1e7a46,#14532d);color:#fff}"+
    "html[data-tema=\"gelap\"] #panelMenuDesktop{background:rgba(24,21,14,.98);border-color:#8a6508}"+
    "html[data-tema=\"gelap\"] #panelMenuDesktop a{color:#e8c96a}"+
    "html[data-tema=\"gelap\"] #panelMenuDesktop a:hover{background:rgba(232,201,106,.12)}"+
    "html[data-tema=\"gelap\"] #panelMenuDesktop a.aktif{color:#fff}}"+
    "@media(max-width:760px){#btnMenuDesktop,#panelMenuDesktop{display:none!important}}"+
    "html[data-tema=\"gelap\"] header .hdr-aksi button{background:#262115;border-color:#8a6508}"+
    "@media(max-width:760px){header{flex-wrap:nowrap!important;gap:6px!important;padding:10px 10px!important}"+
    "header nav{display:none!important}header .logo{flex:none}header #logoImg{height:44px!important;max-width:104px!important}"+
    "header .hdr-aksi{margin-left:auto!important;gap:6px!important}"+
    "header .hdr-aksi button{width:38px!important;height:38px!important;font-size:1rem!important}"+
    "#btnPengaturan,#btnAgendaHdr,#btnKiblatHdr{display:none!important}"+
    (diBeranda?"body{padding-bottom:calc(104px + env(safe-area-inset-bottom))!important}":"body{padding-bottom:0!important}")+"}"+
    "#menuApung{display:none}"+
    "@media(max-width:760px){#menuApung{display:flex;flex-direction:column;align-items:center;position:fixed;right:16px;bottom:calc(92px + env(safe-area-inset-bottom));z-index:98;-webkit-tap-highlight-color:transparent}"+
    "#menuApung .ma-items{display:flex;flex-direction:column;align-items:center;gap:10px;margin-bottom:10px;visibility:hidden;pointer-events:none}"+
    "#menuApung.buka .ma-items{visibility:visible;pointer-events:auto}"+
    "#menuApung a,#menuApung .ma-items button{width:56px;height:56px;border-radius:50%;border:1.5px solid #e8c96a;background:rgba(255,253,245,.97);box-shadow:0 10px 24px rgba(138,101,8,.30);color:#8a6508;text-decoration:none;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;font-size:.52rem;font-weight:800;line-height:1;cursor:pointer;padding:0;font-family:inherit;opacity:0;transform:translateY(14px) scale(.75);transition:opacity .22s ease,transform .22s ease}"+
    "#menuApung.buka a,#menuApung.buka .ma-items button{opacity:1;transform:none}"+
    "#menuApung.buka .ma-items>*:nth-child(6){transition-delay:0s}#menuApung.buka .ma-items>*:nth-child(5){transition-delay:.04s}#menuApung.buka .ma-items>*:nth-child(4){transition-delay:.08s}#menuApung.buka .ma-items>*:nth-child(3){transition-delay:.12s}#menuApung.buka .ma-items>*:nth-child(2){transition-delay:.16s}#menuApung.buka .ma-items>*:nth-child(1){transition-delay:.2s}"+
    "#btnApung{width:58px;height:58px;border-radius:50%;border:1.5px solid #e8c96a;background:linear-gradient(145deg,#1e7a46,#14532d);box-shadow:0 12px 26px rgba(20,83,45,.42);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;font-size:.52rem;font-weight:800;line-height:1;cursor:pointer;padding:0;font-family:inherit}"+
    "#btnApung .ma-ikon{transition:transform .25s ease}"+
    "#menuApung.buka #btnApung .ma-ikon{transform:rotate(45deg)}"+
    "#menuApung .ma-ikon{font-size:1.15rem;line-height:1;display:inline-flex}"+
    "#menuApung a.aktif,#menuApung .ma-items button.aktif{background:#1e7a46;border-color:#1e7a46;color:#fff}"+
    "html[data-tema=\"gelap\"] #menuApung a,html[data-tema=\"gelap\"] #menuApung .ma-items button{background:rgba(24,21,14,.97);border-color:#8a6508;color:#e8c96a}"+
    "html[data-tema=\"gelap\"] #menuApung a.aktif{background:#1e7a46;color:#fff}}"+
    "#menuApung{display:none!important}"+"#menuBawah{border:1.5px solid #e8c96a!important}"+
    "#menuBawah a{border:0!important;background:transparent!important;box-shadow:none!important}"+
    "#menuBawah a .mb-ikon{background:transparent!important;border:0!important;box-shadow:none!important}"+
    "#menuBawah a.aktif{color:#1e7a46!important;background:transparent!important;box-shadow:none!important}"+
    "html[data-tema=\"gelap\"] #menuBawah{border-color:#8a6508!important}html[data-tema=\"gelap\"] #menuBawah a.aktif{color:#4ade80!important}#menuBawah a.aktif{font-weight:900!important}";
    document.head.appendChild(st);
  }
  /* Nav desktop identik */
  var nav=header.querySelector("nav");
  if(!nav){nav=document.createElement("nav");header.appendChild(nav);}
  var path=location.pathname;
  nav.innerHTML=NAV.map(function(n){
    var aktif=n[2]&&(path.indexOf(n[2])>-1||(n[2]==="quran.html"&&path.indexOf("surat.html")>-1)||(n[2]==="doa.html"&&path.indexOf("doa-detail.html")>-1))?' class="aktif"':"";
    return '<a href="'+n[0]+'"'+aktif+'>'+n[1]+"</a>";
  }).join("");
  /* Logo klik = Beranda (menu Beranda di bawah sudah dihapus) */
  var logoA=header.querySelector(".logo a");
  if(logoA){logoA.setAttribute("href","./");logoA.setAttribute("aria-label","Beranda Religizz");}
  /* Tombol identik, urutan tetap (HP: hanya 🔔 🌙 👤 yang tampil) */
  var aksi=header.querySelector(".hdr-aksi");
  if(!aksi){aksi=document.createElement("div");aksi.className="hdr-aksi";header.appendChild(aksi);}
  TOMBOL.forEach(function(t){
    var b=document.getElementById(t[0]);
    if(!b){b=document.createElement("button");b.id=t[0];b.type="button";}b.innerHTML=t[1];
    b.setAttribute("aria-label",t[2]);b.title=t[3];
    b.removeAttribute("style");
    aksi.appendChild(b); /* append berurutan = urutan tetap */
  });
  var ham=document.getElementById("btnHamburger");if(ham)ham.remove();
  /* Desktop: SATU hamburger paling kanan sejajar 🔔 🌙 👤 ⚙️ */
  var btnMenu=document.getElementById("btnMenuDesktop");
  if(!btnMenu){btnMenu=document.createElement("button");btnMenu.id="btnMenuDesktop";btnMenu.type="button";btnMenu.textContent="☰";}
  btnMenu.setAttribute("aria-label","Menu Religizz");btnMenu.title="Menu";
  btnMenu.setAttribute("aria-haspopup","true");btnMenu.setAttribute("aria-expanded","false");
  aksi.appendChild(btnMenu); /* paling kanan */
  var panelMenu=document.getElementById("panelMenuDesktop");
  if(!panelMenu){panelMenu=document.createElement("nav");panelMenu.id="panelMenuDesktop";header.appendChild(panelMenu);}
  panelMenu.setAttribute("aria-label","Menu Religizz");
  panelMenu.innerHTML=NAV.map(function(n){
    var aktif=n[2]&&(path.indexOf(n[2])>-1||(n[2]==="quran.html"&&path.indexOf("surat.html")>-1)||(n[2]==="doa.html"&&path.indexOf("doa-detail.html")>-1))?' class="aktif"':"";
    return '<a href="'+n[0]+'"'+aktif+'>'+n[1]+"</a>";
  }).join("");
  function tutupMenu(){panelMenu.classList.remove("buka");btnMenu.setAttribute("aria-expanded","false");}
  btnMenu.onclick=function(e){
    e.stopPropagation();
    if(panelMenu.classList.contains("buka"))tutupMenu();
    else{panelMenu.classList.add("buka");btnMenu.setAttribute("aria-expanded","true");}
  };
  document.addEventListener("click",function(e){if(panelMenu.classList.contains("buka")&&!panelMenu.contains(e.target))tutupMenu();});
  panelMenu.addEventListener("click",function(e){if(e.target.closest&&e.target.closest("a"))tutupMenu();});
  document.addEventListener("keydown",function(e){if(e.key==="Escape")tutupMenu();});
  /* Fungsi tombol di halaman tanpa panel: ke Beranda + buka panelnya */
  function ke(url){location.href=url;}
  var akun=document.getElementById("btnAkun"),pg=document.getElementById("btnPengaturan");
  akun.onclick=function(){ke("akun.html");};
  pg.onclick=function(){ke("pengaturan-adzan.html");};
  var ag=document.getElementById("btnAgendaHdr"),kb=document.getElementById("btnKiblatHdr");
  ag.onclick=function(){ke("agenda.html");};
  kb.onclick=function(){ke("kiblat.html");};
  /* Notifikasi: SATU handler di sini untuk semua halaman (audit
     2026-12-28: masjid $ tak terdefinisi & makkah tanpa handler).
     Di Beranda klik tombol hero; di luar Beranda minta izin lalu
     redirect ./?notif=1 supaya push didaftarkan di Beranda. */
  var bell=document.getElementById("btnNotifHdr");
  function statusBell(paksaAktif){
    var on=paksaAktif===true||(("Notification" in window)&&Notification.permission==="granted");
    bell.classList.toggle("aktif",on);
    bell.classList.toggle("notif-aktif",on);
    bell.setAttribute("aria-pressed",on?"true":"false");
    bell.setAttribute("aria-label",on?"Notifikasi adzan dan artikel baru: aktif":"Notifikasi adzan dan artikel baru");
    bell.title=on?"Notifikasi adzan & artikel baru: AKTIF \u2713":"Klik untuk mengaktifkan notifikasi adzan & artikel baru";
    return on;
  }
  window.ReligizzStatusNotif=statusBell;
  document.addEventListener("religizz:notif-aktif",function(){statusBell(true);});
  document.addEventListener("visibilitychange",function(){if(!document.hidden)statusBell();});
  window.addEventListener("focus",function(){statusBell();});
  bell.onclick=function(){
    var hero=document.getElementById("btnNotif");
    if(hero){hero.click();[100,300,600,1200,2000,4000].forEach(function(ms){setTimeout(statusBell,ms);});return;}
    if(!("Notification" in window)){alert("Browser ini tidak mendukung notifikasi. Buka Religizz di Chrome Android atau dari ikon Layar Utama, lalu ketuk tombol notifikasi di beranda.");return;}
    if(Notification.permission==="granted"){location.href="./?notif=1";return;}
    if(Notification.permission==="denied"){alert("Izin notifikasi ditolak browser. Aktifkan manual: ketuk ikon gembok/info di address bar \u2192 Izin situs \u2192 Notifikasi \u2192 Izinkan, lalu ketuk tombol notifikasi lagi.");return;}
    Notification.requestPermission().then(function(p){
      statusBell();
      if(p==="granted")location.href="./?notif=1";
      else alert("Izin notifikasi belum diberikan. Ketuk tombol notifikasi lagi lalu pilih Izinkan.");
    }).catch(function(){alert("Izin notifikasi belum bisa diminta di browser ini. Buka Religizz di Chrome lalu ketuk tombol notifikasi di beranda.");});
  };
  statusBell();
  /* Tema: di header semua halaman, di antara Notifikasi dan Akun */
  var tm=document.getElementById("btnTema");
  var IKON_BULAN='<svg class="ikon-tema" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg>';
  var IKON_MATAHARI='<svg class="ikon-tema" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  function ikonTema(){tm.innerHTML=document.documentElement.dataset.tema==="gelap"?IKON_MATAHARI:IKON_BULAN;}
  tm.onclick=function(){
    var gelap=document.documentElement.dataset.tema!=="gelap";
    if(gelap)document.documentElement.dataset.tema="gelap";else delete document.documentElement.dataset.tema;
    try{localStorage.setItem("religizzTema",gelap?"gelap":"terang");}catch(e){}
    ikonTema();
  };
  ikonTema();
  /* ===== HEADER KHUSUS APK (Fariz 2026-12-30) =====
     Web browser tetap header sebelumnya. Di APK: header static
     hanya di atas halaman, ikut tergulir hilang saat scroll
     (Fariz 2026-12-30: "ketika di scroll ya dia diatas saja"); kiri ikon akun (pengganti logo) + salam/Hijriah
     bergantian 5 detik; kanan lonceng riwayat notifikasi lalu
     dark/night paling kanan. */
  var diApk=!!window.ReligizzAndroid||/ReligizzApp\//i.test(navigator.userAgent);
  /* Header mockup Beranda untuk SEMUA halaman publik, web + APK
     (Fariz 2026-12-30: tombol akun header lain berbeda, samakan semua) */
  document.documentElement.classList.add("header-mockup");
  if(diApk)document.documentElement.classList.add("apk-religizz");
  {
    var cssApk=document.createElement("style");cssApk.id="headerApkCss";
    cssApk.textContent=
    "html.header-mockup header{position:static!important;margin-bottom:5px;border-bottom:0!important;box-shadow:none!important;transform:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important}"+
    "html.apk-religizz,html.apk-religizz body{overflow-x:clip!important}"+
    "html.apk-religizz body{padding-top:0}"+
    "html.header-mockup header .logo,html.header-mockup header>nav:not(#panelMenuDesktop),html.header-mockup #btnPengaturan,html.header-mockup #btnAgendaHdr,html.header-mockup #btnKiblatHdr,html.header-mockup #btnMenuDesktop,html.header-mockup #panelMenuDesktop{display:none!important}"+
    ".hdr-apk-kiri{display:flex;align-items:center;gap:10px;min-width:0;flex:1}"+
    ".hdr-apk-kiri #btnAkun{width:42px;height:42px;border-radius:50%;border:1.5px solid #e8c96a;background:#fff;font-size:1.2rem;padding:0;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;flex:none}"+
    "html[data-tema=\"gelap\"] .hdr-apk-kiri #btnAkun{background:#262115;border-color:#8a6508}"+
    "#hdrSalam{min-width:0;overflow:hidden;white-space:normal;line-height:1.12;font-weight:500;color:#4c5a50;font-size:.88rem;opacity:0;animation:hdrSalamNaik 1.2s ease forwards;will-change:transform,opacity;cursor:pointer}"+
    "#hdrSalam b{display:block;font-size:1.55rem;font-weight:800;color:#0a4a36;letter-spacing:.01em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}"+
    "#hdrSalam .hdr-masuk{display:block;font-size:.82rem;font-weight:700;color:#9a742f}"+
    "@keyframes hdrSalamNaik{0%{opacity:0;transform:translateY(20px)}30%{opacity:1;transform:translateY(0)}100%{opacity:1;transform:translateY(0)}}"+
    "html[data-tema=\"gelap\"] #hdrSalam{color:#cfc3a4}html[data-tema=\"gelap\"] #hdrSalam b{color:#e8c96a}"+
    "html.header-mockup.apk-religizz #btnNotifHdr.notif-aktif::after{display:none!important}"+
    "#btnTema{color:#9a742f;display:inline-flex!important;align-items:center;justify-content:center}#btnTema .ikon-tema{display:block}html[data-tema=\"gelap\"] #btnTema{color:#e8c96a}"+
    "#titikNotif{position:absolute;top:1px;right:1px;width:12px;height:12px;border-radius:50%;background:#dc2626;border:2px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,.35);z-index:4;pointer-events:none;display:none}"+
    "#btnNotifHdr.ada-baru #titikNotif{display:block}"+
    "#panelRiwayatNotif{position:fixed;inset:0;background:rgba(20,16,4,.62);z-index:10002;display:flex;align-items:flex-end;justify-content:center;padding:14px}"+
    "#panelRiwayatNotif .rn-kotak{background:#fffaf0;color:#3f3413;border-radius:22px;max-width:480px;width:100%;max-height:82dvh;display:flex;flex-direction:column;padding:20px;box-shadow:0 24px 60px rgba(0,0,0,.4)}"+
    "#panelRiwayatNotif .rn-daftar{overflow-y:auto;margin-top:12px;display:flex;flex-direction:column;gap:8px}"+
    "#panelRiwayatNotif .rn-item{text-align:left;border:1.5px solid #ecd28a;background:#fff;border-radius:14px;padding:12px 14px;cursor:pointer;font-family:inherit;color:inherit;width:100%}"+
    "#panelRiwayatNotif .rn-item b{display:block;color:#14532d;font-size:.95rem}"+
    "#panelRiwayatNotif .rn-item span{display:block;font-size:.85rem;opacity:.85;margin-top:2px;line-height:1.45}"+
    "#panelRiwayatNotif .rn-item small{display:block;font-size:.75rem;opacity:.65;margin-top:4px}"+
    "html[data-tema=\"gelap\"] #panelRiwayatNotif .rn-kotak{background:#18150e;color:#f3e5bb}"+
    "html[data-tema=\"gelap\"] #panelRiwayatNotif .rn-item{background:#262115;border-color:#8a6508}"+
    "html[data-tema=\"gelap\"] #panelRiwayatNotif .rn-item b{color:#e8c96a}";
    document.head.appendChild(cssApk);
    if(header.parentNode!==document.body)document.body.insertBefore(header,document.body.firstChild);
    var kiri=header.querySelector(".hdr-apk-kiri")||document.createElement("div");kiri.className="hdr-apk-kiri";
    var salam=document.getElementById("hdrSalam")||document.createElement("div");salam.id="hdrSalam";salam.setAttribute("aria-live","polite");if(!salam.textContent)salam.textContent="Assalamualaikum";
    kiri.appendChild(akun);kiri.appendChild(salam);
    header.insertBefore(kiri,header.firstChild);
    aksi.appendChild(bell);aksi.appendChild(tm); /* lonceng, lalu dark/night paling kanan */
    var penggunaSalam; /* undefined=belum diketahui, null=logout */
    function namaDepan(){
      try{
        var u=penggunaSalam!==undefined?penggunaSalam
          :(window.firebase&&firebase.auth&&firebase.auth().currentUser);
        if(!u)return "";
        var google=(u.providerData||[]).some(function(pr){return pr&&pr.providerId==="google.com";});
        if(!google)return ""; /* nama panggilan hanya setelah login Gmail/Google */
        var n=(u.displayName||"").trim();
        if(!n&&u.email)n=u.email.split("@")[0].replace(/[._-]+/g," ").trim();
        n=n.split(/\s+/)[0]||"";
        return n?n.charAt(0).toUpperCase()+n.slice(1):"";
      }catch(e){return "";}
    }
    function escSalam(t){return String(t).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
    var salamTerakhir="";
    function paintSalam(){
      var nama=namaDepan();
      var html=nama?"Assalamualaikum,<br><b>"+escSalam(nama)+"</b>"
        :"Assalamualaikum,<br><span class=\"hdr-masuk\">Masuk \u203a</span>";
      if(html!==salamTerakhir){salamTerakhir=html;salam.innerHTML=html;}
    }
    paintSalam();
    salam.onclick=function(){akun.click();};
    /* Nama panggilan mengikuti status login SAAT ITU JUGA (Fariz
       2026-12-30: nama tidak langsung hilang saat logout). Dulu
       pemeriksaan berhenti begitu nama ketemu, jadi logout tidak
       pernah terdeteksi. Sekarang dengarkan onAuthStateChanged:
       login -> nama tampil, logout -> langsung "Masuk ›". */
    var dengarSalam=false;
    function pasangDengarSalam(){
      if(dengarSalam)return true;
      try{
        if(window.firebase&&firebase.auth){
          firebase.auth().onAuthStateChanged(function(user){
            penggunaSalam=user||null;paintSalam();
          });
          dengarSalam=true;return true;
        }
      }catch(e){}
      return false;
    }
    document.addEventListener("religizz:logout",function(){
      penggunaSalam=null;paintSalam(); /* hilang seketika, tanpa refresh */
    });
    document.addEventListener("visibilitychange",function(){
      if(!document.hidden){pasangDengarSalam();paintSalam();}
    });
    window.addEventListener("focus",function(){pasangDengarSalam();paintSalam();});
    var cekSalam=0,intSalam=setInterval(function(){ /* auth Firebase bisa termuat belakangan */
      paintSalam();
      if(pasangDengarSalam()||++cekSalam>=40)clearInterval(intSalam);
    },1000);
    pasangDengarSalam();
    /* Salam tetap Assalamualaikum + nama panggilan (tidak berganti tanggal). */
    if(diApk){
    var titik=document.createElement("span");titik.id="titikNotif";bell.appendChild(titik);
    bell.title="Riwayat notifikasi";bell.setAttribute("aria-label","Riwayat notifikasi");
    /* ----- Riwayat notifikasi -----
       Sumber: artikel baru (server Firebase) + waktu adzan yang sudah
       lewat menurut jadwal lokasi tersimpan (Aladhan Kemenag), plus
       catatan lokal bila ada. Ini riwayat yang disusun dari data itu,
       bukan log pengiriman push per perangkat (tidak tersimpan). */
    var KUNCI_BACA="religizzNotifDibaca",KUNCI_CACHE="religizzRiwayatNotif",KUNCI_LOKAL="religizzNotifLokal";
    function bacaJson(k,def){try{var v=JSON.parse(localStorage.getItem(k)||"null");return v==null?def:v;}catch(e){return def;}}
    function terakhirBaca(){
      var v=Number(localStorage.getItem(KUNCI_BACA)||0);
      if(!v){v=Date.now()-24*3600*1000;try{localStorage.setItem(KUNCI_BACA,String(v));}catch(e){}}
      return v;
    }
    var riwayat=bacaJson(KUNCI_CACHE,[]);
    function paintTitik(){
      var batas=terakhirBaca();
      var ada=riwayat.some(function(it){return it.waktu>batas;});
      bell.classList.toggle("ada-baru",ada);
      bell.setAttribute("aria-label",ada?"Riwayat notifikasi, ada yang belum dibaca":"Riwayat notifikasi");
    }
    window.ReligizzCatatNotif=function(judul,isi,url){
      var lokal=bacaJson(KUNCI_LOKAL,[]);
      lokal.unshift({id:"lokal-"+Date.now(),judul:String(judul||"Notifikasi"),isi:String(isi||""),waktu:Date.now(),url:url||"./"});
      try{localStorage.setItem(KUNCI_LOKAL,JSON.stringify(lokal.slice(0,50)));}catch(e){}
      muatRiwayat(true);
    };
    function lokasiNotif(){
      try{
        var d=window.ReligizzAkun&&ReligizzAkun.data();
        if(d&&d.lokasi&&typeof d.lokasi.lat==="number")return{lat:d.lokasi.lat,lon:d.lokasi.lon,nama:d.lokasi.nama||"Lokasi saya"};
      }catch(e){}
      var s=bacaJson("religizzLokasiNotif",null);
      if(s&&typeof s.lat==="number")return s;
      var t=bacaJson("religizzLokasiSaya",null);if(t&&typeof t.lat==="number")return t;return null;
    }
    function muatRiwayat(paksa){
      var lok=lokasiNotif();
      if(lok)try{localStorage.setItem("religizzLokasiNotif",JSON.stringify(lok));}catch(e){}
      var kini=new Date(),items=bacaJson(KUNCI_LOKAL,[]).slice();
      var janjiArtikel=fetch("https://religizz-default-rtdb.asia-southeast1.firebasedatabase.app/religizzSite/articles.json")
        .then(function(r){return r.json();}).then(function(v){
          Object.keys(v||{}).forEach(function(id){
            var a=v[id]||{};
            items.push({id:"artikel-"+id,judul:"📰 Artikel baru: "+(a.judul||"Artikel Religizz"),
              isi:String(a.isi||"").replace(/\s+/g," ").slice(0,120),
              waktu:Number(a.createdAt||0),url:"artikel.html"});
          });
        }).catch(function(){});
      var janjiAdzan=!lok?Promise.resolve():fetch("https://api.aladhan.com/v1/calendar/"+kini.getFullYear()+"/"+(kini.getMonth()+1)+
          "?latitude="+lok.lat+"&longitude="+lok.lon+"&method=20")
        .then(function(r){return r.json();}).then(function(j){
          var SHOLAT=[["Fajr","Subuh"],["Dhuhr","Dzuhur"],["Asr","Ashar"],["Maghrib","Maghrib"],["Isha","Isya"]];
          (j.data||[]).forEach(function(hari){
            var t=hari.timings||{},tgl=hari.date&&hari.date.gregorian;
            if(!tgl)return;
            SHOLAT.forEach(function(s){
              var jam=String(t[s[0]]||"").slice(0,5);if(!/^\d\d:\d\d$/.test(jam))return;
              var waktu=new Date(Number(tgl.year),Number(tgl.month.number)-1,Number(tgl.day),
                Number(jam.slice(0,2)),Number(jam.slice(3,5))).getTime();
              if(waktu<=Date.now()&&waktu>Date.now()-7*24*3600*1000)
                items.push({id:"adzan-"+waktu+"-"+s[1],judul:"🕌 Waktu "+s[1]+" telah tiba",
                  isi:"Alhamdulillah sudah masuk waktu "+s[1]+" pukul "+jam+" — "+lok.nama+".",
                  waktu:waktu,url:"sholat.html#adzan"});
            });
          });
        }).catch(function(){});
      return Promise.all([janjiArtikel,janjiAdzan]).then(function(){
        var unik={};
        riwayat=items.filter(function(it){if(!it.waktu||unik[it.id])return false;unik[it.id]=1;return true;})
          .sort(function(a,b){return b.waktu-a.waktu;}).slice(0,60);
        try{localStorage.setItem(KUNCI_CACHE,JSON.stringify(riwayat));}catch(e){}
        paintTitik();
        return riwayat;
      });
    }
    function escRiwayat(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){
      return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
    function bukaRiwayat(){
      var lama=document.getElementById("panelRiwayatNotif");if(lama)lama.remove();
      var ov=document.createElement("div");ov.id="panelRiwayatNotif";
      ov.innerHTML='<div class="rn-kotak"><div style="display:flex;justify-content:space-between;align-items:center;gap:12px">'
        +'<h3 style="margin:0;color:#8a6508">🔔 Riwayat Notifikasi</h3>'
        +'<button type="button" id="rnX" aria-label="Tutup" style="width:36px;height:36px;flex:none;border:0;border-radius:50%;background:#dc2626;color:#fff;font-weight:800;cursor:pointer">✕</button></div>'
        +'<div class="rn-daftar" id="rnDaftar"><p style="margin:0;opacity:.75">⏳ Memuat riwayat…</p></div></div>';
      document.body.appendChild(ov);
      function tutup(){ov.remove();}
      ov.onclick=function(e){if(e.target===ov)tutup();};
      ov.querySelector("#rnX").onclick=tutup;
      document.addEventListener("keydown",function esc(e){if(e.key==="Escape"){tutup();document.removeEventListener("keydown",esc);}});
      function paint(){
        var daftar=ov.querySelector("#rnDaftar");if(!daftar)return;
        if(!riwayat.length){daftar.innerHTML='<p style="margin:0;opacity:.75">Belum ada notifikasi.</p>';return;}
        daftar.innerHTML=riwayat.map(function(it,i){
          var w=new Date(it.waktu).toLocaleString("id-ID",{weekday:"long",day:"numeric",month:"long",hour:"2-digit",minute:"2-digit"});
          return '<button type="button" class="rn-item" data-rn="'+i+'"><b>'+escRiwayat(it.judul)+'</b>'
            +(it.isi?'<span>'+escRiwayat(it.isi)+'</span>':"")+'<small>'+escRiwayat(w)+'</small></button>';
        }).join("");
        daftar.querySelectorAll("[data-rn]").forEach(function(b){
          b.onclick=function(){var it=riwayat[Number(b.dataset.rn)];tutup();if(it&&it.url)location.href=it.url;};
        });
      }
      paint();
      muatRiwayat(true).then(paint);
      /* Dibuka = dibaca: tanda merah hilang */
      try{localStorage.setItem(KUNCI_BACA,String(Date.now()));}catch(e){}
      setTimeout(paintTitik,50);
    }
    bell.onclick=function(e){e.stopPropagation();bukaRiwayat();};
    paintTitik();muatRiwayat();
    setInterval(function(){muatRiwayat();},5*60*1000);
    document.addEventListener("visibilitychange",function(){if(!document.hidden)muatRiwayat();});
    }
  }
  /* Menu hijau bulat mengambang dihapus (Fariz 2026-12-30):
     menu lain lewat tombol Lainnya di Fitur -> menu.html. */
  var apungLama=document.getElementById("menuApung");if(apungLama)apungLama.remove();
  /* Menu bawah identik */
  var bawah=document.getElementById("menuBawah");
  if(bawah){
    var tanda=[].map.call(bawah.querySelectorAll("a"),function(a){return a.dataset.bawah+"="+(a.getAttribute("href")||"");}).join(",");
    if(tanda!==BAWAH.map(function(n){return n[1]+"="+n[0];}).join(","))
    bawah.innerHTML=BAWAH.map(function(n){
      return '<a href="'+n[0]+'" data-bawah="'+n[1]+'"><span class="mb-ikon">'+n[2]+"</span>"+n[3]+"</a>";
    }).join("");
    var aktif=path.indexOf("makkah-madinah.html")>-1?"makkah":path.indexOf("masjid.html")>-1?"masjid":
      path.indexOf("sholat.html")>-1?"sholat":path.indexOf("doa.html")>-1?"doa":
      (path.indexOf("quran.html")>-1||path.indexOf("surat.html")>-1)?"quran":
      (path.indexOf("pengaturan-adzan.html")>-1?"pengaturan":
      (path==="/"||path.endsWith("/")||path.indexOf("index.html")>-1)?"beranda":"");
    bawah.querySelectorAll("a").forEach(function(a){a.classList.toggle("aktif",a.dataset.bawah===aktif);});
  }
  /* Tiba dari halaman lain: buka panel Akun/Pengaturan */
  var q=new URLSearchParams(location.search);
  if(q.get("akun")==="1")location.replace("akun.html");
  if(q.get("pengaturan")==="1")location.replace("pengaturan-adzan.html"); /* tautan lama */
});

/* ---------- Share bersama (Quran/Doa/Sholat/Artikel) ----------
   Perbaikan 2026-12-28: dulu gambar dibuat dulu (fetch logo + canvas)
   baru navigator.share dipanggil, sehingga izin klik (user activation)
   hilang dan share gagal diam-diam, apalagi di APK WebView yang tidak
   punya navigator.share. Sekarang tombol Share membuka menu pilihan;
   tiap pilihan diklik langsung (izin klik segar): teks, WhatsApp,
   salin, dan gambar (dibuat dulu, lalu tombol kirimnya diklik). */
window.ReligizzBagikan=function(opsi){
  opsi=opsi||{};
  var judul=opsi.judul||"Religizz",teks=opsi.teks||"",url=opsi.url||location.href;
  function escBagikan(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){
    return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
  var toast=typeof opsi.toast==="function"?opsi.toast:function(){};
  var lama=document.getElementById("menuBagikan");if(lama)lama.remove();
  var ov=document.createElement("div");ov.id="menuBagikan";
  ov.style.cssText="position:fixed;inset:0;background:rgba(20,16,4,.62);z-index:10001;display:flex;align-items:flex-end;justify-content:center;padding:14px";
  var btn="width:100%;padding:14px;border:1.5px solid #e8c96a;border-radius:14px;background:#fff8e1;color:#3f3413;font-weight:800;font-size:1rem;cursor:pointer;text-align:left;margin-top:10px;font-family:inherit";
  ov.innerHTML='<div style="background:#fffaf0;color:#3f3413;border-radius:22px;max-width:440px;width:100%;padding:20px;box-shadow:0 24px 60px rgba(0,0,0,.4)">'
    +'<div style="display:flex;justify-content:space-between;align-items:center;gap:12px"><h3 style="margin:0;color:#8a6508">📤 Bagikan</h3>'
    +'<button type="button" id="mbX" aria-label="Tutup" style="width:36px;height:36px;flex:none;border:0;border-radius:50%;background:#dc2626;color:#fff;font-weight:800;cursor:pointer">✕</button></div>'
    +'<p style="margin:8px 0 2px;font-weight:700">'+escBagikan(judul)+'</p>'
    +'<div id="mbIsi">'
    +'<button type="button" id="mbTeks" style="'+btn+'">📤 Bagikan teks</button>'
    +'<button type="button" id="mbWa" style="'+btn+'">💬 WhatsApp</button>'
    +(opsi.buatGambar?'<button type="button" id="mbGambar" style="'+btn+'">🖼️ Bagikan gambar</button>':"")
    +'<button type="button" id="mbSalin" style="'+btn+'">📋 Salin teks</button>'
    +'</div></div>';
  document.body.appendChild(ov);
  function tutup(){ov.remove();}
  ov.onclick=function(e){if(e.target===ov)tutup();};
  ov.querySelector("#mbX").onclick=tutup;
  function salin(selesai){
    function cadangan(){
      var ta=document.createElement("textarea");ta.value=teks+"\n"+url;document.body.appendChild(ta);ta.select();
      var ok=false;try{ok=document.execCommand("copy");}catch(e){}
      if(ok)selesai();else toast("Gagal menyalin, coba lagi");
      ta.remove();
    }
    if(navigator.clipboard&&navigator.clipboard.writeText)
      navigator.clipboard.writeText(teks+"\n"+url).then(selesai).catch(cadangan);
    else cadangan();
  }
  ov.querySelector("#mbTeks").onclick=function(){
    if(navigator.share){
      navigator.share({title:judul,text:teks,url:url}).then(tutup).catch(function(e){
        if(e&&e.name==="AbortError")return;
        salin(function(){tutup();toast("📋 Teks tersalin, siap ditempel untuk dibagikan");});
      });
    }else{
      salin(function(){tutup();toast("📋 Teks tersalin, siap ditempel untuk dibagikan");});
    }
  };
  ov.querySelector("#mbWa").onclick=function(){
    var urlWa="https://wa.me/?text="+encodeURIComponent(teks+"\n"+url);
    var jendela=window.open(urlWa,"_blank");
    if(jendela)tutup();else location.href=urlWa;
  };
  ov.querySelector("#mbSalin").onclick=function(){
    salin(function(){tutup();toast("📋 Teks tersalin ✓");});
  };
  var btnGambar=ov.querySelector("#mbGambar");
  if(btnGambar)btnGambar.onclick=function(){
    btnGambar.disabled=true;btnGambar.textContent="⏳ Membuat gambar…";
    Promise.resolve().then(opsi.buatGambar).then(function(hasil){
      var blob=hasil&&hasil.blob?hasil.blob:hasil;
      var nama=(hasil&&hasil.nama)||"religizz.png";
      if(!blob)throw new Error("gambar kosong");
      var file=null;
      try{file=new File([blob],nama,{type:"image/png"});}catch(e){}
      var urlGambar="";try{urlGambar=URL.createObjectURL(blob);}catch(e){}
      var isi=ov.querySelector("#mbIsi");
      isi.innerHTML=(urlGambar?'<img src="'+urlGambar+'" alt="Gambar untuk dibagikan" style="width:100%;border-radius:14px;margin-top:12px">':"")
        +'<button type="button" id="mbKirimGambar" style="'+btn+'">📤 Kirim gambar ini</button>'
        +'<button type="button" id="mbUnduhGambar" style="'+btn+'">⬇️ Unduh gambar</button>';
      isi.querySelector("#mbKirimGambar").onclick=function(){
        if(file&&navigator.canShare&&navigator.canShare({files:[file]})){
          navigator.share({files:[file],title:judul,text:teks}).then(tutup).catch(function(e){
            if(e&&e.name!=="AbortError")toast("Gagal membagikan gambar, pakai tombol Unduh gambar");
          });
        }else if(navigator.share){
          navigator.share({title:judul,text:teks,url:url}).then(tutup).catch(function(e){
            if(e&&e.name!=="AbortError")toast("Gagal membagikan, pakai tombol Unduh gambar");
          });
        }else toast("Ketuk Unduh gambar, lalu bagikan dari galeri/file");
      };
      isi.querySelector("#mbUnduhGambar").onclick=function(){
        var a=document.createElement("a");a.href=urlGambar;a.download=nama;
        document.body.appendChild(a);a.click();a.remove();
        toast("📤 Gambar terunduh, siap dibagikan");
      };
    }).catch(function(){
      btnGambar.disabled=false;btnGambar.textContent="🖼️ Bagikan gambar";
      toast("Gagal membuat gambar, coba Bagikan teks");
    });
  };
};
})();

/* Offline: daftarkan service worker (cache halaman) di semua halaman */
try{if("serviceWorker"in navigator){var diApkSW=/ReligizzApp\//.test(navigator.userAgent||"")||!!window.ReligizzAndroid;if(diApkSW){navigator.serviceWorker.getRegistrations().then(function(rs){rs.forEach(function(r){r.unregister()})}).catch(function(){});if(window.caches)caches.keys().then(function(ks){ks.forEach(function(k){caches.delete(k)})}).catch(function(){});}else navigator.serviceWorker.register("sw.js").catch(function(){});}}catch(e){}

/* ---------- Percepat perpindahan halaman (Fariz 2026-12-30) ----------
   Prefetch semua halaman menu saat idle + prerender menu bawah, dan
   prefetch tautan .html saat disentuh/di-hover, supaya pindah halaman
   tidak menunggu unduhan dari nol. Dilewati bila hemat data / 2G. */
(function(){
  "use strict";
  var conn=navigator.connection||{};
  if(conn.saveData||/2g/.test(conn.effectiveType||""))return;
  /* Di APK halaman/aset sudah dari cache native: prefetch 15 halaman
     hanya berebut jaringan dan bikin pindah menu lemot. */
  var diApk=/ReligizzApp\//.test(navigator.userAgent||"")||!!window.ReligizzAndroid;
  if(diApk)return;
  var HALAMAN=["./","quran.html","sholat.html","pengaturan-adzan.html","menu.html",
    "doa.html","kiblat.html","masjid.html","makkah-madinah.html","agenda.html",
    "tasbih.html","asmaul-husna.html","artikel.html","panduan-sholat.html","zakat.html","syahadat.html"];
  var sudah={};
  function prefetch(url){
    if(sudah[url])return; sudah[url]=1;
    var l=document.createElement("link");l.rel="prefetch";l.href=url;l.as="document";
    document.head.appendChild(l);
  }
  function idle(fn){
    if(window.requestIdleCallback)requestIdleCallback(fn,{timeout:2500});
    else setTimeout(fn,1200);
  }
  idle(function(){
    var kini=location.pathname.split("/").pop()||"index.html";
    /* Web: prefetch menu bawah saja saat idle; halaman lain cukup
       saat disentuh/di-hover (di bawah), tidak membanjiri jaringan. */
    ["./","quran.html","sholat.html","pengaturan-adzan.html"].forEach(function(u){
      var nama=u==="./"?"index.html":u;
      if(nama!==kini)prefetch(u);
    });
    /* Prerender menu bawah (selain Beranda: ada push/lokasi) bila didukung */
    try{
      if(HTMLScriptElement.supports&&HTMLScriptElement.supports("speculationrules")){
        var urls=["quran.html","sholat.html","pengaturan-adzan.html"].filter(function(u){return u!==kini;});
        if(urls.length){
          var sc=document.createElement("script");sc.type="speculationrules";
          sc.textContent=JSON.stringify({prerender:[{urls:urls,eagerness:"moderate"}]});
          document.head.appendChild(sc);
        }
      }
    }catch(e){}
  });
  /* Sentuh/hover tautan halaman: mulai unduh sebelum klik selesai */
  var timer=null;
  function dariEvent(e){
    var a=e.target&&e.target.closest?e.target.closest("a[href]"):null;
    if(!a)return;
    var href=a.getAttribute("href")||"";
    if(/^[a-z-]+\.html(\?|#|$)/.test(href)||href==="./")prefetch(href.split("#")[0]);
  }
  document.addEventListener("touchstart",dariEvent,{passive:true});
  document.addEventListener("mouseover",function(e){
    clearTimeout(timer);timer=setTimeout(function(){dariEvent(e);},65);
  },{passive:true});
})();
