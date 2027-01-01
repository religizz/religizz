/* TOMBOL LATIN GLOBAL RELIGIZZ (Fariz 2026-12-28).
   Di halaman Doa, detail Doa, Quran, dan Surat ada tombol Latin global:
   sekali ketuk semua ayat/doa tampil Arabnya saja (latin + arti
   disembunyikan), ketuk lagi tampil lengkap. Tombol Latin satu-satu
   tiap ayat/doa tetap ada dan tetap bisa mengubah item itu sendiri.
   Pilihan tersimpan di localStorage religizzArabSaja, berlaku semua
   halaman tersebut. */
(function(){
"use strict";
var path=location.pathname;
if(!/(doa|doa-detail|surat|asmaul-husna)\.html/.test(path))return; /* daftar Quran Digital tanpa Latin/Tajwid (Fariz 2027-01-01) */
function aktif(){try{return localStorage.getItem("religizzArabSaja")==="1";}catch(e){return false;}}
function itemSemua(){return document.querySelectorAll(".ayat,.doa-item");}
function sinkronMata(el){
  var sembunyi=el.classList.contains("tanpa-latin-arti");
  el.querySelectorAll(".mata-ikon").forEach(function(m){m.textContent=sembunyi?"🙈":"👁️";});
}
function terapkanKe(el){
  if(!el||!el.classList)return;
  if(el.classList.contains("ayat")||el.classList.contains("doa-item")){
    el.classList.toggle("tanpa-latin-arti",aktif());
    sinkronMata(el);
  }
  if(el.querySelectorAll)el.querySelectorAll(".ayat,.doa-item").forEach(function(x){
    x.classList.toggle("tanpa-latin-arti",aktif());sinkronMata(x);
  });
}
function terapkanSemua(){itemSemua().forEach(function(el){
  el.classList.toggle("tanpa-latin-arti",aktif());sinkronMata(el);});}
window.ReligizzLatin={aktif:aktif,terapkanSemua:terapkanSemua};
function siap(fn){if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",fn);else fn();}
siap(function(){
  var st=document.createElement("style");st.id="latinBersamaCss";
  st.textContent=
  "#btnLatinGlobal,#btnTajwidGlobal{flex:none;white-space:nowrap;padding:8px 16px;border-radius:999px;border:1.5px solid #e8c96a;background:#fff;color:#8a6508;font-weight:800;cursor:pointer;font-family:inherit;font-size:.95rem;display:inline-flex;align-items:center;gap:6px}"+
  "#btnLatinGlobal.aktif{background:linear-gradient(135deg,#1e7a46,#14532d);border-color:#14532d;color:#fff}"+
  "html[data-tema='gelap'] #btnLatinGlobal{background:#262115;color:#e8c96a;border-color:#8a6508}"+
  "html[data-tema='gelap'] #btnLatinGlobal.aktif{background:linear-gradient(135deg,#1e7a46,#14532d);color:#fff}"+
  "#btnTajwidGlobal{border-radius:999px;border:1.5px solid #e8c96a;background:#fff;color:#8a6508;font-weight:800;cursor:pointer;font-family:inherit;font-size:.95rem;display:inline-flex;align-items:center;gap:6px}"+
  "#btnTajwidGlobal.aktif{background:linear-gradient(135deg,#9333ea,#6d28d9);border-color:#6d28d9;color:#fff}"+
  "html[data-tema='gelap'] #btnTajwidGlobal{background:#262115;color:#e8c96a;border-color:#8a6508}"+
  "html.tanpa-warna-tajwid .arab span{color:inherit!important}"+
  "#pilihFontArab select{flex:none}";
  document.head.appendChild(st);
  var btn=document.createElement("button");
  btn.type="button";btn.id="btnLatinGlobal";
  btn.title="Tampilkan Arabnya saja / tampilkan latin & arti semua";
  function label(){
    var on=aktif();
    btn.classList.toggle("aktif",on);
    btn.setAttribute("aria-pressed",on?"true":"false");
    btn.innerHTML=(on?"🙈":"👁️")+" Latin: "+(on?"Arab saja":"Tampil");
  }
  btn.onclick=function(){
    try{localStorage.setItem("religizzArabSaja",aktif()?"0":"1");}catch(e){}
    label();terapkanSemua();
  };
  label();
  var box=document.getElementById("pilihFontArab");
  if(box)box.appendChild(btn);
  /* Tombol Tajwid terpisah dari Latin (Fariz 2026-12-29): menghilangkan/
     menampilkan WARNA tajwid saja, teks Arab tetap. Satu baris dengan
     Huruf Arab + Latin di kotak yang sama. */
  if(/(quran|surat)\.html/.test(path)){
    function tajwidPolos(){try{return localStorage.getItem("religizzTajwidPolos")==="1";}catch(e){return false;}}
    var btnT=document.createElement("button");
    btnT.type="button";btnT.id="btnTajwidGlobal";
    btnT.title="Hilangkan / tampilkan warna tajwid";
    function labelT(){
      var polos=tajwidPolos();
      document.documentElement.classList.toggle("tanpa-warna-tajwid",polos);
      btnT.classList.toggle("aktif",polos);
      btnT.setAttribute("aria-pressed",polos?"true":"false");
      btnT.innerHTML="🎨 Tajwid: "+(polos?"Polos":"Warna");
    }
    btnT.onclick=function(){
      try{localStorage.setItem("religizzTajwidPolos",tajwidPolos()?"0":"1");}catch(e){}
      labelT();
    };
    labelT();
    if(box)box.appendChild(btnT);else btn.insertAdjacentElement("afterend",btnT);
  }
  else{
    var h1=document.querySelector("main h1")||document.querySelector("h1");
    if(h1)h1.insertAdjacentElement("afterend",btn);else document.body.appendChild(btn);
  }
  terapkanSemua();
  /* Ayat/doa yang baru dirender (fetch Quran, ganti pencarian/favorit)
     mengikuti pilihan global; tombol satu-satu sesudahnya bebas. */
  if(window.MutationObserver){
    new MutationObserver(function(muts){
      if(!aktif())return;
      muts.forEach(function(m){m.addedNodes.forEach(function(n){
        if(n.nodeType===1)terapkanKe(n);});});
    }).observe(document.body,{childList:true,subtree:true});
  }
});
})();
