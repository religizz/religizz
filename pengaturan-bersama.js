/* Halaman Akun/Pengaturan Religizz Pro — aksi bersama sub-halaman. */
(function(){
"use strict";
function status(t){var el=document.querySelector("[data-status]");if(el)el.textContent=t||"";}
function bagikan(judul,teks){
  var url="https://religizz.my.id/";
  if(navigator.share){navigator.share({title:judul,text:teks,url:url}).catch(function(){});return;}
  if(navigator.clipboard&&navigator.clipboard.writeText)
    navigator.clipboard.writeText(teks+" "+url).then(function(){status("✅ Link Religizz Pro disalin.");},
      function(){status("Bagikan link ini ya: "+url);});
  else status("Bagikan link ini ya: "+url);
}
document.querySelectorAll("[data-aksi]").forEach(function(btn){
  btn.addEventListener("click",function(){
    var a=btn.getAttribute("data-aksi");
    if(a==="bagikan")bagikan("Religizz Pro","Yuk pakai Religizz Pro: jadwal sholat, adzan, Quran, doa, dan masjid terdekat.");
    else if(a==="kirim-tanggapan"){
      var t=(document.getElementById("pgTanggapan")||{}).value||"";
      if(!t.trim()){status("Tulis tanggapannya dulu ya.");return;}
      bagikan("Tanggapan Religizz Pro",t.trim());
    }
    else if(a==="izin-notif"){
      if(!("Notification" in window)){status("Browser ini tidak mendukung notifikasi. Di APK, aktifkan lewat tombol lonceng.");return;}
      Notification.requestPermission().then(function(p){
        status(p==="granted"?"✅ Notifikasi aktif.":"Izin notifikasi belum diberikan. Aktifkan dari pengaturan HP/browser ya.");
        segarkanNotif();
      });
    }
    else if(a==="tema-terang"||a==="tema-gelap"){
      var gelap=a==="tema-gelap";
      try{localStorage.setItem("religizzTema",gelap?"gelap":"terang");}catch(e){}
      if(gelap)document.documentElement.dataset.tema="gelap";
      else delete document.documentElement.dataset.tema;
      status(gelap?"🌙 Mode gelap aktif.":"☀️ Mode terang aktif.");
    }
  });
});
function segarkanNotif(){
  var el=document.getElementById("pgStatusNotif");if(!el)return;
  if(/ReligizzApp\//.test(navigator.userAgent))
    el.textContent="Di aplikasi, status notifikasi adzan terlihat dari tombol lonceng di header dan halaman Adzan.";
  else if(!("Notification" in window))el.textContent="Browser ini tidak mendukung notifikasi web.";
  else el.textContent=Notification.permission==="granted"
    ?"✅ Notifikasi web aktif di perangkat ini."
    :"Notifikasi web belum aktif di perangkat ini.";
}
segarkanNotif();
/* Bahasa */
var wadah=document.querySelector("[data-bahasa-pilihan]");
if(wadah){
  var cur="id";try{cur=localStorage.getItem("religizzBahasa")||"id";}catch(e){}
  [["id","Indonesia"],["en","English"],["ar","العربية"],["ms","Melayu"]].forEach(function(b){
    var btn=document.createElement("button");btn.type="button";
    btn.textContent=(b[0]===cur?"✓ ":"")+b[1];
    if(b[0]===cur)btn.className="aktif";
    btn.onclick=function(){try{localStorage.setItem("religizzBahasa",b[0]);}catch(e){}location.reload();};
    wadah.appendChild(btn);
  });
}
/* Kalender Hijriah */
var hij=document.getElementById("pgHijriah");
if(hij){
  try{
    var fmt=new Intl.DateTimeFormat("id-ID-u-ca-islamic",{weekday:"long",day:"numeric",month:"long",year:"numeric"});
    hij.innerHTML="Hari ini: <b>"+fmt.format(new Date())+"</b>";
    var kal=document.getElementById("pgKalender");
    if(kal){
      var html="<h2>7 hari ke depan</h2>";
      for(var i=1;i<=7;i++){var d=new Date(Date.now()+i*864e5);
        html+="<p style='margin:6px 0'>"+fmt.format(d)+"</p>";}
      kal.innerHTML=html;
    }
  }catch(e){hij.textContent="Kalender Hijriah tidak didukung browser ini.";}
}
})();
