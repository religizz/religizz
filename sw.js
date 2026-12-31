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
var CACHE="religizz-cache-v78-syahadat-cowo";
var PRECACHE=["./","index.html","quran.html","sholat.html","agenda.html","menu.html","doa.html","doa-detail.html","surat.html","kiblat.html","masjid.html","makkah-madinah.html","tasbih.html","asmaul-husna.html","zakat.html","syahadat.html","audio/c9f57078.txt?v=20261231cowo1","audio/223aa000.txt?v=20261231cowo1","audio/eafd297d.txt?v=20261231cowo1","ikon3d/zakat.svg?v=20261231zakat1","ikon3d/syahadat.svg?v=20261231zakat1","panduan-sholat.html","artikel.html","pengaturan-adzan.html","tema-krem.css?v=20261231fiturjarak1","header-bersama.js?v=20261231zakat1","akun-bersama.js?v=20261230logout1","ikon.js?v=20261230cepat1","doa-bersama.js","quran-bersama.js?v=20261231offline2","font-arab.js","lokasi-nama.js","latin-bersama.js","bahasa.js?v=20261231zakat1","data-quran/daftar.json","data-quran/1.json","data-quran/2.json","data-quran/3.json","data-quran/4.json","data-quran/5.json","data-quran/6.json","data-quran/7.json","data-quran/8.json","data-quran/9.json","data-quran/10.json","data-quran/11.json","data-quran/12.json","data-quran/13.json","data-quran/14.json","data-quran/15.json","data-quran/16.json","data-quran/17.json","data-quran/18.json","data-quran/19.json","data-quran/20.json","data-quran/21.json","data-quran/22.json","data-quran/23.json","data-quran/24.json","data-quran/25.json","data-quran/26.json","data-quran/27.json","data-quran/28.json","data-quran/29.json","data-quran/30.json","data-quran/31.json","data-quran/32.json","data-quran/33.json","data-quran/34.json","data-quran/35.json","data-quran/36.json","data-quran/37.json","data-quran/38.json","data-quran/39.json","data-quran/40.json","data-quran/41.json","data-quran/42.json","data-quran/43.json","data-quran/44.json","data-quran/45.json","data-quran/46.json","data-quran/47.json","data-quran/48.json","data-quran/49.json","data-quran/50.json","data-quran/51.json","data-quran/52.json","data-quran/53.json","data-quran/54.json","data-quran/55.json","data-quran/56.json","data-quran/57.json","data-quran/58.json","data-quran/59.json","data-quran/60.json","data-quran/61.json","data-quran/62.json","data-quran/63.json","data-quran/64.json","data-quran/65.json","data-quran/66.json","data-quran/67.json","data-quran/68.json","data-quran/69.json","data-quran/70.json","data-quran/71.json","data-quran/72.json","data-quran/73.json","data-quran/74.json","data-quran/75.json","data-quran/76.json","data-quran/77.json","data-quran/78.json","data-quran/79.json","data-quran/80.json","data-quran/81.json","data-quran/82.json","data-quran/83.json","data-quran/84.json","data-quran/85.json","data-quran/86.json","data-quran/87.json","data-quran/88.json","data-quran/89.json","data-quran/90.json","data-quran/91.json","data-quran/92.json","data-quran/93.json","data-quran/94.json","data-quran/95.json","data-quran/96.json","data-quran/97.json","data-quran/98.json","data-quran/99.json","data-quran/100.json","data-quran/101.json","data-quran/102.json","data-quran/103.json","data-quran/104.json","data-quran/105.json","data-quran/106.json","data-quran/107.json","data-quran/108.json","data-quran/109.json","data-quran/110.json","data-quran/111.json","data-quran/112.json","data-quran/113.json","data-quran/114.json","ikon3d/adzan.svg?v=20261231adzan1","ikon3d/translate.svg?v=20261230translate1","icon.svg","manifest.webmanifest","ikon3d/beads.svg?v=20261230cepat1","ikon3d/book.svg?v=20261230cepat1","ikon3d/checkCircle.svg?v=20261230cepat1","ikon3d/clock.svg?v=20261230cepat1","ikon3d/compass.svg?v=20261230cepat1","ikon3d/doa.svg?v=20261230cepat1","ikon3d/gear.svg?v=20261230cepat1","ikon3d/home.svg?v=20261230cepat1","ikon3d/kaaba.svg?v=20261230cepat1","ikon3d/kneeling.svg?v=20261230cepat1","ikon3d/moon.svg?v=20261230cepat1","ikon3d/mosque.svg?v=20261230cepat1","ikon3d/news.svg?v=20261230cepat1","ikon3d/sparkles.svg?v=20261230cepat1","ikon-apple.svg?v=20261230cepat1","font-kemenag.css?v=20261230cepat1"];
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
  e.respondWith(fetch(req).then(function(res){
    if(res&&res.ok){var salin=res.clone();caches.open(CACHE).then(function(c){c.put(req,salin);});}
    return res;
  }).catch(function(){
    return caches.match(req,{ignoreSearch:true}).then(function(hit){
      if(hit)return hit;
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
