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
var NAV=[["./#adzan","🕐 Jadwal Adzan",""],["agenda.html","✅ Agenda","agenda.html"],["./#artikel","📰 Artikel",""],
["quran.html","📖 Quran","quran.html"],["sholat.html?v=20261226c","🧎 Sholat","sholat.html"],["kiblat.html","🧭 Kiblat","kiblat.html"],["masjid.html","🕌 Masjid","masjid.html"],
["makkah-madinah.html","🕋 Makkah & Madinah","makkah-madinah.html"],["doa.html","🤲 Doa","doa.html"],
["tasbih.html","📿 Tasbih","tasbih.html"],["asmaul-husna.html","🌟 Asmaul Husna","asmaul-husna.html"],
["https://farizgenz.github.io/farizgenz/","🏠 farizgenz",""]];
var BAWAH=[["quran.html","quran","📖","Quran"],
["sholat.html?v=20261226c","sholat","🧎","Sholat"],
["agenda.html","agenda","✅","Agenda"],
["./?pengaturan=1","pengaturan","⚙️","Pengaturan"]];
var TOMBOL=[["btnNotifHdr","🔔","Notifikasi adzan dan artikel baru","Notifikasi adzan & artikel baru"],
["btnTema","🌙","Mode gelap / terang","Mode gelap / terang"],
["btnAkun","👤","Akun Religizz","Akun Religizz"],
["btnPengaturan","⚙️","Pengaturan adzan","Pengaturan adzan"],
["btnAgendaHdr","✅","Agenda Sholat","Agenda Sholat"],
["btnKiblatHdr","🧭","Arah Kiblat","Arah Kiblat"]];
function siap(fn){if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",fn);else fn();}
siap(function(){
  var header=document.querySelector("header");if(!header)return;
  /* Footer bersama semua halaman (Fariz 2026-12-28): tanpa ikon masjid,
     hanya logo Religizz, tulisan keren, dan © tahun otomatis berjalan. */
  (function(){
    var ft=document.querySelector("footer");
    if(!ft){ft=document.createElement("footer");document.body.appendChild(ft);}
    ft.className="footer-religizz";
    ft.innerHTML='<a class="fr-logo" href="./" aria-label="Beranda Religizz"><img alt="Logo Religizz"></a>'+
      '<div class="fr-garis"><span></span></div>'+
      '<div class="fr-tag">Teman Ibadah Harianmu</div>'+
      '<div class="fr-copy">\u00A9 <span class="fr-tahun">'+new Date().getFullYear()+'</span> <b>Religi<i>zz</i></b></div>';
    var fimg=ft.querySelector("img"), himg=document.getElementById("logoImg");
    function samakanLogo(){if(himg&&himg.src&&fimg.src!==himg.src)fimg.src=himg.src;}
    samakanLogo();
    if(himg&&window.MutationObserver)new MutationObserver(samakanLogo).observe(himg,{attributes:true,attributeFilter:["src"]});
    if(!document.getElementById("footerBersamaCss")){
      var fs=document.createElement("style");fs.id="footerBersamaCss";
      fs.textContent=
      ".footer-religizz{text-align:center;padding:34px 20px 40px;margin-top:10px}"+
      ".footer-religizz .fr-logo{display:inline-block;line-height:0}"+
      ".footer-religizz .fr-logo img{height:84px;width:auto;max-width:min(300px,80vw);object-fit:contain}"+
      ".footer-religizz .fr-garis{display:flex;justify-content:center;margin:16px auto 14px;max-width:340px}"+
      ".footer-religizz .fr-garis span{position:relative;height:2px;width:100%;border-radius:2px;background:linear-gradient(90deg,transparent,#d4a017 35%,#1e7a46 65%,transparent)}"+
      ".footer-religizz .fr-garis span::after{content:'';position:absolute;left:50%;top:50%;width:9px;height:9px;background:linear-gradient(135deg,#d4a017,#1e7a46);transform:translate(-50%,-50%) rotate(45deg);border-radius:2px}"+
      ".footer-religizz .fr-tag{font-family:Georgia,'Times New Roman',serif;font-style:italic;font-size:1.05rem;letter-spacing:.14em;text-transform:uppercase;background:linear-gradient(90deg,#b8860b,#1e7a46);-webkit-background-clip:text;background-clip:text;color:transparent}"+
      ".footer-religizz .fr-copy{margin-top:10px;color:#8a6508;font-weight:600;font-size:.95rem;letter-spacing:.04em}"+
      ".footer-religizz .fr-copy b{font-family:Georgia,serif;font-size:1.05rem;color:#8a6508}"+
      ".footer-religizz .fr-copy b i{font-style:normal;color:#1e7a46}"+
      "html[data-tema=\"gelap\"] .footer-religizz .fr-copy,html[data-tema=\"gelap\"] .footer-religizz .fr-copy b{color:#e8c96a}";
      document.head.appendChild(fs);
    }
  })();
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
    "body{padding-bottom:calc(168px + env(safe-area-inset-bottom))!important}}"+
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
    "html[data-tema=\"gelap\"] #menuApung a.aktif{background:#1e7a46;color:#fff}}";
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
    if(!b){b=document.createElement("button");b.id=t[0];b.type="button";b.textContent=t[1];}
    b.setAttribute("aria-label",t[2]);if(!b.title)b.title=t[3];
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
  if(!document.getElementById("panelAkun"))akun.onclick=function(){ke("./?akun=1");};
  if(!document.getElementById("panelPengaturan"))pg.onclick=function(){ke("./?pengaturan=1");};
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
  function ikonTema(){tm.textContent=document.documentElement.dataset.tema==="gelap"?"☀️":"🌙";}
  tm.onclick=function(){
    var gelap=document.documentElement.dataset.tema!=="gelap";
    if(gelap)document.documentElement.dataset.tema="gelap";else delete document.documentElement.dataset.tema;
    try{localStorage.setItem("religizzTema",gelap?"gelap":"terang");}catch(e){}
    ikonTema();
  };
  ikonTema();
  /* ===== HEADER KHUSUS APK (Fariz 2026-12-30) =====
     Web browser tetap header sebelumnya. Di APK: header fixed tidak
     ikut scroll; kiri ikon akun (pengganti logo) + salam/Hijriah
     bergantian 5 detik; kanan lonceng riwayat notifikasi lalu
     dark/night paling kanan. */
  var diApk=!!window.ReligizzAndroid||/ReligizzApp\//i.test(navigator.userAgent);
  if(diApk){
    document.documentElement.classList.add("apk-religizz");
    var cssApk=document.createElement("style");cssApk.id="headerApkCss";
    cssApk.textContent=
    "html.apk-religizz header{position:fixed!important;top:0!important;left:0!important;right:0!important;width:100%!important;z-index:120;border-bottom:0!important;box-shadow:none!important;transform:none;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;will-change:transform}"+
    "html.apk-religizz,html.apk-religizz body{overflow-x:clip}"+
    "html.apk-religizz body{padding-top:var(--hdrApkTinggi,69px)}"+
    "html.apk-religizz header .logo,html.apk-religizz header>nav:not(#panelMenuDesktop),html.apk-religizz #btnPengaturan,html.apk-religizz #btnAgendaHdr,html.apk-religizz #btnKiblatHdr,html.apk-religizz #btnMenuDesktop{display:none!important}"+
    ".hdr-apk-kiri{display:flex;align-items:center;gap:10px;min-width:0;flex:1}"+
    ".hdr-apk-kiri #btnAkun{width:42px;height:42px;border-radius:50%;border:1.5px solid #e8c96a;background:#fff;font-size:1.2rem;padding:0;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;flex:none}"+
    "html[data-tema=\"gelap\"] .hdr-apk-kiri #btnAkun{background:#262115;border-color:#8a6508}"+
    "#hdrSalam{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:800;color:#14532d;font-size:.98rem;opacity:0;animation:hdrSalamFade 5s ease forwards}"+
    "@keyframes hdrSalamFade{from{opacity:0}to{opacity:1}}"+
    "html[data-tema=\"gelap\"] #hdrSalam{color:#e8c96a}"+
    "html.apk-religizz #btnNotifHdr.notif-aktif::after{display:none!important}"+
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
    var kiri=header.querySelector(".hdr-apk-kiri")||document.createElement("div");kiri.className="hdr-apk-kiri";
    var salam=document.getElementById("hdrSalam")||document.createElement("div");salam.id="hdrSalam";salam.setAttribute("aria-live","polite");if(!salam.textContent)salam.textContent="Assalamualaikum";
    kiri.appendChild(akun);kiri.appendChild(salam);
    header.insertBefore(kiri,header.firstChild);
    aksi.appendChild(bell);aksi.appendChild(tm); /* lonceng, lalu dark/night paling kanan */
    var titik=document.createElement("span");titik.id="titikNotif";bell.appendChild(titik);
    bell.title="Riwayat notifikasi";bell.setAttribute("aria-label","Riwayat notifikasi");
    function ukurHeader(){
      var suratPenuh=path.indexOf("surat.html")>-1&&window.innerWidth<=760;
      document.documentElement.style.setProperty("--hdrApkTinggi",suratPenuh?"0px":((header.offsetHeight||64)+5)+"px"); /* margin 5px header-section (Fariz 2026-12-30) */
    }
    ukurHeader();window.addEventListener("resize",ukurHeader);setTimeout(ukurHeader,300);
    /* Fariz 2026-12-30: header masih ikut ke bawah saat scroll di HP-nya
       walau position:fixed. Di WebView lama fixed bisa berperilaku seperti
       absolute (overflow/transform leluhur). Koreksi diri: ukur posisi
       header tiap scroll; bila bergeser dari atas, geser balik sejumlah
       itu. Bila fixed bekerja normal, koreksi tetap 0. */
    var koreksiPin=0,pinTerjadwal=false;
    function pinHeader(){
      pinTerjadwal=false;
      if(path.indexOf("surat.html")>-1&&window.innerWidth<=760)return;
      var atas=header.getBoundingClientRect().top;
      if(Math.abs(atas)>0.5){
        koreksiPin+=-atas;
        header.style.transform="translateY("+koreksiPin+"px)";
      }
    }
    function jadwalPin(){if(!pinTerjadwal){pinTerjadwal=true;requestAnimationFrame(pinHeader);}}
    window.addEventListener("scroll",jadwalPin,{passive:true});
    document.addEventListener("scroll",jadwalPin,{passive:true,capture:true});
    window.addEventListener("resize",jadwalPin);
    jadwalPin();setTimeout(jadwalPin,350);
    /* Salam fade-in 5 detik, lalu tanggal Hijriah dan BERHENTI di situ
       (Fariz 2026-12-30: tidak kembali ke Assalamualaikum).
       Tanggal mengikuti kalender Islam Aladhan (sama seperti beranda),
       format "21 Rajab 1448 H"; Intl islamic di WebView bisa jatuh ke
       tanggal Masehi, jadi tidak dipakai sebagai sumber utama. */
    function namaDepan(){
      try{
        var u=window.firebase&&firebase.auth&&firebase.auth().currentUser;
        if(!u)return "";
        var n=(u.displayName||"").trim();
        if(!n&&u.email)n=u.email.split("@")[0].replace(/[._-]+/g," ").trim();
        n=n.split(/\s+/)[0]||"";
        return n?n.charAt(0).toUpperCase()+n.slice(1):"";
      }catch(e){return "";}
    }
    var BULAN_HIJRI=["Muharram","Safar","Rabiul Awal","Rabiul Akhir","Jumadil Awal","Jumadil Akhir",
      "Rajab","Sya'ban","Ramadhan","Syawal","Dzulqa'dah","Dzulhijjah"];
    function kunciHariIni(){var d=new Date();return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate();}
    var teksHijriah="";
    try{
      var cacheH=JSON.parse(localStorage.getItem("religizzHijriah")||"null");
      if(cacheH&&cacheH.tanggal===kunciHariIni()&&cacheH.teks)teksHijriah=cacheH.teks;
    }catch(e){}
    function muatHijriah(){
      var d=new Date();
      var url="https://api.aladhan.com/v1/gToH/"+d.getDate()+"-"+(d.getMonth()+1)+"-"+d.getFullYear();
      fetch(url).then(function(r){return r.json();}).then(function(j){
        var h=j&&j.data&&j.data.hijri;if(!h)return;
        var bulan=BULAN_HIJRI[Number(h.month.number)-1]||h.month.en;
        teksHijriah=Number(h.day)+" "+bulan+" "+h.year+" H";
        try{localStorage.setItem("religizzHijriah",JSON.stringify({tanggal:kunciHariIni(),teks:teksHijriah}));}catch(e){}
        if(sudahHijriah)salam.textContent=teksHijriah;
      }).catch(function(){});
    }
    muatHijriah();
    var sudahHijriah=false;
    function paintSalam(){
      var nama=namaDepan();
      salam.textContent="Assalamualaikum"+(nama?", "+nama:"");
    }
    paintSalam();
    var cekNama=setInterval(function(){if(!sudahHijriah)paintSalam();},1000);
    /* Fade-in Assalamualaikum 5 detik sejak awal halaman (Fariz
       2026-12-30: justru tidak langsung muncul); setelah muncul
       penuh baru berganti tanggal Hijriah dan berhenti di situ. */
    var sisaFade=Math.max(0,5100-(Date.now()-(window.__hdrSalamMulai||Date.now())));
    setTimeout(function(){
      sudahHijriah=true;clearInterval(cekNama);
      salam.style.animation="none";
      salam.style.transition="opacity .35s ease";
      salam.style.opacity="0";
      setTimeout(function(){
        salam.textContent=teksHijriah||"";
        salam.style.opacity="1";
        if(!teksHijriah)muatHijriah();
      },180);
    },sisaFade);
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
      return{lat:-6.2088,lon:106.8456,nama:"Jakarta"};
    }
    function muatRiwayat(paksa){
      var lok=lokasiNotif();
      try{localStorage.setItem("religizzLokasiNotif",JSON.stringify(lok));}catch(e){}
      var kini=new Date(),items=bacaJson(KUNCI_LOKAL,[]).slice();
      var janjiArtikel=fetch("https://religizz-default-rtdb.asia-southeast1.firebasedatabase.app/religizzSite/articles.json")
        .then(function(r){return r.json();}).then(function(v){
          Object.keys(v||{}).forEach(function(id){
            var a=v[id]||{};
            items.push({id:"artikel-"+id,judul:"📰 Artikel baru: "+(a.judul||"Artikel Religizz"),
              isi:String(a.isi||"").replace(/\s+/g," ").slice(0,120),
              waktu:Number(a.createdAt||0),url:"./#artikel"});
          });
        }).catch(function(){});
      var janjiAdzan=fetch("https://api.aladhan.com/v1/calendar/"+kini.getFullYear()+"/"+(kini.getMonth()+1)+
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
                  waktu:waktu,url:"./#adzan"});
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
  /* SATU tombol mengambang bulat di atas menu bawah kanan (HP):
     klik mengembang Kiblat, Masjid, Makkah, Doa; klik lagi menutup. */
  if(!document.getElementById("menuApung")){
    var apung=document.createElement("nav");apung.id="menuApung";apung.setAttribute("aria-label","Menu cepat Religizz");
    var APUNG=[["tasbih","📿","Tasbih","tasbih.html"],["asma","🌟","Asmaul Husna","asmaul-husna.html"],
      ["kiblat","🧭","Kiblat","kiblat.html"],["masjid","🕌","Masjid","masjid.html"],
      ["makkah","🕋","Makkah","makkah-madinah.html"],["doa","🤲","Doa","doa.html"]];
    apung.innerHTML='<div class="ma-items">'+APUNG.map(function(n){
      var aktif=(n[0]==="tasbih"&&path.indexOf("tasbih.html")>-1)||(n[0]==="asma"&&path.indexOf("asmaul-husna.html")>-1)||(n[0]==="kiblat"&&path.indexOf("kiblat.html")>-1)||(n[0]==="masjid"&&path.indexOf("masjid.html")>-1)||(n[0]==="makkah"&&path.indexOf("makkah-madinah.html")>-1)||(n[0]==="doa"&&(path.indexOf("doa.html")>-1||path.indexOf("doa-detail.html")>-1));
      var isi='<span class="ma-ikon">'+n[1]+"</span>"+n[2];
      return '<a href="'+n[3]+'" data-apung="'+n[0]+'"'+(aktif?' class="aktif"':"")+" aria-label=\""+n[2]+"\">"+isi+"</a>";
    }).join("")+'</div><button type="button" id="btnApung" aria-expanded="false" aria-label="Buka menu cepat"><span class="ma-ikon">➕</span>Menu</button>';
    document.body.appendChild(apung);
    var btnApung=apung.querySelector("#btnApung");
    function tutupApung(){apung.classList.remove("buka");btnApung.setAttribute("aria-expanded","false");btnApung.setAttribute("aria-label","Buka menu cepat");}
    btnApung.onclick=function(e){
      e.stopPropagation();
      if(apung.classList.contains("buka"))tutupApung();
      else{apung.classList.add("buka");btnApung.setAttribute("aria-expanded","true");btnApung.setAttribute("aria-label","Tutup menu cepat");}
    };
    document.addEventListener("click",function(e){if(apung.classList.contains("buka")&&!apung.contains(e.target))tutupApung();});
    document.addEventListener("keydown",function(e){if(e.key==="Escape")tutupApung();});
  }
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
      path.indexOf("agenda.html")>-1?"agenda":
      (path.indexOf("quran.html")>-1||path.indexOf("surat.html")>-1)?"quran":
      (new URLSearchParams(location.search).get("pengaturan")==="1"?"pengaturan":"");
    bawah.querySelectorAll("a").forEach(function(a){a.classList.toggle("aktif",a.dataset.bawah===aktif);});
    var bpBawah=bawah.querySelector('[data-bawah="pengaturan"]');
    if(bpBawah)bpBawah.onclick=function(e){
      if(document.getElementById("panelPengaturan")){e.preventDefault();pg.click();}
    };
  }
  /* Tiba dari halaman lain: buka panel Akun/Pengaturan */
  var q=new URLSearchParams(location.search);
  if(q.get("akun")==="1"&&document.getElementById("panelAkun"))setTimeout(function(){akun.click();},400);
  if(q.get("pengaturan")==="1"&&document.getElementById("panelPengaturan"))setTimeout(function(){pg.click();},400);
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
