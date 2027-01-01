/* QURAN BERSAMA RELIGIZZ — daftar 114 surat (quran.html) + pembaca tiap
   surat (surat.html?no=N&ayat=M). Dipindah dari Beranda 2026-12-28 atas
   permintaan Fariz: Quran halaman baru, tiap surat halaman baru.
   Penanda terakhir/📌 memakai akun (akun-bersama.js) dan sinkron antar HP.
   Header tetap satu sama semua halaman (header-bersama.js). */
(function(){
"use strict";
const $=id=>document.getElementById(id);
const esc=x=>String(x==null?"":x).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
// Quran
let daftarSurah=[];
/* Data Quran lokal (data-quran/*.json, Fariz 2026-12-31): 114 surat +
   ayat + latin + terjemahan tersimpan di situs sendiri, jadi di APK
   ikut cache halaman offline dan di web ikut cache service worker.
   Sekali dibuka online, Quran bisa dibaca tanpa internet. */
async function muatDaftarSurah(){
  if(daftarSurah.length)return daftarSurah;
  try{
    const r=await fetch("data-quran/daftar.json");if(!r.ok)throw 0;
    daftarSurah=await r.json();
    if($("surahList"))paintSurah($("cariSurah")?$("cariSurah").value:"");
  }catch(e){if($("surahList"))$("surahList").innerHTML='<p class="note">Gagal memuat daftar surah, cek koneksi lalu refresh.</p>';}
  return daftarSurah;
}
let unduhOfflineJalan=false;
function statusOfflineQuran(teks){
  let el=$("quranOfflineStatus");
  if(!el){const list=$("surahList");if(!list)return;
    el=document.createElement("p");el.id="quranOfflineStatus";el.className="note";
    el.style.cssText="font-weight:800;color:#1e7a46;margin:10px 0";
    list.parentNode.insertBefore(el,list);}
  el.textContent=teks;
}
/* Unduh semua surat di latar belakang supaya tersimpan offline
   (cache APK / service worker). Audio tetap online. */
async function unduhQuranOffline(){
  if(unduhOfflineJalan||!$("surahList"))return;
  /* APK 5.8+: data 114 surat terbundel di aplikasi, offline sejak
     terpasang tanpa unduh. APK lama tidak punya fungsi jembatan ini. */
  try{
    if(window.ReligizzAndroid&&ReligizzAndroid.quranOfflineSiap&&ReligizzAndroid.quranOfflineSiap()){
      statusOfflineQuran("✓ Quran tersimpan di aplikasi — bisa dibaca offline");return;
    }
  }catch(e){}
  if(!navigator.onLine){statusOfflineQuran("📖 Mode offline — surat yang sudah tersimpan bisa dibaca");return;}
  unduhOfflineJalan=true;
  statusOfflineQuran("⏳ Mengunduh Quran untuk offline… 0/114 surat");
  let selesai=0,gagal=0,berikut=1;
  /* Simpan eksplisit ke Cache Storage dan tunggu selesai menulis,
     bukan sekadar fetch berhasil (status lama bisa bohong). */
  let cacheQ=null;
  try{if(window.caches)cacheQ=await caches.open("religizz-quran-offline-v1");}catch(e){}
  async function pekerja(){
    while(berikut<=114){
      const no=berikut++,url="data-quran/"+no+".json";
      try{
        const r=await fetch(url);if(!r.ok)throw 0;
        if(cacheQ)await cacheQ.put(url,r.clone());
        const d=await r.json();if(!d||!d.ayat||!d.ayat.length)throw 0;
      }catch(e){gagal++;}
      selesai++;
      if(selesai%10===0||selesai===114)
        statusOfflineQuran("⏳ Mengunduh Quran untuk offline… "+selesai+"/114 surat");
    }
  }
  await Promise.all([pekerja(),pekerja(),pekerja(),pekerja()]);
  /* Verifikasi benar-benar tersimpan sebelum bilang tersimpan. */
  let terverifikasi=0;
  if(cacheQ){
    for(let no=1;no<=114;no++){
      try{if(await cacheQ.match("data-quran/"+no+".json"))terverifikasi++;}catch(e){}
    }
  }
  unduhOfflineJalan=false;
  if(!gagal&&(!cacheQ||terverifikasi>=114)){
    try{localStorage.setItem("religizzQuranOffline","114");}catch(e){}
    statusOfflineQuran("✓ Quran tersimpan — bisa dibaca offline");
  }else statusOfflineQuran("📖 Baru "+terverifikasi+"/114 surat tersimpan offline, buka halaman ini lagi saat online sampai selesai.");
}
const ALIAS_SURAH={1:"alfatihah fatihah",2:"albaqarah baqarah",3:"aliimran imran",18:"alkahfi kahfi",19:"maryam",36:"yasin yasiin",55:"arrahman rahman",56:"alwaqiah waqiah",67:"almulk mulk",78:"annaba naba",97:"alqadr qadr lailatulqadar",105:"alfil fil",108:"alkautsar kautsar",112:"alikhlas ikhlas",113:"alfalaq falaq",114:"annas nas"};
const normSurah=x=>String(x||"").toLowerCase().replace(/[^a-z0-9]/g,"");
/* Terbaru: surat yang baru dibaca (Fariz 2027-01-01), tersimpan lokal,
   terbaru paling depan, tanpa dobel, maks 10. */
function ambilTerbaru(){try{const v=JSON.parse(localStorage.getItem("religizzQuranTerbaru")||"[]");return Array.isArray(v)?v:[];}catch(e){return[];}}
function catatTerbaru(no,nama,ayat){
  try{
    let list=ambilTerbaru().filter(x=>x&&x.no!==no);
    list.unshift({no:no,nama:nama,ayat:ayat||1,waktu:Date.now()});
    localStorage.setItem("religizzQuranTerbaru",JSON.stringify(list.slice(0,10)));
  }catch(e){}
}
function paintTerbaru(){
  const box=$("quranTerbaru");if(!box)return;
  const list=ambilTerbaru();
  if(!list.length){box.innerHTML='<p class="note" style="margin:6px 0 0">Belum ada surat yang dibaca. Surat yang kamu buka akan muncul di sini.</p>';return;}
  box.innerHTML='<div class="terbaru-geser">'+list.map(x=>{
    const s=daftarSurah.find(y=>y.number===x.no);
    const nama=x.nama||(s?(s.namaIndo||s.englishName):("Surat "+x.no));
    return '<a class="terbaru-item" href="surat.html?no='+x.no+(x.ayat&&x.ayat>1?'&ayat='+x.ayat:'')+'"><span class="surah-no">'+x.no+'</span><span class="surah-info"><b>'+esc(nama)+'</b><small>'+(x.ayat&&x.ayat>1?'Ayat '+x.ayat:'Mulai dari awal')+'</small></span></a>';
  }).join("")+'</div>';
}
/* Awal tiap juz (surat:ayat) standar mushaf Madinah */
const AWAL_JUZ=[[1,1],[2,142],[2,253],[3,93],[4,24],[4,148],[5,82],[6,111],[7,88],[8,41],[9,93],[11,6],[12,53],[15,1],[17,1],[18,75],[21,1],[23,1],[25,21],[27,56],[29,46],[33,31],[36,28],[39,32],[41,47],[46,1],[51,31],[58,1],[67,1],[78,1]];
let filterDaftarQuran="surat";
function namaSuratNo(no){const s=daftarSurah.find(x=>x.number===no);return s?(s.namaIndo||s.englishName):("Surat "+no);}
function akhirJuz(i){
  if(i>=29)return[114,6];
  let[no,ayat]=AWAL_JUZ[i+1];ayat--;
  if(ayat<1){no--;const s=daftarSurah.find(x=>x.number===no);ayat=s?s.numberOfAyahs:1;}
  return[no,ayat];
}
function paintJuz(q){
  const nq=normSurah(q);
  const grup=AWAL_JUZ.map((awal,i)=>{
    const akhir=akhirJuz(i);
    /* Surat-surat yang termasuk juz ini: dari surat awal s.d. surat akhir,
       dengan rentang ayatnya di dalam juz ini (Fariz 2027-01-01). */
    const suratJuz=[];
    for(let no=awal[0];no<=akhir[0];no++){
      const s=daftarSurah.find(x=>x.number===no);if(!s)continue;
      const ayatMulai=no===awal[0]?awal[1]:1;
      const ayatAkhir=no===akhir[0]?akhir[1]:s.numberOfAyahs;
      suratJuz.push({s:s,ayatMulai:ayatMulai,ayatAkhir:ayatAkhir});
    }
    const cocokJuz=!nq||("juz"+(i+1)).includes(nq)||String(i+1)===nq;
    const cocokSurat=x=>!nq||normSurah(x.s.englishName).includes(nq)||normSurah(x.s.namaIndo).includes(nq)||normSurah(x.s.artiIndo).includes(nq)||(ALIAS_SURAH[x.s.number]||"").split(" ").some(a=>a.includes(nq))||String(x.s.number)===nq;
    const tampil=cocokJuz?suratJuz:suratJuz.filter(cocokSurat);
    if(!tampil.length)return"";
    const kartu=tampil.map(x=>{
      const s=x.s,sebagian=x.ayatMulai>1||x.ayatAkhir<s.numberOfAyahs;
      const rentang=sebagian?("Ayat "+x.ayatMulai+"–"+x.ayatAkhir+" di juz ini"):(s.numberOfAyahs+" ayat");
      return '<a class="surah-item" href="surat.html?no='+s.number+(x.ayatMulai>1?'&ayat='+x.ayatMulai:'')+'"><span class="surah-no">'+s.number+'</span><span class="surah-info"><b>'+esc(s.namaIndo||s.englishName)+'</b><small>'+esc(s.artiIndo||s.englishNameTranslation)+' · '+rentang+' · '+(s.revelationType==="Meccan"?"Makkiyah":"Madaniyah")+'</small></span><span class="surah-arab">'+esc(s.name)+'</span></a>';
    }).join("");
    return '<section class="juz-grup" aria-label="Juz '+(i+1)+'"><h3>Juz '+(i+1)+'</h3><div class="juz-kartu">'+kartu+'</div></section>';
  }).join("");
  $("surahList").innerHTML=grup||'<p class="note">Juz tidak ditemukan.</p>';
}
function paintSurah(q){
  if(filterDaftarQuran==="juz"){paintJuz(q);return;}
  const nq=normSurah(q);
  const list=daftarSurah.filter(s=>!nq||normSurah(s.englishName).includes(nq)||normSurah(s.namaIndo).includes(nq)||normSurah(s.artiIndo).includes(nq)||normSurah(s.englishNameTranslation).includes(nq)||(ALIAS_SURAH[s.number]||"").split(" ").some(a=>a.includes(nq))||String(s.number)===nq);
  $("surahList").innerHTML=list.map(s=>'<a class="surah-item" href="surat.html?no='+s.number+'"><span class="surah-no">'+s.number+'</span><span class="surah-info"><b>'+esc(s.namaIndo||s.englishName)+'</b><small>'+esc(s.artiIndo||s.englishNameTranslation)+' · '+s.numberOfAyahs+' ayat · '+(s.revelationType==="Meccan"?"Makkiyah":"Madaniyah")+'</small></span><span class="surah-arab">'+esc(s.name)+'</span></a>').join("")||'<p class="note">Surah tidak ditemukan.</p>';
}
const ANGKA_ARAB="٠١٢٣٤٥٦٧٨٩";
const angkaArab=n=>String(n).split("").map(d=>ANGKA_ARAB[Number(d)]).join("");
const akhirAyat=n=>'<span class="akhir-ayat" aria-label="Akhir ayat '+n+'">'+angkaArab(n)+'</span>';
function warnaTajwid(teks){
  // Format API AlQuran Cloud: [h:1[ٱ] atau [l[ل] — kode, nomor opsional, lalu huruf di dalam kurung
  const WARNA={h:"#9333ea",s:"#9333ea",l:"#9333ea",f:"#9333ea",c:"#9333ea",
    n:"#c0392b",p:"#c0392b",m:"#c0392b",o:"#c0392b",q:"#2563eb",
    g:"#1e7a46",a:"#1e7a46",u:"#1e7a46",w:"#1e7a46",d:"#1e7a46",b:"#1e7a46",i:"#1e7a46"};
  return esc(teks).replace(/\[([a-z])(?::\d+)?\[([^\]]*)\]/g,
    (m,k,isi)=>'<span style="color:'+(WARNA[k]||"#9333ea")+'">'+isi+'</span>');
}
async function bukaSurah(no,keAyat){
  hentikanPutarSurat();if(audioAyat){audioAyat.pause();resetAudioBtn();}
  $("quranIsi").innerHTML='<p class="note">⏳ Memuat surah…</p>';
  try{
    const r=await fetch("data-quran/"+no+".json");if(!r.ok)throw 0;
    const d=await r.json();
    const arab={number:d.no,name:d.namaArab,englishName:d.nama,englishNameTranslation:d.artiNama,
      revelationType:d.turun,numberOfAyahs:d.jumlah,
      ayahs:d.ayat.map((a,i)=>({number:a[0],numberInSurah:i+1,juz:a[1],page:a[2],text:a[3]}))};
    const latin={ayahs:d.ayat.map(a=>({text:a[4]}))};
    const arti={ayahs:d.ayat.map(a=>({text:a[5]}))};
    const infoIndo=daftarSurah.find(x=>x.number===arab.number)||{};
    surahAktif={no:arab.number,nama:infoIndo.namaIndo||arab.englishName,namaArab:arab.name,artiNama:infoIndo.artiIndo||arab.englishNameTranslation,turun:arab.revelationType,jumlah:arab.numberOfAyahs,
      halaman:(arab.ayahs[arab.ayahs.length-1].page-arab.ayahs[0].page+1),
      ayat:arab.ayahs.map((a,i)=>({no:a.numberInSurah,global:a.number,juz:a.juz,halaman:a.page,arab:bersihArab(a.text),latin:latin.ayahs[i].text,arti:arti.ayahs[i].text}))};
    catatTerbaru(arab.number,surahAktif.nama,keAyat||1);
    const penanda=ambilPenanda();
    $("quranIsi").innerHTML=""
     +'<div id="pemutarSurat"><button type="button" id="btnTutupPemutar" aria-label="Tutup media player" title="Tutup media player">✕</button><div class="baris-nama-pemutar"><span id="namaSuratPemutar">'+arab.number+'. '+esc(surahAktif.nama)+'</span></div>'
     +'<div class="baris-status-pemutar"><span id="statusPemutar">Putar</span><span id="infoAyatDiputar">'+arab.numberOfAyahs+' ayat · Mishary Alafasy</span></div>'
     +'<span class="bar-ayat"><span id="isiBarAyat" style="display:block"></span></span>'
     +'<div class="baris-tombol-pemutar"><button type="button" id="btnAyatSebelum" class="btn-nav-ayat" disabled aria-label="Ayat sebelumnya" title="Ayat sebelumnya"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5h2.4v14H6zM20 5.8v12.4c0 .9-1 1.5-1.8 1L9.6 12.9a1.15 1.15 0 0 1 0-1.8l8.6-6.3c.8-.5 1.8.1 1.8 1z"/></svg></button>'
     +'<span class="grup-kanan-pemutar"><button type="button" id="btnPutarSurat" aria-label="Putar surat ini" title="Putar / Jeda"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13c0 .9 1 1.5 1.8 1l9.7-6.5a1.15 1.15 0 0 0 0-2L9.8 4.5C9 4 8 4.6 8 5.5z"/></svg></button><button type="button" id="btnStopSurat" disabled aria-label="Stop" title="Stop">⏹</button><button type="button" id="btnAyatBerikut" class="btn-nav-ayat" disabled aria-label="Ayat berikutnya" title="Ayat berikutnya"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15.6 5H18v14h-2.4zM4 5.8v12.4c0 .9 1 1.5 1.8 1l8.6-6.3a1.15 1.15 0 0 0 0-1.8L5.8 4.8C5 4.3 4 4.9 4 5.8z"/></svg></button></span></div></div>'
     +(arab.number!==1&&arab.number!==9?'<div class="bismillah-awal"><div class="arab">بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ</div><div class="latin">Bismillāhir-rahmānir-rahīm.</div><div class="arti">Dengan nama Allah Yang Maha Pengasih lagi Maha Penyayang.</div></div>':'')
     +arab.ayahs.map((a,i)=>{
       const ditandai=penanda&&penanda.surah===arab.number&&penanda.ayat===a.numberInSurah;
       const penandaTersimpan=!!(window.ReligizzAkun&&ReligizzAkun.data().quran&&ReligizzAkun.data().quran.penanda&&ReligizzAkun.data().quran.penanda[arab.number+"_"+a.numberInSurah]);
       return '<div class="ayat'+(ditandai?" ayat-penanda":"")+'" id="ayat-'+a.numberInSurah+'"><span class="nomor">'+a.numberInSurah+'</span>'
       +(ditandai?'<span class="label-penanda">🔖 Terakhir dibaca</span>':"")
       +(penandaTersimpan?'<span class="label-penanda">📌 Penanda</span>':"")
       +'<div class="arab">'+warnaTajwid(a.text)+' '+akhirAyat(a.numberInSurah)+'</div>'
       +'<div class="latin">'+esc(latin.ayahs[i].text)+'</div><div class="arti">'+esc(arti.ayahs[i].text)+'</div>'
       +'<button type="button" class="btn-tools-ayat" data-tools-ayat="'+a.numberInSurah+'" aria-expanded="false" aria-label="Tampilkan tombol ayat '+a.numberInSurah+'"><span aria-hidden="true">⋯</span><small>Menu ayat</small><span class="panah-tools" aria-hidden="true">⌄</span></button>'
       +'<div class="ayat-tools">'
       +'<button type="button" data-tool="audio" data-ayat="'+a.numberInSurah+'" title="Dengarkan ayat ini saja"><span class="audio-ikon">🔊</span><small>Audio</small></button>'
       +'<button type="button" data-tool="mulai" data-ayat="'+a.numberInSurah+'" title="Putar dari ayat ini sampai akhir surat"><span>▶️</span><small>Mulai</small></button>'
       +'<button type="button" data-tool="penanda" data-ayat="'+a.numberInSurah+'" title="Tandai terakhir dibaca (akun)">🔖<small>Terakhir</small></button>'
       +'<button type="button" data-tool="tandai" data-ayat="'+a.numberInSurah+'" class="'+(penandaTersimpan?"penanda-tersimpan":"")+'" aria-pressed="'+penandaTersimpan+'" title="'+(penandaTersimpan?"Penanda tersimpan — ketuk untuk menghapus":"Penanda ayat (akun)")+'">📌<small>Penanda</small></button>'
       +'<button type="button" data-tool="copy" data-ayat="'+a.numberInSurah+'" title="Copy ayat">📋<small>Copy</small></button>'
       +'<button type="button" data-tool="share" data-ayat="'+a.numberInSurah+'" title="Bagikan ayat">📤<small>Share</small></button>'
       +'<button type="button" data-tool="mata" data-ayat="'+a.numberInSurah+'" title="Sembunyikan/tampilkan latin & terjemahan"><span class="mata-ikon">👁️</span><small>Latin</small></button>'
       +'<button type="button" data-tool="info" data-ayat="'+a.numberInSurah+'" title="Rincian ayat & surah">ℹ️<small>Rincian</small></button>'
       +'</div></div>';}).join("");
    document.querySelectorAll("[data-tool]").forEach(b=>b.onclick=()=>toolAyat(b.dataset.tool,Number(b.dataset.ayat),b));
    /* Menu ayat: klik kartu ayat -> pop-up sheet dari bawah (Fariz 2027-01-01) */
    let latar=$("sheetAyatLatar"),sheet=$("sheetAyat");
    if(!sheet){
      latar=document.createElement("div");latar.id="sheetAyatLatar";
      sheet=document.createElement("div");sheet.id="sheetAyat";sheet.setAttribute("role","dialog");sheet.setAttribute("aria-label","Menu ayat");
      sheet.innerHTML='<div class="pegangan"></div><div class="kepala-sheet"><b id="judulSheetAyat">Menu ayat</b><button type="button" id="btnTutupSheet" aria-label="Tutup menu ayat">✕</button></div><div id="isiSheetAyat"></div>';
      document.body.appendChild(latar);document.body.appendChild(sheet);
      latar.onclick=tutupSheetAyat;
      sheet.querySelector("#btnTutupSheet").onclick=tutupSheetAyat;
    }
    function tutupSheetAyat(){sheet.classList.remove("buka");latar.classList.remove("buka");}
    window.__tutupSheetAyat=tutupSheetAyat;
    document.querySelectorAll("#quranIsi .ayat").forEach(el=>{
      let timerKlik=null,klikTerakhir=0;
      const bukaMenuAyat=()=>{
        const no=Number(el.id.replace("ayat-",""));
        const tools=el.querySelector(".ayat-tools");if(!tools)return;
        $("judulSheetAyat").textContent="Menu ayat "+no+" — "+surahAktif.nama;
        const isi=$("isiSheetAyat");isi.innerHTML="";
        const salin=tools.cloneNode(true);salin.classList.add("buka");
        salin.querySelectorAll("[data-tool]").forEach(b=>b.onclick=()=>{
          toolAyat(b.dataset.tool,Number(b.dataset.ayat),b);
          if(["penanda","tandai","copy","share","info","mulai"].indexOf(b.dataset.tool)>-1)tutupSheetAyat();
        });
        isi.appendChild(salin);
        latar.classList.add("buka");sheet.classList.add("buka");
      };
      el.onclick=e=>{
        if(e.target.closest("button,a"))return;
        const sekarang=Date.now();
        if(sekarang-klikTerakhir<350){ /* klik 2x: otomatis menandai */
          klikTerakhir=0;clearTimeout(timerKlik);tutupSheetAyat();
          tandaiTerakhir(Number(el.id.replace("ayat-","")));return;
        }
        klikTerakhir=sekarang;
        clearTimeout(timerKlik);
        timerKlik=setTimeout(()=>{klikTerakhir=0;bukaMenuAyat();},350);
      };
      el.ondblclick=e=>{if(e.target.closest("button,a"))return;e.preventDefault();};
    });
    $("btnTutupPemutar").onclick=()=>{hentikanPutarSurat();document.body.classList.add("sembunyi-pemutar");const v=$("atasSuara");if(v){v.classList.remove("aktif");v.setAttribute("aria-pressed","false");}};
    $("btnPutarSurat").onclick=togglePutarSurat;
    $("btnAyatSebelum").onclick=()=>{if(putarSuratState)mainkanAyatSurat(Math.max(0,putarSuratState.idx-1),true);};
    $("btnAyatBerikut").onclick=()=>{if(putarSuratState)mainkanAyatSurat(putarSuratState.idx+1,true);};
    $("btnStopSurat").onclick=()=>{hentikanPutarSurat();toastQuran("⏹ Pemutaran surat dihentikan");};
    const hdr=document.querySelector("header");if(hdr)$("pemutarSurat").style.top=(hdr.offsetHeight+8)+"px";
    document.title=arab.number+". "+surahAktif.nama+" — Quran Religizz";
    const judul=$("judulSurat");if(judul)judul.textContent="📖 "+arab.number+". "+surahAktif.nama;
    const info=$("infoSurat");if(info)info.textContent=surahAktif.artiNama+" · "+arab.numberOfAyahs+" ayat · "+(arab.revelationType==="Meccan"?"Makkiyah":"Madaniyah")+" · "+arab.name;
    const at=$("atasJudul");if(at)at.textContent=arab.number+". "+surahAktif.nama;
    const ai=$("atasInfo");if(ai)ai.textContent=(arab.revelationType==="Meccan"?"Makkiyah":"Madaniyah")+", "+arab.numberOfAyahs+" ayat";
    const aa=$("atasArab");if(aa)aa.textContent=arab.name;
    const ap=$("atasPrev");if(ap){ap.hidden=arab.number<=1;ap.href="surat.html?no="+(arab.number-1);}
    const an=$("atasNext");if(an){an.hidden=arab.number>=114;an.href="surat.html?no="+(arab.number+1);}
    paintNavSurat(arab.number);
    if(keAyat){const el=$("ayat-"+keAyat);if(el)setTimeout(()=>gulirKeAyat(el),150);}
    else window.scrollTo({top:0});
    tampilkanPeringatanAyat();
  }catch(e){$("quranIsi").innerHTML='<p class="note">Gagal memuat surah, coba lagi.</p>';}
}
let surahAktif=null;
const URUTAN_WAHYU=[96,68,73,74,1,111,81,87,92,89,93,94,103,100,108,102,107,109,105,113,114,112,53,80,97,91,85,95,106,101,75,104,77,50,90,86,54,38,7,72,36,25,35,19,20,56,26,27,28,17,10,11,12,15,6,37,31,34,39,40,41,42,43,44,45,46,51,88,18,16,71,14,21,23,32,52,67,69,70,78,79,82,84,30,29,83,2,8,3,33,60,4,99,57,47,13,55,76,65,98,59,24,22,63,58,49,66,64,61,62,48,5,9,110];
function bersihArab(t){return String(t||"").replace(/\[[a-z](?::\d+)?\[([^\]]*)\]/g,"$1").trim();}
function ambilPenanda(){try{return JSON.parse(localStorage.getItem("religizzPenanda")||"null");}catch(e){return null;}}
function toastQuran(pesan){
  let t=$("toastQuran");
  if(!t){t=document.createElement("div");t.id="toastQuran";t.style.cssText="position:fixed;left:50%;bottom:96px;transform:translateX(-50%);background:#14532d;color:#fff;padding:12px 20px;border-radius:999px;font-weight:700;z-index:9999;box-shadow:0 8px 24px rgba(0,0,0,.35);max-width:90vw;text-align:center";document.body.appendChild(t);}
  t.textContent=pesan;t.style.display="block";clearTimeout(t._timer);t._timer=setTimeout(()=>t.style.display="none",2600);
}
function paintPenandaBanner(){
  const box=$("penandaBanner");if(!box)return;
  const p=ambilPenanda();
  const penanda=(window.ReligizzAkun&&ReligizzAkun.data().quran&&ReligizzAkun.data().quran.penanda)||{};
  const daftar=Object.values(penanda).sort((a,b)=>a.surah-b.surah||a.ayat-b.ayat);
  let h="";
  if(p)h+='<div class="card" style="margin-bottom:12px;display:flex;align-items:center;gap:10px;flex-wrap:wrap"><span>🔖 Terakhir dibaca: <b>'+esc(p.nama)+' ayat '+p.ayat+'</b>'+(window.__uid?"":" (masuk akun agar sama di HP lain)")+'</span><a class="btn" href="surat.html?no='+p.surah+'&ayat='+p.ayat+'" style="text-decoration:none">▶ Lanjutkan</a></div>';
  if(daftar.length)h+='<div class="card penanda-ayatku" style="margin-bottom:12px"><div class="penanda-ayatku-kepala"><b>📌 Penanda ayatku</b>'
    +'<button type="button" class="penanda-panah-kanan" aria-label="Geser daftar penanda ke kanan" title="Geser ke kanan">›</button></div>'
    +'<div class="penanda-ayatku-geser" tabindex="0" aria-label="Daftar penanda ayat, geser ke kanan">'
    +daftar.map(x=>'<a class="btn ghost penanda-ayatku-item" href="surat.html?no='+x.surah+'&ayat='+x.ayat+'">'+esc(x.nama||("Surah "+x.surah))+' : '+x.ayat+'</a>').join("")+'</div></div>';
  box.innerHTML=h;
  const geser=box.querySelector(".penanda-ayatku-geser"),panah=box.querySelector(".penanda-panah-kanan");
  if(geser&&panah){
    const segarkanPanah=()=>{
      const bisaGeser=geser.scrollWidth>geser.clientWidth+4;
      const diUjung=geser.scrollLeft+geser.clientWidth>=geser.scrollWidth-4;
      panah.classList.toggle("tampil",bisaGeser&&!diUjung);
      panah.disabled=!bisaGeser||diUjung;
    };
    panah.onclick=()=>geser.scrollBy({left:Math.max(240,geser.clientWidth*.8),behavior:"smooth"});
    geser.addEventListener("scroll",segarkanPanah,{passive:true});
    requestAnimationFrame(segarkanPanah);
    setTimeout(segarkanPanah,250);
  }
}
function tandaiTerakhir(noAyat){
  if(!surahAktif)return false;
  if(!window.ReligizzAkun||!ReligizzAkun.simpanTerakhirBaca(surahAktif.no,surahAktif.nama,noAyat))return false;
  document.querySelectorAll(".ayat-penanda").forEach(el=>el.classList.remove("ayat-penanda"));
  document.querySelectorAll(".label-penanda").forEach(el=>{if(el.textContent.indexOf("Terakhir")>-1)el.remove();});
  const el=$("ayat-"+noAyat);if(el){el.classList.add("ayat-penanda");
    const nomor=el.querySelector(".nomor");if(nomor)nomor.insertAdjacentHTML("afterend",'<span class="label-penanda">🔖 Terakhir dibaca</span>');}
  paintPenandaBanner();toastQuran("🔖 Terakhir dibaca: "+surahAktif.nama+" ayat "+noAyat+" — tersinkron ke akunmu");
  return true;
}
/* Pemberitahuan tiap masuk surat (Fariz 2027-01-01): klik sekali menu
   ayat, klik 2x menandai; Ya/Belum + Jangan tampilkan lagi. */
function tampilkanPeringatanAyat(){
  try{if(localStorage.getItem("religizzPeringatanAyatSembunyi")==="1")return;}catch(e){}
  let latar=$("peringatanAyatLatar");
  if(!latar){
    const st=document.createElement("style");st.id="peringatanAyatCss";
    st.textContent="#peringatanAyatLatar{position:fixed;inset:0;z-index:1300;background:rgba(10,35,24,.55);display:flex;align-items:center;justify-content:center;padding:18px;opacity:0;pointer-events:none;transition:opacity .25s ease}"
    +"#peringatanAyatLatar.buka{opacity:1;pointer-events:auto}"
    +"#peringatanAyat{width:min(430px,100%);max-height:92dvh;overflow:auto;background:#fffaf0;color:#173d28;border-radius:26px;box-shadow:0 24px 60px rgba(0,0,0,.45);transform:translateY(18px) scale(.98);transition:transform .28s cubic-bezier(.22,.8,.3,1)}"
    +"#peringatanAyatLatar.buka #peringatanAyat{transform:none}"
    +"#peringatanAyat .pa-kepala{display:flex;align-items:center;gap:10px;background:linear-gradient(165deg,#0b5c3f,#063d2b 60%,#04291d);color:#fff;padding:16px 20px;border-bottom:3px solid #e8c96a;border-radius:26px 26px 0 0}"
    +"#peringatanAyat .pa-kepala b{flex:1;text-align:center;font-size:1.35rem;letter-spacing:.02em}"
    +"#peringatanAyat .pa-x{width:38px;height:38px;flex:none;border:0;border-radius:50%;background:rgba(255,255,255,.14);color:#fff;font-size:1.15rem;font-weight:800;cursor:pointer}"
    +"#peringatanAyat .pa-isi{padding:20px 22px 22px;text-align:center}"
    +"#peringatanAyat .pa-tanya{font-size:1.22rem;font-weight:800;line-height:1.45;margin:0 0 16px;color:#14532d}"
    +"#peringatanAyat .pa-contoh{border:2px solid #c9a227;border-radius:18px;background:linear-gradient(160deg,#fffdf5,#eef7ee);padding:14px 12px 10px;margin-bottom:16px;box-shadow:inset 0 0 0 3px rgba(232,201,106,.35)}"
    +"#peringatanAyat .pa-arab{direction:rtl;font-size:1.7rem;line-height:1.9;color:#173d28}"
    +"#peringatanAyat .pa-langkah{display:flex;justify-content:center;gap:10px;margin-top:8px;flex-wrap:wrap}"
    +"#peringatanAyat .pa-langkah span{background:#0b8a4d;color:#fff;font-weight:800;font-size:.82rem;padding:6px 12px;border-radius:999px}"
    +"#peringatanAyat .pa-langkah span:last-child{background:#c9a227;color:#3f3413}"
    +"#peringatanAyat ol{text-align:left;margin:0 0 6px;padding-left:22px;line-height:1.65;font-size:1rem}"
    +"#peringatanAyat .pa-atau{margin:8px 0 16px;line-height:1.55}"
    +"#peringatanAyat .pa-jangan{display:flex;align-items:center;justify-content:center;gap:10px;font-weight:700;cursor:pointer;margin-bottom:18px}"
    +"#peringatanAyat .pa-jangan input{width:24px;height:24px;accent-color:#0b8a4d;cursor:pointer}"
    +"#peringatanAyat .pa-tombol{display:flex;gap:12px}"
    +"#peringatanAyat .pa-tombol button{flex:1;padding:15px;border-radius:999px;font:inherit;font-weight:800;font-size:1.08rem;cursor:pointer}"
    +"#peringatanAyat #paYa{border:0;background:linear-gradient(180deg,#19b26b,#0b8a4d);color:#fff;box-shadow:0 8px 20px rgba(11,138,77,.35)}"
    +"#peringatanAyat #paBelum{border:1.5px solid #c9a227;background:#fff3d6;color:#6b5207}"
    +'html[data-tema="gelap"] #peringatanAyat{background:#1d1910;color:#f3e5bb}'
    +'html[data-tema="gelap"] #peringatanAyat .pa-tanya{color:#f6d365}'
    +'html[data-tema="gelap"] #peringatanAyat .pa-contoh{background:linear-gradient(160deg,#262115,#14261a)}'
    +'html[data-tema="gelap"] #peringatanAyat .pa-arab{color:#f7efda}'
    +'html[data-tema="gelap"] #peringatanAyat #paBelum{background:#262115;color:#f6d365}';
    document.head.appendChild(st);
    latar=document.createElement("div");latar.id="peringatanAyatLatar";
    latar.innerHTML='<div id="peringatanAyat" role="dialog" aria-modal="true" aria-label="Perhatian menandai ayat">'
      +'<div class="pa-kepala"><span style="width:38px;flex:none"></span><b>Perhatian</b><button type="button" class="pa-x" id="paTutup" aria-label="Tutup pemberitahuan">✕</button></div>'
      +'<div class="pa-isi"><p class="pa-tanya">Apakah anda sudah menandai ayat terakhir dibaca?</p>'
      +'<div class="pa-contoh"><div class="pa-arab">قُلْ هُوَ ٱللَّهُ أَحَدٌ ۝١</div>'
      +'<div class="pa-langkah"><span>👆 1× klik = menu ayat</span><span>👆👆 2× klik = tandai 🔖</span></div></div>'
      +'<ol><li>Klik ayat sekali untuk memunculkan menu ayat.</li>'
      +'<li>Klik ayat 2x untuk otomatis menandai ayat terakhir dibaca.</li></ol>'
      +'<p class="pa-atau">atau lewat menu ayat, ketuk <b>🔖 Terakhir</b> pada ayat yang akan ditandai.</p>'
      +'<label class="pa-jangan"><input type="checkbox" id="paJangan"> Jangan tampilkan lagi</label>'
      +'<div class="pa-tombol"><button type="button" id="paYa">Ya</button><button type="button" id="paBelum">Belum</button></div>'
      +'</div></div>';
    document.body.appendChild(latar);
    const tutup=()=>{try{if($("paJangan").checked)localStorage.setItem("religizzPeringatanAyatSembunyi","1");}catch(e){}
      latar.classList.remove("buka");};
    latar.querySelector("#paTutup").onclick=tutup;
    latar.querySelector("#paYa").onclick=tutup;
    latar.querySelector("#paBelum").onclick=tutup;
    latar.onclick=e=>{if(e.target===latar)tutup();};
  }
  const jangan=$("paJangan");if(jangan)jangan.checked=false;
  requestAnimationFrame(()=>latar.classList.add("buka"));
}
function toolAyat(tool,noAyat,btn){
  if(!surahAktif)return;
  const a=surahAktif.ayat.find(x=>x.no===noAyat);if(!a)return;
  if(tool==="penanda"){tandaiTerakhir(noAyat);}
  else if(tool==="tandai"){
    if(!window.ReligizzAkun)return;
    const hasil=ReligizzAkun.togglePenandaAyat(surahAktif.no,surahAktif.nama,noAyat);
    if(hasil===null)return;
    toastQuran(hasil?"📌 Penanda ayat disimpan ke akunmu":"📌 Penanda ayat dihapus");
    paintPenandaBanner();segarkanLabelPenanda();
  }
  else if(tool==="mata"){
    const el=$("ayat-"+noAyat);
    const sembunyi=el.classList.toggle("tanpa-latin-arti");
    btn.querySelector(".mata-ikon").textContent=sembunyi?"🙈":"👁️";
  }
  else if(tool==="audio"){putarAudioAyat(a,btn);}
  else if(tool==="mulai"){mulaiPutarSurat(noAyat-1);}
  else if(tool==="copy"){menuCopy(a,btn);}
  else if(tool==="share"){shareAyat(a);}
  else if(tool==="info"){rincianAyat(a);}
}

/* pemutarSuratMulai */
let audioAyat=null,audioBtn=null,audioBerikutnya=null;
let putarSuratState=null;let audioTunggal=null; // {idx,total,jeda,gagal}
function resetAudioBtn(){if(audioBtn){const i=audioBtn.querySelector(".audio-ikon");if(i)i.textContent="🔊";}audioBtn=null;}
function urlAudioAyat(a){return "https://cdn.islamic.network/quran/audio/128/ar.alafasy/"+a.global+".mp3";}
function setIkonPutar(sedangPutar){
  const btn=$("btnPutarSurat");if(!btn)return;
  btn.innerHTML=sedangPutar
    ?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h3.6v14H7zM13.4 5H17v14h-3.6z"/></svg>'
    :'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13c0 .9 1 1.5 1.8 1l9.7-6.5a1.15 1.15 0 0 0 0-2L9.8 4.5C9 4 8 4.6 8 5.5z"/></svg>';
  btn.setAttribute("aria-label",sedangPutar?"Jeda / Pause":"Putar");
}
function setStatusPemutar(teks){const st=$("statusPemutar");if(st)st.textContent=teks;}
function paintPemutar(){
  const btn=$("btnPutarSurat"),info=$("infoAyatDiputar"),bar=$("isiBarAyat"),stop=$("btnStopSurat"),sebelum=$("btnAyatSebelum"),berikut=$("btnAyatBerikut");
  if(!btn||!info||!surahAktif)return;
  if(!putarSuratState){
    setIkonPutar(false);setStatusPemutar("Putar");
    info.textContent=surahAktif.jumlah+" ayat · Mishary Alafasy";
    if(bar)bar.style.width="0";
    if(stop)stop.disabled=true;
    if(sebelum)sebelum.disabled=true;
    if(berikut)berikut.disabled=true;
    return;
  }
  const a=surahAktif.ayat[putarSuratState.idx];
  setIkonPutar(!putarSuratState.jeda);setStatusPemutar(putarSuratState.jeda?"Jeda":"Putar");
  info.textContent=putarSuratState.faseBismillah?"Bismillahirrahmanirrahim":"Ayat "+a.no+" dari "+putarSuratState.total;
  if(bar)bar.style.width=(putarSuratState.faseBismillah?0:Math.round((putarSuratState.idx+1)/putarSuratState.total*100))+"%";
  if(stop)stop.disabled=false;
  if(sebelum)sebelum.disabled=putarSuratState.faseBismillah||putarSuratState.idx<=0;
  if(berikut)berikut.disabled=false;
}
function areaAmanAyat(){
  // Area aman layar: di bawah header/pill kembali (atas) dan di atas
  // pemutar mengambang bawah di HP (bawah).
  const hdr=document.querySelector("header");
  const pemutar=$("pemutarSurat");
  const kembali=document.querySelector(".kembali-surat");
  let atas=12,bawah=12;
  if(hdr&&getComputedStyle(hdr).display!=="none"&&hdr.offsetHeight)atas=hdr.offsetHeight+10;
  else if(kembali&&getComputedStyle(kembali).position==="sticky")atas=kembali.offsetHeight+20;
  if(pemutar){
    const posisi=getComputedStyle(pemutar).position;
    if(posisi==="sticky")atas+=pemutar.offsetHeight+10;
    else if(posisi==="fixed")bawah=pemutar.offsetHeight+24;
  }
  return {atas:atas,batasBawah:window.innerHeight-bawah};
}
function gulirKeAyat(el){
  // Ayat yang sudah tampil utuh di area aman tidak digeser sama
  // sekali; ayat yang kepotong digeser seminimal mungkin, ayat
  // panjang disejajarkan atasnya.
  const aman=areaAmanAyat();
  const r=el.getBoundingClientRect();
  let geser=0;
  if(r.height>aman.batasBawah-aman.atas||r.top<aman.atas)geser=r.top-aman.atas;
  else if(r.bottom>aman.batasBawah)geser=r.bottom-aman.batasBawah;
  if(Math.abs(geser)>2)window.scrollTo({top:Math.max(0,window.scrollY+geser),behavior:"smooth"});
}
/* Fariz 2026-12-30: ayat panjang yang sedang di-play, layar scroll
   otomatis bertahap mengikuti bagian yang sedang dibaca selama audio
   ayat itu berjalan — bukan hanya loncat ke awal ayat. Titik baca
   dipetakan dari progres audio (currentTime/duration) ke blok Arab
   ayat itu dan dijaga di sekitar 40% area aman (di atas pemutar
   bawah). Ayat pendek yang muat di area aman tidak diikuti (tetap
   seperti sebelumnya). Pause = scroll berhenti, lanjut = meneruskan.
   Scroll manual user tidak dilawan: ikuti berhenti 4 detik, lalu
   kembali pelan-pelan (langkah per frame dibatasi). */
let ikutiAyatState=null; // {el,audio,raf,manualSampai}
function hentikanIkutiAyat(){
  if(ikutiAyatState&&ikutiAyatState.raf)cancelAnimationFrame(ikutiAyatState.raf);
  ikutiAyatState=null;
}
function mulaiIkutiAyat(el,audio){
  hentikanIkutiAyat();
  if(!el||!audio)return;
  const aman=areaAmanAyat();
  if(el.getBoundingClientRect().height<=aman.batasBawah-aman.atas+40)return; // ayat pendek: tidak perlu diikuti
  const st={el:el,audio:audio,raf:0,manualSampai:0,yTerakhir:null};
  ikutiAyatState=st;
  // Ayat panjang yang masih jauh di luar layar: langsung ke atasnya,
  // jangan bergeser halus melewati ratusan ayat.
  const rAwal=el.getBoundingClientRect();
  if(rAwal.top>window.innerHeight||rAwal.bottom<0)
    window.scrollTo({top:Math.max(0,window.scrollY+rAwal.top-aman.atas),behavior:"auto"});
  const langkah=()=>{
    if(ikutiAyatState!==st)return;
    st.raf=requestAnimationFrame(langkah);
    const a=st.audio;
    if(!a||a.ended||a.paused){st.yTerakhir=window.scrollY;return;} // pause: scroll ikut berhenti
    // Scroll manual terdeteksi juga dari posisi layar yang berubah
    // sendiri (sentuh/wheel/geser scrollbar), bukan hanya event-nya.
    if(st.yTerakhir!=null&&Math.abs(window.scrollY-st.yTerakhir)>40)
      st.manualSampai=Date.now()+4000;
    st.yTerakhir=window.scrollY;
    if(Date.now()<st.manualSampai)return; // user sedang scroll manual
    if(!isFinite(a.duration)||a.duration<=0)return;
    const aman2=areaAmanAyat();
    const tinggiAman=aman2.batasBawah-aman2.atas;
    const r=st.el.getBoundingClientRect();
    if(r.height<=tinggiAman+40)return;
    const arab=st.el.querySelector(".arab")||st.el;
    const ra=arab.getBoundingClientRect();
    const progres=Math.max(0,Math.min(1,a.currentTime/a.duration));
    // Titik baca di blok Arab; jaga di 40% area aman dari atas.
    const titikBaca=window.scrollY+ra.top+progres*ra.height;
    const awalY=window.scrollY+r.top-aman2.atas;
    const akhirY=window.scrollY+r.bottom-aman2.batasBawah;
    let target=titikBaca-(aman2.atas+tinggiAman*0.4);
    target=Math.max(awalY,Math.min(akhirY,target));
    const selisih=target-window.scrollY;
    if(Math.abs(selisih)<0.5)return;
    // Bergerak halus bertahap, tidak pernah melompat kasar.
    const geser=Math.max(-2.5,Math.min(2.5,selisih*0.08));
    window.scrollTo({top:Math.max(0,window.scrollY+geser),behavior:"auto"});
    st.yTerakhir=window.scrollY;
  };
  st.raf=requestAnimationFrame(langkah);
}
["wheel","touchmove"].forEach(ev=>window.addEventListener(ev,()=>{
  if(ikutiAyatState)ikutiAyatState.manualSampai=Date.now()+4000;
},{passive:true}));
window.addEventListener("keydown",e=>{
  if(ikutiAyatState&&["ArrowDown","ArrowUp","PageDown","PageUp","Home","End"].indexOf(e.key)>-1)
    ikutiAyatState.manualSampai=Date.now()+4000;
});
function sorotAyatDiputar(idx,scroll){
  document.querySelectorAll(".ayat-diputar").forEach(el=>el.classList.remove("ayat-diputar"));
  if(idx==null||!surahAktif)return;
  const el=$("ayat-"+surahAktif.ayat[idx].no);
  if(!el)return;
  el.classList.add("ayat-diputar");
  if(scroll)gulirKeAyat(el);
}
function hentikanPutarSurat(){
  hentikanIkutiAyat();
  if(audioAyat){audioAyat.onended=null;audioAyat.onerror=null;audioAyat.pause();}
  putarSuratState=null;audioTunggal=null;audioBerikutnya=null;
  resetAudioBtn();sorotAyatDiputar(null,false);paintPemutar();
}
function mulaiPutarSurat(dariIdx){
  if(!surahAktif||!surahAktif.ayat.length)return;
  const idx=Math.max(0,Math.min(dariIdx||0,surahAktif.ayat.length-1));
  putarSuratState={idx:idx,total:surahAktif.ayat.length,jeda:false,gagal:0,faseBismillah:false};
  // Fariz 2026-12-30: play surat dari ayat 1 diawali suara Bismillah
  // Mishary (ayat 1 Al-Fatihah); Al-Fatihah tidak dobel, At-Taubah tanpa.
  if(idx===0&&surahAktif.no!==1&&surahAktif.no!==9)mainkanBismillahSurat();
  else mainkanAyatSurat(idx,true);
}
function mainkanBismillahSurat(){
  if(!putarSuratState||!surahAktif)return;
  hentikanIkutiAyat();
  putarSuratState.idx=0;putarSuratState.jeda=false;putarSuratState.faseBismillah=true;
  if(audioAyat){audioAyat.onended=null;audioAyat.onerror=null;audioAyat.pause();}
  resetAudioBtn();
  audioAyat=new Audio("https://cdn.islamic.network/quran/audio/128/ar.alafasy/1.mp3");
  const btnAyat=document.querySelector('[data-tool="audio"][data-ayat="1"]');
  if(btnAyat){audioBtn=btnAyat;const i=btnAyat.querySelector(".audio-ikon");if(i)i.textContent="⏸";}
  document.querySelectorAll(".ayat-diputar").forEach(el=>el.classList.remove("ayat-diputar"));
  const elB=document.querySelector(".bismillah-awal");
  if(elB){elB.classList.add("ayat-diputar");gulirKeAyat(elB);}
  paintPemutar();
  const berikut=surahAktif.ayat[0];
  audioBerikutnya=berikut?new Audio(urlAudioAyat(berikut)):null;
  if(audioBerikutnya)audioBerikutnya.preload="auto";
  try{
    if("mediaSession" in navigator){
      navigator.mediaSession.metadata=new MediaMetadata({title:surahAktif.nama+" · Bismillahirrahmanirrahim",artist:"Mishary Alafasy",album:"Religizz Quran"});
      navigator.mediaSession.setActionHandler("pause",togglePutarSurat);
      navigator.mediaSession.setActionHandler("play",togglePutarSurat);
      navigator.mediaSession.setActionHandler("stop",hentikanPutarSurat);
      navigator.mediaSession.setActionHandler("nexttrack",()=>{if(putarSuratState)mainkanAyatSurat(0,true);});
      navigator.mediaSession.setActionHandler("previoustrack",()=>{if(putarSuratState)mainkanBismillahSurat();});
    }
  }catch(e){}
  const lanjut=()=>{if(putarSuratState&&putarSuratState.faseBismillah)mainkanAyatSurat(0,true);};
  audioAyat.onended=lanjut;
  audioAyat.onerror=lanjut;
  audioAyat.play().catch(()=>{
    if(!putarSuratState)return;
    putarSuratState.jeda=true;resetAudioBtn();paintPemutar();
    toastQuran("⚠️ Audio belum bisa diputar, ketuk ▶ Lanjut");
  });
}
function mainkanAyatSurat(idx,scroll){
  if(!putarSuratState||!surahAktif)return;
  const a=surahAktif.ayat[idx];
  if(!a){const nama=surahAktif.nama;hentikanPutarSurat();toastQuran("✅ Selesai memutar surat "+nama);return;}
  putarSuratState.idx=idx;putarSuratState.jeda=false;putarSuratState.faseBismillah=false;
  if(audioAyat){audioAyat.onended=null;audioAyat.onerror=null;audioAyat.pause();}
  resetAudioBtn();
  audioAyat=new Audio(urlAudioAyat(a));
  const btnAyat=document.querySelector('[data-tool="audio"][data-ayat="'+a.no+'"]');
  if(btnAyat){audioBtn=btnAyat;const i=btnAyat.querySelector(".audio-ikon");if(i)i.textContent="⏸";}
  sorotAyatDiputar(idx,scroll);
  mulaiIkutiAyat($("ayat-"+a.no),audioAyat);
  paintPemutar();
  const berikut=surahAktif.ayat[idx+1];
  audioBerikutnya=berikut?new Audio(urlAudioAyat(berikut)):null;
  if(audioBerikutnya)audioBerikutnya.preload="auto";
  try{
    if("mediaSession" in navigator){
      navigator.mediaSession.metadata=new MediaMetadata({title:surahAktif.nama+" ayat "+a.no+" dari "+putarSuratState.total,artist:"Mishary Alafasy",album:"Religizz Quran"});
      navigator.mediaSession.setActionHandler("pause",togglePutarSurat);
      navigator.mediaSession.setActionHandler("play",togglePutarSurat);
      navigator.mediaSession.setActionHandler("stop",hentikanPutarSurat);
      navigator.mediaSession.setActionHandler("nexttrack",()=>{if(putarSuratState)mainkanAyatSurat(putarSuratState.idx+1,true);});
      navigator.mediaSession.setActionHandler("previoustrack",()=>{if(putarSuratState)mainkanAyatSurat(Math.max(0,putarSuratState.idx-1),true);});
    }
  }catch(e){}
  audioAyat.ontimeupdate=()=>{const bar=$("isiBarAyat");if(bar&&audioAyat.duration&&putarSuratState)bar.style.width=Math.min(100,Math.round((idx+audioAyat.currentTime/audioAyat.duration)/putarSuratState.total*100))+"%";};
  audioAyat.onended=()=>{if(putarSuratState){putarSuratState.gagal=0;mainkanAyatSurat(idx+1,true);}};
  audioAyat.onerror=()=>{
    if(!putarSuratState)return;
    putarSuratState.gagal++;
    if(putarSuratState.gagal>=3){hentikanPutarSurat();toastQuran("⚠️ Audio gagal dimuat, periksa koneksi lalu coba lagi");return;}
    toastQuran("⚠️ Ayat "+a.no+" gagal dimuat, lanjut ayat berikutnya");
    mainkanAyatSurat(idx+1,true);
  };
  audioAyat.play().catch(()=>{
    if(!putarSuratState)return;
    putarSuratState.jeda=true;resetAudioBtn();paintPemutar();
    toastQuran("⚠️ Audio belum bisa diputar, ketuk ▶ Lanjut");
  });
}
function togglePutarSurat(){
  if(audioTunggal&&audioAyat){if(audioAyat.paused){audioAyat.play().catch(()=>{});setIkonPutar(true);setStatusPemutar("Putar");const i=audioBtn&&audioBtn.querySelector(".audio-ikon");if(i)i.textContent="⏸";}else{audioAyat.pause();setIkonPutar(false);setStatusPemutar("Jeda");resetAudioBtn();}return;}
  if(!putarSuratState){mulaiPutarSurat(0);return;}
  if(putarSuratState.jeda){
    putarSuratState.jeda=false;paintPemutar();
    const a=surahAktif.ayat[putarSuratState.idx];
    const btnAyat=document.querySelector('[data-tool="audio"][data-ayat="'+a.no+'"]');
    if(btnAyat){audioBtn=btnAyat;const i=btnAyat.querySelector(".audio-ikon");if(i)i.textContent="⏸";}
    if(audioAyat)audioAyat.play().catch(()=>{putarSuratState.jeda=true;resetAudioBtn();paintPemutar();});
  }else{
    putarSuratState.jeda=true;
    if(audioAyat)audioAyat.pause();
    resetAudioBtn();paintPemutar();
  }
}
function putarAudioAyat(a,btn){
  if(putarSuratState){
    const idxAktif=putarSuratState.idx;
    if(surahAktif&&surahAktif.ayat[idxAktif]&&surahAktif.ayat[idxAktif].no===a.no){togglePutarSurat();return;}
    hentikanPutarSurat();
  }
  if(audioAyat&&audioBtn===btn&&!audioAyat.paused){audioAyat.pause();resetAudioBtn();setIkonPutar(false);setStatusPemutar("Jeda");return;}
  if(audioAyat){audioAyat.onended=null;audioAyat.onerror=null;audioAyat.pause();resetAudioBtn();}
  audioAyat=new Audio(urlAudioAyat(a));audioTunggal=a;
  const infoP=$("infoAyatDiputar"),btnP=$("btnPutarSurat"),barP=$("isiBarAyat");if(infoP)infoP.textContent="Ayat "+a.no+" dari "+(surahAktif?surahAktif.jumlah:a.no);setIkonPutar(true);setStatusPemutar("Putar");const stopP=$("btnStopSurat");if(stopP)stopP.disabled=false;if(barP)barP.style.width=Math.round(a.no/(surahAktif?surahAktif.jumlah:a.no)*100)+"%";
  audioBtn=btn;btn.querySelector(".audio-ikon").textContent="⏸";
  const elAyat=$("ayat-"+a.no);
  if(elAyat){document.querySelectorAll(".ayat-diputar").forEach(x=>x.classList.remove("ayat-diputar"));elAyat.classList.add("ayat-diputar");gulirKeAyat(elAyat);mulaiIkutiAyat(elAyat,audioAyat);}
  audioAyat.onended=()=>{audioTunggal=null;hentikanIkutiAyat();resetAudioBtn();sorotAyatDiputar(null,false);paintPemutar();};
  audioAyat.onerror=()=>{audioTunggal=null;hentikanIkutiAyat();resetAudioBtn();sorotAyatDiputar(null,false);paintPemutar();toastQuran("⚠️ Audio ayat gagal dimuat, coba lagi");};
  audioAyat.play().catch(()=>{resetAudioBtn();toastQuran("⚠️ Audio ayat gagal diputar");});
}
/* pemutarSuratSelesai */
function menuCopy(a,btn){
  tutupMenuCopy();
  const m=document.createElement("div");m.id="menuCopy";
  m.style.cssText="position:absolute;z-index:9998;background:#fff;border:1px solid #d4af37;border-radius:14px;box-shadow:0 12px 32px rgba(0,0,0,.25);padding:8px;display:flex;flex-direction:column;gap:4px;min-width:210px";
  const pilihan=[["arab","📋 Copy teks Arab"],["latin","📋 Copy latin"],["arti","📋 Copy terjemahan"],["semua","📋 Copy semuanya"]];
  m.innerHTML=pilihan.map(p=>'<button type="button" data-copy="'+p[0]+'" style="padding:10px 14px;border:0;border-radius:10px;background:#fff8e1;color:#3f3413;font-weight:700;text-align:left;cursor:pointer">'+p[1]+'</button>').join("");
  document.body.appendChild(m);
  const r=btn.getBoundingClientRect();
  m.style.top=(window.scrollY+r.bottom+6)+"px";
  m.style.left=Math.max(8,Math.min(window.scrollX+r.left,window.innerWidth-226))+"px";
  m.querySelectorAll("[data-copy]").forEach(b=>b.onclick=async()=>{
    const jenis=b.dataset.copy;
    const teks=jenis==="arab"?a.arab:jenis==="latin"?a.latin:jenis==="arti"?a.arti
      :a.arab+"\n\n"+a.latin+"\n\n"+a.arti+"\n\n(QS. "+surahAktif.nama+" : "+a.no+")";
    try{await navigator.clipboard.writeText(teks);toastQuran("📋 Ayat tersalin ✓");}
    catch(e){
      const ta=document.createElement("textarea");ta.value=teks;document.body.appendChild(ta);ta.select();
      let ok=false;try{ok=document.execCommand("copy");}catch(e2){}
      if(ok)toastQuran("📋 Ayat tersalin ✓");else toastQuran("Gagal menyalin, coba lagi");
      ta.remove();
    }
    tutupMenuCopy();
  });
  setTimeout(()=>document.addEventListener("click",tutupMenuCopyLuar),50);
}
function tutupMenuCopy(){const m=$("menuCopy");if(m)m.remove();document.removeEventListener("click",tutupMenuCopyLuar);}
function tutupMenuCopyLuar(e){const m=$("menuCopy");if(m&&!m.contains(e.target))tutupMenuCopy();}
function shareAyat(a){
  const teks=a.arab+"\n\n"+a.arti+"\n\n(QS. "+surahAktif.nama+" : "+a.no+") — Religizz";
  if(window.ReligizzBagikan){
    ReligizzBagikan({judul:"QS. "+surahAktif.nama+" : "+a.no,teks:teks,
      url:"https://religizz.my.id/surat.html?no="+surahAktif.no+"&ayat="+a.no,
      toast:toastQuran,
      buatGambar:async()=>({blob:await gambarAyat(a),
        nama:"religizz-"+surahAktif.nama.toLowerCase().replace(/[^a-z0-9]+/g,"-")+"-ayat-"+a.no+".png"})});
  }else if(navigator.share){navigator.share({title:"QS. "+surahAktif.nama+" : "+a.no,text:teks}).catch(()=>{});}
}
function bungkusTeks(ctx,teks,x,y,maxLebar,tinggiBaris){
  const kata=String(teks).split(/\s+/);let baris="";
  for(const k of kata){
    const coba=baris?baris+" "+k:k;
    if(ctx.measureText(coba).width>maxLebar&&baris){ctx.fillText(baris,x,y);y+=tinggiBaris;baris=k;}
    else baris=coba;
  }
  if(baris){ctx.fillText(baris,x,y);y+=tinggiBaris;}
  return y;
}
async function gambarAyat(a){
  const c=document.createElement("canvas");c.width=1080;c.height=1080;
  const ctx=c.getContext("2d");
  const grad=ctx.createLinearGradient(0,0,0,1080);grad.addColorStop(0,"#fffaf0");grad.addColorStop(1,"#f3e3ae");
  ctx.fillStyle=grad;ctx.fillRect(0,0,1080,1080);
  ctx.strokeStyle="#d4af37";ctx.lineWidth=10;ctx.strokeRect(36,36,1008,1008);
  ctx.textAlign="center";ctx.fillStyle="#8a6508";
  ctx.font="800 44px Georgia,serif";
  ctx.fillText("QS. "+surahAktif.nama+" : "+a.no,540,130);
  ctx.fillStyle="#14532d";ctx.direction="rtl";
  ctx.font="64px "+({kemenag:"'ReligizzKemenag'",utsmani:"'ReligizzUtsmani'",indopak:"'ReligizzIndoPak'"}[document.documentElement.dataset.fontArab]||"'ReligizzKemenag'")+",'Traditional Arabic',serif";
  let y=bungkusTeks(ctx,a.arab,540,270,880,104);
  ctx.direction="ltr";ctx.fillStyle="#3f3413";
  ctx.font="italic 36px Georgia,serif";
  y=bungkusTeks(ctx,a.latin,540,y+36,860,52);
  ctx.font="38px Georgia,serif";ctx.fillStyle="#5c4a12";
  bungkusTeks(ctx,"“"+a.arti+"”",540,y+30,860,56);
  // watermark logo Religizz
  try{
    const r=await fetch("https://religizz-default-rtdb.asia-southeast1.firebasedatabase.app/religizzSite/settings.json");
    const s=await r.json();const src=s&&(s.logo||s.favicon);
    if(src){
      const img=new Image();
      await new Promise((res,rej)=>{img.onload=res;img.onerror=rej;img.src=src;});
      ctx.save();ctx.globalAlpha=.98;
      const ukuran=230;ctx.drawImage(img,540-ukuran/2,1080-ukuran-56,ukuran,ukuran);
      ctx.restore();
    }
  }catch(e){}
  return new Promise(res=>c.toBlob(res,"image/png"));
}
const tafsirCache={};
async function rincianAyat(a){
  tutupRincian();
  const urutan=URUTAN_WAHYU.indexOf(surahAktif.no)+1;
  const ov=document.createElement("div");ov.id="rincianOv";
  ov.style.cssText="position:fixed;inset:0;background:rgba(20,16,4,.62);z-index:9999;display:flex;align-items:center;justify-content:center;padding:18px";
  const baris=(label,nilai)=>'<div style="display:flex;justify-content:space-between;gap:16px;padding:9px 0;border-bottom:1px solid #f3e3ae"><span style="opacity:.75">'+label+'</span><b style="text-align:right">'+nilai+'</b></div>';
  ov.innerHTML='<div style="background:#fffaf0;color:#3f3413;border-radius:20px;max-width:520px;width:100%;max-height:86dvh;overflow-y:auto;padding:22px;box-shadow:0 24px 60px rgba(0,0,0,.4)">'
    +'<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><h3 style="margin:0;color:#8a6508">ℹ️ Rincian Surah & Ayat</h3>'
    +'<button type="button" id="rincianX" style="width:36px;height:36px;border:0;border-radius:50%;background:#dc2626;color:#fff;font-weight:800;cursor:pointer">✕</button></div>'
    +baris("Surah",surahAktif.no+". "+esc(surahAktif.nama)+" "+esc(surahAktif.namaArab))
    +baris("Arti nama",esc(surahAktif.artiNama))
    +baris("Golongan",surahAktif.turun==="Meccan"?"Makkiyah":"Madaniyah")
    +baris("Jumlah ayat",surahAktif.jumlah+" ayat")
    +baris("Urutan wahyu","ke-"+urutan)
    +baris("Ayat terpilih","Ayat "+a.no)
    +baris("Juz","Juz "+a.juz)
    +baris("Halaman mushaf","Halaman "+a.halaman+" (surah ini "+surahAktif.halaman+" halaman)")
    +'<h4 style="color:#8a6508;margin:16px 0 6px">📚 Tafsir ayat '+a.no+'</h4>'
    +'<div id="rincianTafsir" style="line-height:1.65;font-size:.95rem">⏳ Memuat tafsir…</div>'
    +'</div>';
  document.body.appendChild(ov);
  ov.onclick=e=>{if(e.target===ov)tutupRincian();};
  $("rincianX").onclick=tutupRincian;
  try{
    if(!tafsirCache[surahAktif.no]){
      const r=await fetch("https://equran.id/api/v2/tafsir/"+surahAktif.no);const j=await r.json();
      tafsirCache[surahAktif.no]=j.data;
    }
    const d=tafsirCache[surahAktif.no];
    const t=(d.tafsir||[]).find(x=>x.ayat===a.no);
    const box=$("rincianTafsir");if(!box)return;
    box.innerHTML=(t?esc(t.teks).replace(/\n/g,"<br>"):"Tafsir ayat ini belum tersedia.")
      +(d.deskripsi?'<h4 style="color:#8a6508;margin:16px 0 6px">Tentang surah ini</h4>'+esc(d.deskripsi).replace(/\n/g,"<br>"):"")
      +'<p class="note" style="margin-top:12px">Tafsir & keterangan dari equran.id (Kemenag).</p>';
  }catch(e){const box=$("rincianTafsir");if(box)box.textContent="Gagal memuat tafsir, coba lagi.";}
}
function tutupRincian(){const ov=$("rincianOv");if(ov)ov.remove();}

/* ---------- Halaman Quran (daftar) & Surat (pembaca) ---------- */
function paintNavSurat(no){
  const prev=$("suratPrev"),next=$("suratNext");
  const nama=n=>{const s=daftarSurah.find(x=>x.number===n);return s?(s.namaIndo||s.englishName):("Surat "+n);};
  if(prev){if(no>1){prev.hidden=false;prev.href="surat.html?no="+(no-1);prev.textContent="‹ "+(no-1)+". "+nama(no-1);}else prev.hidden=true;}
  if(next){if(no<114){next.hidden=false;next.href="surat.html?no="+(no+1);next.textContent=(no+1)+". "+nama(no+1)+" ›";}else next.hidden=true;}
}
function segarkanLabelPenanda(){
  if(!surahAktif||!$("quranIsi"))return;
  const terakhir=ambilPenanda();
  const penanda=(window.ReligizzAkun&&ReligizzAkun.data().quran&&ReligizzAkun.data().quran.penanda)||{};
  document.querySelectorAll("#quranIsi .ayat").forEach(el=>{
    const no=Number(el.id.replace("ayat-",""));
    el.querySelectorAll(".label-penanda").forEach(x=>x.remove());
    const ditandai=terakhir&&terakhir.surah===surahAktif.no&&terakhir.ayat===no;
    el.classList.toggle("ayat-penanda",!!ditandai);
    let label="";
    if(ditandai)label+='<span class="label-penanda">🔖 Terakhir dibaca</span>';
    if(penanda[surahAktif.no+"_"+no])label+='<span class="label-penanda">📌 Penanda</span>';
    if(label)el.querySelector(".nomor").insertAdjacentHTML("afterend",label);
    const btnPenanda=el.querySelector('[data-tool="tandai"]');
    if(btnPenanda){
      const tersimpan=!!penanda[surahAktif.no+"_"+no];
      btnPenanda.classList.toggle("penanda-tersimpan",tersimpan);
      btnPenanda.setAttribute("aria-pressed",String(tersimpan));
      btnPenanda.title=tersimpan?"Penanda tersimpan — ketuk untuk menghapus":"Penanda ayat (akun)";
    }
  });
}
function pasangClearX(){
  document.querySelectorAll(".clearx-wrap input").forEach(inp=>{
    const wrap=inp.parentElement;
    if(wrap.querySelector(".clearx-btn"))return;
    const b=document.createElement("button");b.type="button";b.className="clearx-btn";b.textContent="✕";b.style.display="none";b.setAttribute("aria-label","Hapus isi");
    wrap.appendChild(b);
    inp.addEventListener("input",()=>b.style.display=inp.value?"flex":"none");
    b.onclick=()=>{inp.value="";b.style.display="none";inp.dispatchEvent(new Event("input"));inp.focus();};
  });
}
document.addEventListener("religizz-akun",()=>{paintPenandaBanner();segarkanLabelPenanda();});
(async function initQuran(){
  pasangClearX();
  if($("surahList")){
    const cari=$("cariSurah");
    if(cari)cari.oninput=e=>paintSurah(e.target.value.trim().toLowerCase());
    const fSurat=$("filterPerSurat"),fJuz=$("filterPerJuz");
    const pakaiFilter=m=>{filterDaftarQuran=m;if(fSurat){fSurat.classList.toggle("aktif",m==="surat");fSurat.setAttribute("aria-pressed",m==="surat"?"true":"false");}if(fJuz){fJuz.classList.toggle("aktif",m==="juz");fJuz.setAttribute("aria-pressed",m==="juz"?"true":"false");}paintSurah(cari?cari.value:"");};
    if(fSurat)fSurat.onclick=()=>pakaiFilter("surat");
    if(fJuz)fJuz.onclick=()=>pakaiFilter("juz");
    paintTerbaru();
    paintPenandaBanner();
    await muatDaftarSurah();
    paintTerbaru();
    paintPenandaBanner();
    unduhQuranOffline();
  }
  if($("quranIsi")){
    const q=new URLSearchParams(location.search);
    const no=Number(q.get("no")||q.get("surat"));
    const ayat=Number(q.get("ayat"))||null;
    if(!no||no<1||no>114){
      $("quranIsi").innerHTML='<p class="note">Surat tidak ditemukan. <a href="quran.html" style="font-weight:800;color:#1e7a46">Lihat daftar 114 surat →</a></p>';
      return;
    }
    await muatDaftarSurah();
    bukaSurah(no,ayat);
  }
})();
})();
