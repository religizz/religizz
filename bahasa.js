/* Bahasa Religizz: Indonesia, English, العربية, Melayu. Label UI diterjemahkan; isi Arab Quran/doa tetap. */
(function(){
var BAHASA=[["id","Indonesia"],["en","English"],["ar","العربية"],["ms","Melayu"]];
var lang="id";try{lang=localStorage.getItem("religizzBahasa")||"id";}catch(e){}
if(!BAHASA.some(function(b){return b[0]===lang;}))lang="id";
var D=[
["Beranda","Home","الرئيسية","Laman Utama"],["Quran","Quran","القرآن","Quran"],["Sholat","Prayer","الصلاة","Solat"],
["Pengaturan","Settings","الإعدادات","Tetapan"],["Adzan","Adhan","الأذان","Azan"],["Input","Input","الإدخال","Input"],["Hasil","Results","النتائج","Hasil"],["Masuk ›","Sign in ›","تسجيل الدخول ›","Log masuk ›"],
["Assalamualaikum,","Assalamu alaikum,","السلام عليكم،","Assalamualaikum,"],
["Jadwal Adzan","Adhan Schedule","مواقيت الأذان","Jadual Azan"],["Agenda","Agenda","الأجندة","Agenda"],
["Artikel","Articles","المقالات","Artikel"],["Kiblat","Qibla","القبلة","Kiblat"],["Masjid","Mosques","المساجد","Masjid"],
["Makkah & Madinah","Makkah & Madinah","مكة والمدينة","Makkah & Madinah"],["Doa","Duas","الأدعية","Doa"],
["Tasbih","Tasbih","المسبحة","Tasbih"],["Zakat","Zakat","الزكاة","Zakat"],["Syahadat","Shahada","الشهادة","Syahadah"],["Perhitungan Zakat","Zakat Calculator","حاسبة الزكاة","Pengiraan Zakat"],["Zakat Maal","Zakat on Wealth","زكاة المال","Zakat Harta"],["Zakat Penghasilan","Zakat on Income","زكاة الدخل","Zakat Pendapatan"],["Zakat Emas","Zakat on Gold","زكاة الذهب","Zakat Emas"],["Zakat Fitrah","Zakat al-Fitr","زكاة الفطر","Zakat Fitrah"],["Dengarkan","Listen","استمع","Dengar"],["Dengarkan Keduanya","Listen to Both","استمع لكليهما","Dengar Kedua-duanya"],["Makna Syahadat","Meaning of Shahada","معنى الشهادة","Makna Syahadah"],["99 Name","99 Names","أسماء الله الحسنى","99 Name"],
["Fitur","Features","المزايا","Ciri"],["Lainnya ›","More ›","المزيد ›","Lain-lain ›"],
["Sholat Berikutnya","Next Prayer","الصلاة التالية","Solat Seterusnya"],["Sholat berikutnya","Next prayer","الصلاة التالية","Solat seterusnya"],
["Lihat Jadwal Sholat","View Prayer Schedule","عرض مواقيت الصلاة","Lihat Jadual Solat"],
["Quran Digital","Digital Quran","القرآن الرقمي","Quran Digital"],["Doa Harian","Daily Duas","الأدعية اليومية","Doa Harian"],
["Menuju Bulan Ramadhan","Counting Down to Ramadan","العد التنازلي لرمضان","Menuju Bulan Ramadan"],
["Baca Doanya","Read the Dua","اقرأ الدعاء","Baca Doanya"],["Hasil Agenda Sholat","Prayer Agenda Results","نتائج أجندة الصلاة","Hasil Agenda Solat"],
["Hari Ini","Today","اليوم","Hari Ini"],["Buka Agenda Sholat ›","Open Prayer Agenda ›","افتح أجندة الصلاة ›","Buka Agenda Solat ›"],
["Agenda Sholat","Prayer Agenda","أجندة الصلاة","Agenda Solat"],["Arah Kiblat","Qibla Direction","اتجاه القبلة","Arah Kiblat"],
["Waktu Sholat","Prayer Time","وقت الصلاة","Waktu Solat"],["Sudah masuk waktu sholat. Suara & getar berhenti setelah pop-up ini ditutup.","Prayer time has arrived. Sound and vibration stop after this pop-up is closed.","حان وقت الصلاة. يتوقف الصوت والاهتزاز بعد إغلاق هذه النافذة.","Sudah masuk waktu solat. Bunyi & getaran berhenti selepas pop-up ini ditutup."],
["Alhamdulillah, Tutup","Alhamdulillah, Close","الحمد لله، إغلاق","Alhamdulillah, Tutup"],
["Aplikasi Religizz","Religizz App","تطبيق Religizz","Aplikasi Religizz"],["Nanti Saja","Later","لاحقًا","Nanti Sahaja"],
["Aktifkan Notifikasi Adzan","Enable Adhan Notifications","تفعيل إشعارات الأذان","Aktifkan Notifikasi Azan"],
["Tes Suara & Getar","Test Sound & Vibration","اختبار الصوت والاهتزاز","Uji Bunyi & Getaran"],
["Memuat lokasi…","Loading location…","جارٍ تحميل الموقع…","Memuatkan lokasi…"],
["Tidak ada lokasi","No location","لا يوجد موقع","Tiada lokasi"],["Lokasi Saya","My Location","موقعي","Lokasi Saya"],
["Semua Menu","All Menus","كل القوائم","Semua Menu"],["Kembali ke Beranda Religizz","Back to Religizz Home","العودة إلى رئيسية Religizz","Kembali ke Laman Utama Religizz"],
["Jadwal Adzan Hari Ini","Today's Adhan Schedule","مواقيت أذان اليوم","Jadual Azan Hari Ini"],
["Panduan Sholat Lengkap ›","Complete Prayer Guide ›","دليل الصلاة الكامل ›","Panduan Solat Lengkap ›"],
["Panduan Sholat Lengkap","Complete Prayer Guide","دليل الصلاة الكامل","Panduan Solat Lengkap"],
["Cari Kota","Search City","ابحث عن مدينة","Cari Bandar"],["Per Bulan","Monthly","شهري","Bulanan"],
["Subuh","Fajr","الفجر","Subuh"],["Dzuhur","Dhuhr","الظهر","Zohor"],["Ashar","Asr","العصر","Asar"],
["Maghrib","Maghrib","المغرب","Maghrib"],["Isya","Isha","العشاء","Isyak"],["(besok)","(tomorrow)","(غدًا)","(esok)"],
["Doa Sehari-hari","Daily Duas","الأدعية اليومية","Doa Harian"],["Favorit Saya","My Favorites","المفضلة","Kegemaran Saya"],
["Semua Doa Sehari-hari","All Daily Duas","كل الأدعية اليومية","Semua Doa Harian"],["Semua Doa","All Duas","كل الأدعية","Semua Doa"],
["Doa sebelumnya","Previous dua","الدعاء السابق","Doa sebelumnya"],["Doa berikutnya","Next dua","الدعاء التالي","Doa seterusnya"],
["Memuat doa…","Loading dua…","جارٍ تحميل الدعاء…","Memuatkan doa…"],["Memuat artikel…","Loading articles…","جارٍ تحميل المقالات…","Memuatkan artikel…"],
["Memuat agenda sholat…","Loading prayer agenda…","جارٍ تحميل أجندة الصلاة…","Memuatkan agenda solat…"],
["Memuat hasil agenda sholat…","Loading prayer agenda results…","جارٍ تحميل نتائج أجندة الصلاة…","Memuatkan hasil agenda solat…"],
["Tasbih Digital","Digital Tasbih","المسبحة الرقمية","Tasbih Digital"],["Mundur","Back","رجوع","Undur"],
["Maju +1","Forward +1","تقدم +1","Maju +1"],["Ulangi","Reset","إعادة","Ulang"],["Warna biji tasbih","Tasbih bead color","لون حبات المسبحة","Warna biji tasbih"],
["Bacaan Dzikir","Dhikr Readings","أذكار","Bacaan Zikir"],["dari 33 · ketuk untuk dzikir","of 33 · tap to count dhikr","من 33 · انقر للذكر","daripada 33 · ketuk untuk berzikir"],
["Masjid Terdekat","Nearest Mosques","أقرب المساجد","Masjid Terdekat"],["Cari","Search","بحث","Cari"],["Filter","Filter","تصفية","Penapis"],
["Tambah Masjid","Add Mosque","إضافة مسجد","Tambah Masjid"],["Radius","Radius","النطاق","Radius"],["Tampilkan","Show","عرض","Paparkan"],
["Masjid & Musholla","Mosques & Prayer Rooms","المساجد والمصليات","Masjid & Surau"],["Masjid saja","Mosques only","المساجد فقط","Masjid sahaja"],
["Musholla saja","Prayer rooms only","المصليات فقط","Surau sahaja"],["Urutkan","Sort","ترتيب","Susun"],["Terdekat","Nearest","الأقرب","Terdekat"],
["Nama A–Z","Name A–Z","الاسم أ–ي","Nama A–Z"],["Syarat tampil","Display conditions","شروط العرض","Syarat paparan"],
["Hanya yang ada namanya","Only named places","ذوو الأسماء فقط","Hanya yang ada namanya"],["Hanya yang ada alamatnya","Only with addresses","ذوو العناوين فقط","Hanya yang ada alamatnya"],
["Muat Masjid yang Lain","Load More Mosques","تحميل المزيد من المساجد","Muat Masjid Lain"],["Perbesar Radius","Expand Radius","توسيع النطاق","Besarkan Radius"],
["Coba Lagi","Try Again","حاول مجددًا","Cuba Lagi"],["Rute","Route","الاتجاهات","Laluan"],
["Aktifkan Kompas HP","Enable Phone Compass","تفعيل بوصلة الهاتف","Aktifkan Kompas Telefon"],
["Derajat Kiblat","Qibla Degree","درجة القبلة","Darjah Kiblat"],["Jarak ke Kaaba","Distance to Kaaba","المسافة إلى الكعبة","Jarak ke Kaabah"],
["HP Menghadap","Phone Facing","اتجاه الهاتف","Telefon Menghadap"],["Menghitung arah kiblat…","Calculating qibla direction…","جارٍ حساب اتجاه القبلة…","Mengira arah kiblat…"],
["Siaran Langsung","Live Broadcast","بث مباشر","Siaran Langsung"],["Buka Live Makkah","Open Makkah Live","فتح بث مكة","Buka Live Makkah"],
["Buka Live Madinah","Open Madinah Live","فتح بث المدينة","Buka Live Madinah"],["Tempat Bersejarah Nabi ﷺ","Historic Places of the Prophet ﷺ","أماكن تاريخية للنبي ﷺ","Tempat Bersejarah Nabi ﷺ"],
["Lihat di Peta","View on Map","عرض على الخريطة","Lihat di Peta"],["Makkah","Makkah","مكة","Makkah"],["Madinah","Madinah","المدينة","Madinah"],
["Daftar 114 Surat","List of 114 Surahs","قائمة 114 سورة","Senarai 114 Surah"],["Surat","Surah","سورة","Surah"],
["Surat sebelumnya","Previous surah","السورة السابقة","Surah sebelumnya"],["Surat berikutnya","Next surah","السورة التالية","Surah seterusnya"],
["Daftar Surat","Surah List","قائمة السور","Senarai Surah"],["Memuat daftar surah…","Loading surah list…","جارٍ تحميل قائمة السور…","Memuatkan senarai surah…"],
["Memuat surat…","Loading surah…","جارٍ تحميل السورة…","Memuatkan surah…"],["Huruf Arab","Arabic Script","الحروف العربية","Huruf Arab"],
["Latin","Latin","اللاتينية","Latin"],["Tajwid","Tajwid","التجويد","Tajwid"],["Warna","Color","ملون","Warna"],["Polos","Plain","عادي","Polos"],
["Terjemahan","Translation","الترجمة","Terjemahan"],["Audio","Audio","الصوت","Audio"],["Share","Share","مشاركة","Kongsi"],
["Copy","Copy","نسخ","Salin"],["Favorit","Favorite","المفضلة","Kegemaran"],["Penanda","Bookmark","علامة","Penanda"],
["Terakhir dibaca","Last read","آخر قراءة","Terakhir dibaca"],["Lanjutkan","Continue","متابعة","Sambung"],
["Pengaturan Adzan","Adhan Settings","إعدادات الأذان","Tetapan Azan"],["Getar","Vibration","الاهتزاز","Getaran"],
["Pengingat sebelum adzan","Reminder before adhan","تذكير قبل الأذان","Peringatan sebelum azan"],["Mati","Off","إيقاف","Mati"],
["Senyap otomatis","Automatic silence","الصمت التلقائي","Senyap automatik"],["Suara adzan","Adhan sound","صوت الأذان","Bunyi azan"],
["Adzan penuh","Full adhan","أذان كامل","Azan penuh"],["Adzan singkat","Short adhan","أذان قصير","Azan ringkas"],
["Tanpa suara","No sound","بدون صوت","Tanpa bunyi"],["Pilihan suara adzan","Adhan voice choice","اختيار صوت الأذان","Pilihan bunyi azan"],
["Bawaan","Default","الافتراضي","Lalai"],["Klasik","Classic","كلاسيكي","Klasik"],["Jaga Adzan Offline","Keep Offline Adhan","الحفاظ على الأذان دون اتصال","Jaga Azan Luar Talian"],
["Izinkan Alarm Tepat Waktu","Allow Exact Alarms","السماح بالمنبهات الدقيقة","Benarkan Penggera Tepat Masa"],
["Bebaskan dari Penghemat Baterai","Exempt from Battery Saver","الاستثناء من موفر البطارية","Bebaskan daripada Penjimat Bateri"],
["Izinkan Notifikasi Adzan","Allow Adhan Notifications","السماح بإشعارات الأذان","Benarkan Notifikasi Azan"],
["Izinkan Layar Penuh Adzan","Allow Full-Screen Adhan","السماح بأذان ملء الشاشة","Benarkan Azan Skrin Penuh"],
["Aktifkan Autostart Religizz","Enable Religizz Autostart","تفعيل التشغيل التلقائي","Aktifkan Autostart Religizz"],
["Panduan Izin Adzan","Adhan Permission Guide","دليل أذونات الأذان","Panduan Kebenaran Azan"],
["Salin Laporan Diagnostik Adzan","Copy Adhan Diagnostic Report","نسخ تقرير تشخيص الأذان","Salin Laporan Diagnostik Azan"],
["Bahasa","Language","اللغة","Bahasa"],["Pilih Bahasa","Choose Language","اختر اللغة","Pilih Bahasa"],
["Bahasa aplikasi","App language","لغة التطبيق","Bahasa aplikasi"],
["Sholat Wajib 5 Waktu","5 Obligatory Prayers","الصلوات الخمس المفروضة","Solat Wajib 5 Waktu"],["Rakaat","Rak'ahs","ركعات","Rakaat"],
["Waktunya","Its time","وقتها","Waktunya"],["Sholat Jumat","Friday Prayer","صلاة الجمعة","Solat Jumaat"],
["Sholat Jamak & Qashar (Musafir)","Combined & Shortened Prayer (Traveler)","الجمع والقصر للمسافر","Solat Jamak & Qasar (Musafir)"],
["Sholat Sunnah Lainnya","Other Sunnah Prayers","صلوات سنة أخرى","Solat Sunat Lain"],
["Tata Cara, Gerakan & Bacaan Sholat","Prayer Method, Movements & Recitations","طريقة الصلاة وحركاتها وأذكارها","Tata Cara, Pergerakan & Bacaan Solat"],
["Kembali ke Jadwal Adzan","Back to Adhan Schedule","العودة إلى مواقيت الأذان","Kembali ke Jadual Azan"],
["Masuk","Sign in","تسجيل الدخول","Log masuk"],["Keluar","Sign out","تسجيل الخروج","Log keluar"],
["Email","Email","البريد الإلكتروني","E-mel"],["Password","Password","كلمة المرور","Kata laluan"],
["Lupa password","Forgot password","نسيت كلمة المرور","Lupa kata laluan"],["Daftar","Register","إنشاء حساب","Daftar"],
["Simpan","Save","حفظ","Simpan"],["Batal","Cancel","إلغاء","Batal"],["Tutup","Close","إغلاق","Tutup"],
["Berjamaah","In congregation","جماعة","Berjemaah"],["Sendiri","Alone","منفردًا","Sendiri"],["Tidak Sholat","Did not pray","لم أصلِّ","Tidak Solat"],
["Cari surat…","Search surah…","ابحث عن سورة…","Cari surah…"],["Cari doa…","Search dua…","ابحث عن دعاء…","Cari doa…"],
["Cari nama…","Search name…","ابحث عن اسم…","Cari nama…"],["Cari kota atau negara…","Search city or country…","ابحث عن مدينة أو دولة…","Cari bandar atau negara…"],
["Aktifkan","Enable","تفعيل","Aktifkan"],["Unduh Aplikasi Terbaru","Download Latest App","تنزيل أحدث تطبيق","Muat Turun Aplikasi Terkini"],
["Alamat baru","New address","عنوان جديد","Alamat baharu"],["Notifikasi Aktif ✓","Notifications On ✓","الإشعارات مفعلة ✓","Notifikasi Aktif ✓"]
];
var IDX={id:0,en:1,ar:2,ms:3};
var MAP={};D.forEach(function(r){MAP[r[0]]=r;});
function tr(s){
 if(lang==="id"||!s)return s;
 var t=s.trim();if(!t)return s;
 var lead=s.slice(0,s.indexOf(t)),tail=s.slice(s.indexOf(t)+t.length);
 /* emoji/ikon di depan */
 var m=t.match(/^([\u{1F000}-\u{1FAFF}\u2600-\u27BF\uFE0F\s←→‹›+•·—-]*)(.*)$/u);
 var pre="",core=t;
 if(m&&m[2]&&MAP[m[2].trim()]){pre=m[1];core=m[2].trim();}
 if(MAP[core])return lead+pre+MAP[core][IDX[lang]]+tail;
 var out=t;
 var P={
  en:[[/dalam (\d+) menit (\d+) detik lagi/g,"in $1m $2s"],[/dalam (\d+) jam (\d+) menit lagi/g,"in $1h $2m"],[/dalam (\d+) menit lagi/g,"in $1 minutes"],[/(\d+) jam (\d+) menit/g,"$1h $2m"],[/(\d+) menit/g,"$1 minutes"],[/(\d+) jam/g,"$1 hours"],[/— (\d+) hari lagi/g,"— $1 days left"],[/(\d+) hari lagi/g,"$1 days left"],[/58 doa lengkap/g,"58 complete duas"],[/dengan audio/g,"with audio"],[/Tajwid berwarna,/g,"Colored tajwid,"],[/latin, terjemahan,/g,"latin, translation,"],[/audio per ayat/g,"audio per ayah"],[/Memuat/g,"Loading"],[/ayat/g,"ayah"],[/Ayat/g,"Ayah"]],
  ar:[[/dalam (\d+) menit (\d+) detik lagi/g,"بعد $1 دقيقة و$2 ثانية"],[/dalam (\d+) jam (\d+) menit lagi/g,"بعد $1 ساعة و$2 دقيقة"],[/dalam (\d+) menit lagi/g,"بعد $1 دقيقة"],[/(\d+) jam (\d+) menit/g,"$1 ساعة و$2 دقيقة"],[/(\d+) menit/g,"$1 دقيقة"],[/(\d+) jam/g,"$1 ساعة"],[/— (\d+) hari lagi/g,"— تبقى $1 يوم"],[/(\d+) hari lagi/g,"تبقى $1 يوم"],[/58 doa lengkap/g,"58 دعاء كاملًا"],[/dengan audio/g,"مع الصوت"],[/Tajwid berwarna,/g,"تجويد ملون،"],[/latin, terjemahan,/g,"لاتينية، ترجمة،"],[/audio per ayat/g,"صوت لكل آية"],[/Memuat/g,"جارٍ التحميل"]],
  ms:[[/dalam (\d+) menit (\d+) detik lagi/g,"dalam $1 minit $2 saat lagi"],[/dalam (\d+) jam (\d+) menit lagi/g,"dalam $1 jam $2 minit lagi"],[/(\d+) menit/g,"$1 minit"],[/58 doa lengkap/g,"58 doa lengkap"],[/Tajwid berwarna,/g,"Tajwid berwarna,"],[/terjemahan,/g,"terjemahan,"],[/audio per ayat/g,"audio setiap ayat"],[/Memuat/g,"Memuatkan"]]
 };
 (P[lang]||[]).forEach(function(p){out=out.replace(p[0],p[1]);});
 return lead+out+tail;
}
function apply(root){
 if(lang==="id")return;
 var w=document.createTreeWalker(root||document.body,NodeFilter.SHOW_TEXT,{acceptNode:function(n){
  var p=n.parentElement;if(!p)return NodeFilter.FILTER_REJECT;
  if(/SCRIPT|STYLE|TEXTAREA/.test(p.tagName))return NodeFilter.FILTER_REJECT;
  if(p.closest(".arab, .ayat-arab"))return NodeFilter.FILTER_REJECT;
  return NodeFilter.FILTER_ACCEPT;}});
 var nodes=[];while(w.nextNode())nodes.push(w.currentNode);
 nodes.forEach(function(n){var v=tr(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v;});
 (root||document).querySelectorAll&& (root||document).querySelectorAll("[placeholder],[title],[aria-label]").forEach(function(el){
  ["placeholder","title","aria-label"].forEach(function(a){if(el.getAttribute(a))el.setAttribute(a,tr(el.getAttribute(a)));});});
}
function setLang(l){try{localStorage.setItem("religizzBahasa",l);}catch(e){}location.reload();}
function picker(){
 var ov=document.createElement("div");ov.id="rgBahasaOv";
 ov.style.cssText="position:fixed;inset:0;z-index:9999;background:rgba(20,16,8,.55);display:flex;align-items:center;justify-content:center;padding:20px";
 var box=document.createElement("div");
 box.style.cssText="background:#fffaf0;color:#3f3413;border-radius:22px;padding:22px;width:min(340px,100%);box-shadow:0 20px 60px rgba(0,0,0,.35);border:1px solid #e8c96a";
 box.innerHTML="<div style='font-weight:800;font-size:1.15rem;margin-bottom:14px;text-align:center;display:flex;align-items:center;justify-content:center;gap:9px'><img src='ikon3d/translate.svg?v=20261230translate1' alt='' style='width:36px;height:36px;object-fit:contain'>"+tr("Pilih Bahasa")+"</div>";
 BAHASA.forEach(function(b){
  var btn=document.createElement("button");btn.textContent=(b[0]===lang?"✓ ":"")+b[1];
  btn.style.cssText="display:block;width:100%;padding:13px;margin:8px 0;border-radius:14px;border:1px solid #e8c96a;background:"+(b[0]===lang?"#03503e":"#fff")+";color:"+(b[0]===lang?"#fff":"#3f3413")+";font:inherit;font-weight:700;cursor:pointer";
  btn.onclick=function(){setLang(b[0]);};box.appendChild(btn);});
 var x=document.createElement("button");x.textContent=tr("Tutup");
 x.style.cssText="display:block;width:100%;padding:11px;margin-top:6px;border-radius:14px;border:0;background:transparent;font:inherit;cursor:pointer;color:#8a6508;font-weight:700";
 x.onclick=function(){ov.remove();};box.appendChild(x);
 ov.appendChild(box);ov.onclick=function(e){if(e.target===ov)ov.remove();};
 document.body.appendChild(ov);
}
window.ReligizzBahasa={pilih:picker,lang:lang};
function init(){
 document.documentElement.lang=lang;
 document.documentElement.dir=(lang==="ar"?"rtl":"ltr");
 /* tombol globe di header bersama, sama di semua halaman */
 var header=document.querySelector("header");
 if(header&&!document.getElementById("rgBahasaBtn")){
  var btn=document.createElement("button");btn.id="rgBahasaBtn";btn.type="button";
  btn.innerHTML="<img src='ikon3d/translate.svg?v=20261230translate1' alt='' style='width:34px!important;height:34px!important;object-fit:contain;display:block'>";btn.title=tr("Bahasa");btn.setAttribute("aria-label",tr("Bahasa"));
  btn.style.cssText="width:46px!important;height:46px!important;min-width:46px;border-radius:50%;border:1px solid rgba(200,160,60,.55);background:rgba(255,255,255,.75);cursor:pointer;flex:none;display:inline-flex;align-items:center;justify-content:center;padding:0";
  btn.onclick=picker;
  var bell=header.querySelector("[class*=lonceng],[class*=bell],button[aria-label*=otifikasi]");
  if(bell&&bell.parentElement)bell.parentElement.insertBefore(btn,bell);
  else header.appendChild(btn);
 }
 /* Menu Bahasa Aplikasi di panel Akun (Fariz 2026-12-31, dipindah
    dari Pengaturan Adzan; tombol globe header tetap). */
 (function kartuBahasaAkun(coba){
  if(document.getElementById("rgBahasaKartu"))return;
  if(!/akun\.html$/.test(location.pathname))return;var panel=document.getElementById("panelAkun");
  var status=document.getElementById("akStatus");
  if(!panel||!status){if((coba||0)<50)setTimeout(function(){kartuBahasaAkun((coba||0)+1);},200);return;}
  var card=document.createElement("div");card.id="rgBahasaKartu";
  card.style.cssText="margin:14px 0 0;padding:12px 14px;border-radius:14px;border:1px solid rgba(201,162,39,.45);display:flex;align-items:center;gap:12px;justify-content:space-between";
  var cur=BAHASA.filter(function(b){return b[0]===lang;})[0][1];
  card.innerHTML="<div style='display:flex;align-items:center;gap:11px;min-width:0'><img src='ikon3d/translate.svg?v=20261230translate1' alt='' style='width:40px;height:40px;object-fit:contain;flex:none'><div><div style='font-weight:800;color:#14532d'>"+tr("Bahasa")+"</div><div style='opacity:.8;font-size:.88rem'>"+tr("Bahasa aplikasi")+"</div></div></div>";
  var b2=document.createElement("button");b2.type="button";b2.textContent=cur+" ›";
  b2.style.cssText="padding:10px 16px;border-radius:999px;border:1.5px solid #c9a227;background:transparent;color:#14532d;font:inherit;font-weight:800;cursor:pointer;flex:none";
  b2.onclick=picker;card.appendChild(b2);
  status.parentNode.insertBefore(card,status);
 })(0);
 apply(document.body);
 if(lang!=="id"){
  var mo=new MutationObserver(function(muts){
   mo.disconnect();
   muts.forEach(function(m){m.addedNodes.forEach(function(n){
    if(n.nodeType===1)apply(n);else if(n.nodeType===3){var v=tr(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v;}});});
   mo.observe(document.body,{childList:true,subtree:true});
  });
  mo.observe(document.body,{childList:true,subtree:true});
 }
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
