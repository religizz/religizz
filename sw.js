// Service worker Religizz: Web Push FCM (adzan meski web tertutup) + notifikasi lokal
try{
  importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js");
  importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js");
  firebase.initializeApp({"apiKey": "AIzaSyDNIrnpUe_GAvkrS-jm2Vk01tlwcUENnTk", "authDomain": "religizz.firebaseapp.com", "databaseURL": "https://religizz-default-rtdb.asia-southeast1.firebasedatabase.app", "projectId": "religizz", "storageBucket": "religizz.firebasestorage.app", "messagingSenderId": "525199010299", "appId": "1:525199010299:web:dce3d0a166ee8a2596c35e"});
  firebase.messaging().onBackgroundMessage(function(payload){
    var n=payload.notification||{},d=payload.data||{};
    self.registration.showNotification(n.title||d.title||"🕌 Religizz",{
      body:n.body||d.body||"Waktu sholat telah tiba.",
      icon:"icon.svg",badge:"icon.svg",tag:d.tag||"religizz-adzan",renotify:true,
      requireInteraction:true,vibrate:[800,300,800,300,800,300,1200],
      data:{url:d.url||"./"}});
  });
}catch(e){/* CDN Firebase gagal: SW tetap terpasang, klik notifikasi tetap jalan */}
var CACHE="religizz-cache-v138-lanjutSilangAkun";
var PRECACHE=["./","index.html","quran.html","sholat.html","agenda.html","menu.html","doa.html","doa-detail.html","surat.html","kiblat.html","masjid.html","makkah-madinah.html","tasbih.html","asmaul-husna.html","zakat.html","syahadat.html","audio/c9f57078.txt?v=20261231cowo1","audio/223aa000.txt?v=20261231cowo1","audio/eafd297d.txt?v=20261231cowo1","ikon3d/zakat.svg?v=20261231zakat1","ikon3d/syahadat-hd3d.svg?v=20270101hd3d1","akun.html","edit-profil.html","pengaturan.html?v=20270102editProfilLogin1","daftar-masuk.html","premium-saya.html","notifikasi-otomatis.html","newsletter-gratis.html","kalender-hijriah.html","tempat-halal-masjid.html","widget.html","bahasa.html","pengaturan-sistem.html","tentang.html","tata-kelola-perusahaan.html","kebijakan.html","kirim-ke-teman.html","tanggapan.html","pengaturan-bersama.js?v=20270101akunhalaman1","panduan-sholat.html","artikel.html","pengaturan-adzan.html","tema-krem.css?v=20270101geser1","header-bersama.js?v=20270101akunBawah1","akun-bersama.js?v=20270102lanjutSilangAkun1","ikon.js?v=20261230cepat1","doa-bersama.js","quran-bersama.js?v=20270101klik2x1","font-arab.js?v=20270101quranDaftar1","lokasi-nama.js","latin-bersama.js?v=20270101quranDaftar1","bahasa.js?v=20270101akunTanpaBahasa1","data-quran/daftar.json","data-quran/1.json","ikon3d/adzan.svg?v=20261231adzan1","ikon3d/translate.svg?v=20261230translate1","icon.svg","manifest.webmanifest","ikon3d/beads.svg?v=20261230cepat1","ikon3d/book.svg?v=20261230cepat1","ikon3d/checkCircle.svg?v=20261230cepat1","ikon3d/clock.svg?v=20261230cepat1","ikon3d/compass.svg?v=20261230cepat1","ikon3d/doa.svg?v=20261230cepat1","ikon3d/gear.svg?v=20261230cepat1","ikon3d/home.svg?v=20261230cepat1","ikon3d/kaaba.svg?v=20261230cepat1","ikon3d/kneeling.svg?v=20261230cepat1","ikon3d/moon.svg?v=20261230cepat1","ikon3d/mosque.svg?v=20261230cepat1","ikon3d/news.svg?v=20261230cepat1","ikon3d/sparkles.svg?v=20261230cepat1","ikon-apple.svg?v=20261230cepat1","font-kemenag.css?v=20261230cepat1"];
self.addEventListener("install",function(e){self.skipWaiting();e.waitUntil(caches.open(CACHE).then(function(c){return Promise.all(PRECACHE.map(function(u){return c.add(u).catch(function(){});}));}));});
self.addEventListener("activate",function(e){e.waitUntil(Promise.all([self.clients.claim(),caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==CACHE&&k!=="religizz-quran-offline-v1";}).map(function(k){return caches.delete(k);}));})]));});
self.addEventListener("fetch",function(e){
  var req=e.request;
  if(req.method!=="GET")return;
  var u;try{u=new URL(req.url);}catch(err){return;}
  if(u.origin!==self.location.origin)return;
  if(/\.txt$/.test(u.pathname)||u.pathname.indexOf("/audio/")>=0)return;
  /* Aset statis (JS/CSS/ikon/font): cache-first, versi di query string
     memastikan versi baru tetap terambil. HTML: network-first. */
  var aset=/\.(js|css|svg|webp|png|jpg|jpeg|woff2|webmanifest|json)$/.test(u.pathname);
  if(aset){
    e.respondWith(caches.match(req).then(function(hit){
      if(hit)return hit;
      return fetch(req).then(function(res){
        if(res&&res.ok){var salin=res.clone();caches.open(CACHE).then(function(c){c.put(req,salin);});}
        return res;
      });
    }));
    return;
  }
  /* HTML: tampil dari cache dulu, segarkan di latar (stale-while-
     revalidate) supaya pindah menu tidak menunggu jaringan. */
  e.respondWith(caches.match(req,{ignoreSearch:true}).then(function(hit){
    var jaringan=fetch(req).then(function(res){
      if(res&&res.ok){var salin=res.clone();caches.open(CACHE).then(function(c){c.put(req,salin);});}
      return res;
    });
    if(hit){e.waitUntil(jaringan.catch(function(){}));return hit;}
    return jaringan.catch(function(){
      if(req.mode==="navigate")return caches.match("index.html");
      return new Response("",{status:504});
    });
  }));
});
self.addEventListener("notificationclick",function(e){
  e.notification.close();
  var tujuan=(e.notification.data&&e.notification.data.url)||"./";
  try{tujuan=new URL(tujuan,self.registration.scope).href;}catch(err){}
  e.waitUntil(clients.matchAll({type:"window",includeUncontrolled:true}).then(function(list){
    for(var i=0;i<list.length;i++){
      var klien=list[i];
      if("navigate" in klien){
        return klien.navigate(tujuan).then(function(k){
          return (k||klien).focus();
        }).catch(function(){
          if("focus" in klien)return klien.focus();
          if(clients.openWindow)return clients.openWindow(tujuan);
        });
      }
      if("focus" in klien)return klien.focus();
    }
    if(clients.openWindow)return clients.openWindow(tujuan);
  }));
});
