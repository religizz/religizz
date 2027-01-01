/* FONT ARAB RELIGIZZ — pilihan Kemenag / Utsmani / IndoPak (Fariz 2026-12-28).
   Performa 2026-12-30: font dipisah per pilihan (font-kemenag.css dll) dan
   hanya font terpilih yang dimuat, hanya di halaman yang memakai huruf Arab.
   Dulu ketiganya (493 KB) di-parse di setiap halaman. */
(function(){
"use strict";
var PILIHAN=[["kemenag","Kemenag"],["utsmani","Utsmani"],["indopak","IndoPak"]];
function ambil(){try{var v=localStorage.getItem("religizzFontArab");
  return PILIHAN.some(function(p){return p[0]===v;})?v:"kemenag";}catch(e){return "kemenag";}}
var termuat={};
function muat(v){
  if(termuat[v])return; termuat[v]=1;
  var l=document.createElement("link");l.rel="stylesheet";
  l.href="font-"+v+".css?v=20261230cepat1";document.head.appendChild(l);
  if(document.fonts&&document.fonts.load){
    var fam={kemenag:"ReligizzKemenag",utsmani:"ReligizzUtsmani",indopak:"ReligizzIndoPak"}[v];
    l.onload=function(){document.fonts.load("32px '"+fam+"'").catch(function(){});};
  }
}
function perluArab(){
  return !!document.querySelector(".arab,.surah-arab")||
    /(quran|surat|doa|doa-detail|sholat|asmaul-husna|tasbih|panduan-sholat)\.html/.test(location.pathname);
}
function terapkan(v,muatFont){
  document.documentElement.dataset.fontArab=v;
  var sel=document.getElementById("fontArabSelect");if(sel)sel.value=v;
  if(muatFont||perluArab())muat(v);
}
window.ReligizzFontArab={ambil:ambil,terapkan:function(v){
  try{localStorage.setItem("religizzFontArab",v);}catch(e){}terapkan(v,true);}};
var st=document.createElement("style");st.id="fontArabCss";
st.textContent="#pilihFontArab{display:flex;align-items:center;gap:8px;flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;margin:14px 0;padding:10px 12px;border:1.5px solid #e8c96a;border-radius:16px;background:rgba(255,250,235,.92)}"
+"#pilihFontArab b{color:#8a6508;font-size:.9rem}"
+"#pilihFontArab select{padding:8px 36px 8px 14px;border:1.5px solid #e8c96a;border-radius:999px;background:#fff;color:#8a6508;font-weight:800;cursor:pointer;font-family:inherit;font-size:.95rem}"
+"html[data-tema='gelap'] #pilihFontArab{background:rgba(24,21,14,.95);border-color:#8a6508}"
+"html[data-tema='gelap'] #pilihFontArab select{background:#262115;color:#e8c96a;border-color:#8a6508}";
document.head.appendChild(st);
function siap(fn){if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",fn);else fn();}
siap(function(){
  terapkan(ambil());
  if(!perluArab()&&window.MutationObserver){
    var mo=new MutationObserver(function(){
      if(document.querySelector(".arab,.surah-arab")){muat(ambil());mo.disconnect();}
    });
    mo.observe(document.body,{childList:true,subtree:true});
    setTimeout(function(){mo.disconnect();},15000);
  }
  var path=location.pathname;
  var adaPilihan=/(surat|doa|doa-detail|sholat|asmaul-husna)\.html/.test(path); /* daftar Quran Digital tanpa Huruf Arab (Fariz 2027-01-01) */
  if(!adaPilihan||document.getElementById("pilihFontArab"))return;
  var h1=document.querySelector("main h1")||document.querySelector("h1");
  if(!h1)return;
  var box=document.createElement("div");box.id="pilihFontArab";
  box.setAttribute("aria-label","Pilihan huruf Arab");
  box.innerHTML='<label for="fontArabSelect"><b>Huruf Arab:</b></label><select id="fontArabSelect" aria-label="Pilihan huruf Arab">'+PILIHAN.map(function(p){
    return '<option value="'+p[0]+'">'+p[1]+"</option>";}).join("")+"</select>";
  h1.insertAdjacentElement("afterend",box);
  box.querySelector("#fontArabSelect").onchange=function(){window.ReligizzFontArab.terapkan(this.value);};
  terapkan(ambil());
});
})();
