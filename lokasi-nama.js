// Nama tempat dari koordinat (reverse geocode) — tampilan lokasi Religizz
// memakai nama kelurahan/kecamatan/kota/wilayah, bukan angka koordinat.
(function(){
  "use strict";
  var KUNCI="religizzNamaTempatV2";
  function bersih(s){return String(s||"").replace(/\s+/g," ").trim();}
  function sepertiKoordinat(nama){
    nama=bersih(nama);
    return !nama||/^-?\d{1,3}[.,]\d+\s*[, ]\s*-?\d{1,3}[.,]\d+$/.test(nama)
      ||/\(-?\d{1,3}[.,]\d+\s*,\s*-?\d{1,3}[.,]\d+\)/.test(nama);
  }
  function kunciKoordinat(lat,lon){return Number(lat).toFixed(3)+","+Number(lon).toFixed(3);}
  function bacaCache(){
    try{return JSON.parse(localStorage.getItem(KUNCI)||"{}")||{};}catch(e){return {};}
  }
  function simpanCache(lat,lon,hasil){
    try{
      var c=bacaCache();c[kunciKoordinat(lat,lon)]=hasil;
      var kunci=Object.keys(c);
      if(kunci.length>40)kunci.slice(0,kunci.length-40).forEach(function(k){delete c[k];});
      localStorage.setItem(KUNCI,JSON.stringify(c));
    }catch(e){}
  }
  function gabung(bagian){
    var hasil=[],terlihat={};
    bagian.forEach(function(b){
      b=bersih(b);if(!b)return;
      var k=b.toLowerCase();
      if(terlihat[k])return;
      // Lewati bagian yang sudah terkandung utuh di bagian lain,
      // mis. "Jakarta" di dalam "Jakarta Selatan".
      for(var i=0;i<hasil.length;i++){
        if(hasil[i].toLowerCase().indexOf(k)>=0)return;
      }
      terlihat[k]=1;hasil.push(b);
    });
    return hasil.slice(0,3).join(", ");
  }
  function rapikanKota(kota){
    kota=bersih(kota);
    if(/^Daerah Khusus Ibukota Jakarta$/i.test(kota))return "Jakarta";
    if(/^Daerah Istimewa Yogyakarta$/i.test(kota))return "Yogyakarta";
    return kota;
  }
  function dariAlamat(a){
    if(!a)return {nama:"",kodeNegara:""};
    var kecil=a.village||a.suburb||a.neighbourhood||a.quarter||a.hamlet||a.residential||"";
    var tengah=a.city_district||a.district||a.municipality||a.subdistrict||"";
    var kota=rapikanKota(a.city||a.town||a.county||a.state_district||"");
    var wilayah=a.state||a.region||a.country||"";
    // Kelurahan + kecamatan/kota lebih berguna daripada provinsi yang panjang;
    // bila kota tidak ada, wilayah jadi penutupnya. Negara hanya kode
    // untuk logo bendera, nama negaranya tidak ditampilkan.
    return {nama:gabung([kecil,tengah,kota||wilayah]),
      kodeNegara:String(a.country_code||"").toLowerCase()};
  }
  function ambilJson(url){
    var ctrl=("AbortController" in window)?new AbortController():null;
    var timer=ctrl?setTimeout(function(){ctrl.abort();},8000):null;
    return fetch(url,ctrl?{signal:ctrl.signal}:undefined).then(function(r){
      if(timer)clearTimeout(timer);
      if(!r.ok)throw new Error("http "+r.status);
      return r.json();
    }).catch(function(e){if(timer)clearTimeout(timer);throw e;});
  }
  function cariDetail(lat,lon){
    lat=Number(lat);lon=Number(lon);
    if(!isFinite(lat)||!isFinite(lon))return Promise.resolve({nama:"",kodeNegara:""});
    var cache=bacaCache()[kunciKoordinat(lat,lon)];
    if(cache&&cache.nama&&!sepertiKoordinat(cache.nama))return Promise.resolve(cache);
    var url="https://nominatim.openstreetmap.org/reverse?format=jsonv2&addressdetails=1"
      +"&zoom=14&accept-language=id,en&lat="+encodeURIComponent(lat)
      +"&lon="+encodeURIComponent(lon);
    return ambilJson(url).then(function(j){
      var hasil=dariAlamat(j&&j.address);
      if(!hasil.nama&&j&&j.display_name)
        hasil.nama=gabung(String(j.display_name).split(",").slice(0,3));
      if(hasil.nama&&!sepertiKoordinat(hasil.nama)){simpanCache(lat,lon,hasil);return hasil;}
      throw new Error("nama kosong");
    }).catch(function(){
      // Cadangan bila Nominatim gagal/limit: BigDataCloud (tanpa kunci).
      var url2="https://api.bigdatacloud.net/data/reverse-geocode-client?latitude="
        +encodeURIComponent(lat)+"&longitude="+encodeURIComponent(lon)
        +"&localityLanguage=id";
      return ambilJson(url2).then(function(j){
        var hasil={nama:gabung([j&&(j.locality||j.city),
            rapikanKota(j&&j.city)||(j&&j.principalSubdivision)]),
          kodeNegara:String((j&&j.countryCode)||"").toLowerCase()};
        if(hasil.nama&&!sepertiKoordinat(hasil.nama))simpanCache(lat,lon,hasil);
        return hasil;
      }).catch(function(){return {nama:"",kodeNegara:""};});
    });
  }
  function cariNamaTempat(lat,lon){
    return cariDetail(lat,lon).then(function(h){return h.nama;});
  }
  // Logo bendera negara saja, tanpa teks nama negara.
  function benderaHtml(kodeNegara){
    kodeNegara=String(kodeNegara||"").toLowerCase();
    if(!/^[a-z]{2}$/.test(kodeNegara))return "";
    return '<img src="https://flagcdn.com/w40/'+kodeNegara+'.png" alt="" '
      +'style="width:22px;height:auto;border-radius:3px;vertical-align:-3px;'
      +'margin-left:6px;box-shadow:0 0 0 1px rgba(0,0,0,.18)">';
  }
  window.ReligizzNamaTempat={
    cari:cariNamaTempat,
    cariDetail:cariDetail,
    benderaHtml:benderaHtml,
    sepertiKoordinat:sepertiKoordinat
  };
})();
