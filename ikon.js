/* IKON RELIGIZZ — SATU GAYA, SEMUA HALAMAN.
   Perintah Fariz 2026-12-28: seluruh ikon Religizz elegan & profesional.
   Ikon UI = SVG garis (stroke) satu gaya, warna mengikuti konteks
   (emerald/gold), ukuran seragam, sejajar simetris. File ini mengganti
   emoji ikon di teks halaman (termasuk konten dinamis/panel) menjadi SVG.
   Halaman baru WAJIB memuat file ini sebelum akun-bersama.js/header-bersama.js:
   <script src="ikon.js?v=20261228audit1"></script>
   Emoji yang memang isi konten dan ingin dipertahankan: beri atribut
   data-ikon-emoji pada elemen pembungkusnya. */
(function(){
"use strict";
var P={
bell:'<path d="M6 9.5a6 6 0 1 1 12 0c0 4.5 1.8 5.5 1.8 5.5H4.2S6 14 6 9.5"/><path d="M10 19.5a2.2 2.2 0 0 0 4 0"/>',
bellOff:'<path d="M6 9.5a6 6 0 0 1 9.2-5.1M18 9.5c0 4.5 1.8 5.5 1.8 5.5H8"/><path d="M10 19.5a2.2 2.2 0 0 0 4 0"/><path d="m4 4 16 16"/>',
moon:'<path d="M20 13.6A8.6 8.6 0 1 1 10.4 4a7 7 0 0 0 9.6 9.6Z"/>',
sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5 5l1.7 1.7M17.3 17.3 19 19M19 5l-1.7 1.7M6.7 17.3 5 19"/>',
sunrise:'<path d="M6 18a6 6 0 0 1 12 0"/><path d="M12 6V3M5.6 8.6 4 7M18.4 8.6 20 7M3 21h18M7 21h10"/>',
sunset:'<path d="M6 18a6 6 0 0 1 12 0"/><path d="M12 3v3M5.6 8.6 4 7M18.4 8.6 20 7M3 21h18"/>',
user:'<circle cx="12" cy="8" r="3.6"/><path d="M5 20.2c1.2-3.3 3.8-5 7-5s5.8 1.7 7 5"/>',
users:'<circle cx="9" cy="8.5" r="3.2"/><path d="M3.5 19.5c.9-2.9 3-4.4 5.5-4.4s4.6 1.5 5.5 4.4"/><path d="M15.5 5.8a3.2 3.2 0 0 1 0 5.5M17.8 15.4c1.7.6 3 2 3.7 4.1"/>',
gear:'<path d="M19.02 9.09 19.51 10.81 21.33 10.90 21.33 13.10 19.51 13.19 19.02 14.91 18.15 16.47 19.38 17.82 17.82 19.38 16.47 18.15 14.91 19.02 13.19 19.51 13.10 21.33 10.90 21.33 10.81 19.51 9.09 19.02 7.53 18.15 6.18 19.38 4.62 17.82 5.85 16.47 4.98 14.91 4.49 13.19 2.67 13.10 2.67 10.90 4.49 10.81 4.98 9.09 5.85 7.53 4.62 6.18 6.18 4.62 7.53 5.85 9.09 4.98 10.81 4.49 10.90 2.67 13.10 2.67 13.19 4.49 14.91 4.98 16.47 5.85 17.82 4.62 19.38 6.18 18.15 7.53Z"/><circle cx="12" cy="12" r="3.2"/>',
checkCircle:'<circle cx="12" cy="12" r="9"/><path d="m8.4 12.3 2.5 2.5 4.8-5.3"/>',
xCircle:'<circle cx="12" cy="12" r="9"/><path d="m9 9 6 6M15 9l-6 6"/>',
compass:'<circle cx="12" cy="12" r="9.2"/><path d="m15.6 8.4-2.1 5.1-5.1 2.1 2.1-5.1Z"/><circle cx="12" cy="12" r="0.6" fill="currentColor"/>',
home:'<path d="m4 11.2 8-7.2 8 7.2"/><path d="M6.2 9.8V20h11.6V9.8"/><path d="M10 20v-5h4v5"/>',
book:'<path d="M12 6.2C10.2 4.8 8 4.2 5 4.2v14c3 0 5.2.6 7 2 1.8-1.4 4-2 7-2v-14c-3 0-5.2.6-7 2Z"/><path d="M12 6.2v14"/>',
books:'<path d="M5 4.5A1.5 1.5 0 0 1 6.5 3H19v15H6.5A1.5 1.5 0 0 0 5 19.5Z"/><path d="M5 19.5A1.5 1.5 0 0 1 6.5 18H19v3H6.5"/>',
mosque:'<path d="M12 2.8c.7 2.4 4.3 3.6 4.3 6.7H7.7c0-3.1 3.6-4.3 4.3-6.7Z"/><path d="M5.5 20.5v-8h13v8"/><path d="M3.5 20.5h17"/><path d="M10 20.5v-3.8a2 2 0 0 1 4 0v3.8"/><path d="M3.2 20.5V10M20.8 20.5V10"/><path d="M2.2 10h2M19.8 10h2M3.2 10c0-1.4.9-2 0-3.4M20.8 10c0-1.4-.9-2 0-3.4"/>',
kaaba:'<path d="m12 3 8 4v10l-8 4-8-4V7Z"/><path d="m4 7 8 4 8-4"/><path d="M12 11v10"/><path d="m4 10.4 8 4 8-4"/>',
hands:(function(){var t='<g stroke="#a85f36" stroke-width=".8" stroke-linejoin="round">'
+'<path d="M10.2 36V19.5q0-4.6 2.9-4.6t2.9 4.6V36Z" fill="url(#rg3Skin)"/>'
+'<path d="M16.6 36V14.8q0-4.9 3-4.9t3 4.9V36Z" fill="url(#rg3Skin)"/>'
+'<path d="M23 36V12.6q0-5 3-5t3 5V36Z" fill="url(#rg3Skin)"/>'
+'<path d="M29.4 36V15.4q0-4.8 2.9-4.8t2.9 4.8V36Z" fill="url(#rg3Skin)"/>'
+'<path d="M9.4 33.5q-.4 13 4.6 19.2 2.8 3.4 7.6 3.4h6.2q6.6 0 7.2-7.4l.6-15.2q-6.8-2.2-13.1-2.2t-13.1 2.2Z" fill="url(#rg3Skin)"/>'
+'<path d="M34.6 40.5q6.2-1.6 7-7.2.6-4.4-2.4-5.4-3.4-1.1-5.6 3.2-1.8 3.6-1.2 8Z" fill="url(#rg3Skin)"/></g>'
+'<g fill="#ffe3cf" opacity=".9"><ellipse cx="13.1" cy="18.6" rx="1.7" ry="2.5"/><ellipse cx="19.6" cy="13.9" rx="1.8" ry="2.7"/><ellipse cx="26" cy="11.7" rx="1.8" ry="2.7"/><ellipse cx="32.3" cy="14.5" rx="1.7" ry="2.6"/></g>'
+'<g fill="none" stroke="#b96f43" stroke-width="1" stroke-linecap="round" opacity=".55">'
+'<path d="M13 40q4.5 3.4 10 3.2M14.5 46q4 2.6 8.6 2.2M18 34.5q.6 5-.6 9.5"/></g>'
+'<ellipse cx="17" cy="43" rx="4.6" ry="7.5" fill="#fff" opacity=".30" transform="rotate(-12 17 43)"/>'
+'<path d="M8.6 53.5h27.6v6.4q0 2.6-2.6 2.6H11.2q-2.6 0-2.6-2.6Z" fill="url(#rg3Green)"/>'
+'<path d="M8.6 53.5h27.6v2.6H8.6Z" fill="url(#rg3Gold)"/>';
var u='<g transform="translate(1 4) scale(.85)">'+t+'</g>';return u+'<g transform="translate(64 0) scale(-1 1)">'+u+'</g>';})(),
clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5.2l3.4 2"/>',
alarm:'<circle cx="12" cy="13.5" r="7.5"/><path d="M12 10v3.7l2.6 1.6M5.5 3.5 3 6M18.5 3.5 21 6"/>',
calendar:'<rect x="3.5" y="5" width="17" height="16" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
news:'<path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H18v15.5H6A2 2 0 0 1 4 17.5Z"/><path d="M18 8h1.5A1.5 1.5 0 0 1 21 9.5v8a2 2 0 0 1-2 2"/><path d="M7.5 8h7M7.5 11.5h7M7.5 15h4.5"/>',
search:'<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
star:'<path d="m12 3.6 2.5 5.2 5.7.8-4.1 4 1 5.7-5.1-2.7-5.1 2.7 1-5.7-4.1-4 5.7-.8Z"/>',
bookmark:'<path d="M6.5 3.5h11V21L12 16.8 6.5 21Z"/>',
pin:'<path d="M9 4h6l-1 6.5 3 3H7l3-3Z"/><path d="M12 13.5V21"/>',
mapPin:'<path d="M12 21s-6.8-5.4-6.8-10.6a6.8 6.8 0 0 1 13.6 0C18.8 15.6 12 21 12 21Z"/><circle cx="12" cy="10.2" r="2.6"/>',
map:'<path d="m9 4-5.5 2v14L9 18l6 2 5.5-2V4L15 6Z"/><path d="M9 4v14M15 6v14"/>',
volume:'<path d="M4 9.5v5h3.5L12 19V5L7.5 9.5Z"/><path d="M15.5 9.5a3.6 3.6 0 0 1 0 5M18 7a7 7 0 0 1 0 10"/>',
volumeX:'<path d="M4 9.5v5h3.5L12 19V5L7.5 9.5Z"/><path d="m15.5 9.5 5 5M20.5 9.5l-5 5"/>',
play:'<path d="M7.5 4.8v14.4L19 12Z" fill="currentColor" stroke-linejoin="round"/>',
pause:'<path d="M8 5v14M16 5v14"/>',
stop:'<rect x="6.5" y="6.5" width="11" height="11" rx="1.5" fill="currentColor" stroke="none"/>',
ff:'<path d="M5 5.5v13l8-6.5Z" fill="currentColor" stroke-linejoin="round"/><path d="M13.5 5.5v13l8-6.5Z" fill="currentColor" stroke-linejoin="round"/>',
rw:'<path d="M19 5.5v13l-8-6.5Z" fill="currentColor" stroke-linejoin="round"/><path d="M10.5 5.5v13l-8-6.5Z" fill="currentColor" stroke-linejoin="round"/>',
share:'<path d="M12 15V4M8 7.5 12 3.5l4 4"/><path d="M5 13v6.5A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V13"/>',
copy:'<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5.5 15H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v.5"/>',
clipboard:'<rect x="5.5" y="4.5" width="13" height="17" rx="2"/><path d="M9.5 4.5a2.5 2.5 0 0 1 5 0"/><path d="m9.3 14.5 2 2 3.6-4"/>',
eye:'<path d="M2.8 12S6 5.5 12 5.5 21.2 12 21.2 12 18 18.5 12 18.5 2.8 12 2.8 12Z"/><circle cx="12" cy="12" r="3"/>',
eyeOff:'<path d="M4 4l16 16"/><path d="M9.9 6.1A9.6 9.6 0 0 1 12 5.5c6 0 9.2 6.5 9.2 6.5a17.4 17.4 0 0 1-3 3.6M6.1 7.9A16.8 16.8 0 0 0 2.8 12S6 18.5 12 18.5c1.2 0 2.3-.3 3.3-.7"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
x:'<path d="m6 6 12 12M18 6 6 18"/>',
check:'<path d="m4.5 12.5 5 5 10-11"/>',
alert:'<path d="M12 3.8 22 20H2Z"/><path d="M12 10v4.5"/><circle cx="12" cy="17.2" r="0.7" fill="currentColor"/>',
trash:'<path d="M4 6.5h16M9.5 6V4h5v2M6.5 6.5l1 14h9l1-14M10 10.5v6M14 10.5v6"/>',
pencil:'<path d="M16.8 4.2a2.3 2.3 0 0 1 3.2 3.2L8.5 19l-4.2 1.2L5.5 16Z"/><path d="m14.8 6.2 3 3"/>',
save:'<path d="M5 3.5h11L20.5 8v12.5h-15.5Z"/><path d="M8 3.5V9h8V3.5M8 20.5v-7h8v7"/>',
logout:'<path d="M14 4h4.5a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H14"/><path d="M3.5 12h11M11 8l4 4-4 4"/>',
lock:'<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/><circle cx="12" cy="15.5" r="1.4"/>',
sliders:'<path d="M5 7h9M18 7h1M5 12h3M12 12h7M5 17h11M20 17h-1"/><circle cx="16" cy="7" r="2.2"/><circle cx="10" cy="12" r="2.2"/><circle cx="18" cy="17" r="2.2"/>',
chevron:'<path d="m6 9.5 6 6 6-6"/>',
arrowR:'<path d="M4 12h15M14 6.5 19.5 12 14 17.5"/>',
arrowL:'<path d="M20 12H5M10 6.5 4.5 12 10 17.5"/>',
arrowUp:'<path d="M12 20V5M6.5 10 12 4.5 17.5 10"/>',
arrowDown:'<path d="M12 4v15M6.5 14 12 19.5 17.5 14"/>',
refresh:'<path d="M20 12a8 8 0 1 1-2.3-5.6M20 3.8v4h-4"/>',
download:'<path d="M12 4v11M7.5 11 12 15.5 16.5 11"/><path d="M4.5 19.5h15"/>',
headphones:'<path d="M4.5 15v-2.5a7.5 7.5 0 0 1 15 0V15"/><rect x="3.5" y="14" width="4" height="7" rx="1.8"/><rect x="16.5" y="14" width="4" height="7" rx="1.8"/>',
tv:'<rect x="3" y="6.5" width="18" height="13" rx="2"/><path d="m8.5 3 3.5 3.5L15.5 3"/>',
image:'<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><circle cx="9" cy="10" r="1.8"/><path d="m4.5 18 5-5 3.5 3.5L16.5 13l3.5 3.5"/>',
mail:'<rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="m3.5 7 8.5 6 8.5-6"/>',
phone:'<rect x="7" y="2.8" width="10" height="18.4" rx="2.2"/><path d="M10.8 18.8h2.4"/>',
vibrate:'<rect x="8" y="3" width="8" height="18" rx="2"/><path d="M4.5 8v8M19.5 8v8M2 10.5v3M22 10.5v3"/>',
sparkles:'<path d="M12 3.5 13.8 9 19.5 10.8 13.8 12.6 12 18.5 10.2 12.6 4.5 10.8 10.2 9Z"/><path d="M19 16.5l.8 2.2 2.2.8-2.2.8L19 22.5l-.8-2.2-2.2-.8 2.2-.8Z"/>',
heart:'<path d="M12 20.5S4 15.6 4 9.8A4.6 4.6 0 0 1 12 6.7a4.6 4.6 0 0 1 8 3.1c0 5.8-8 10.7-8 10.7Z"/>',
globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14.5 14.5 0 0 1 0 18M12 3a14.5 14.5 0 0 0 0 18"/>',
leaf:'<path d="M5 19C5 11 10.5 5 20 4c0 9.5-6 15-14 15"/><path d="M5 19c2-5.5 5.5-9.5 10.5-12"/>',
flame:'<path d="M12 21a6.5 6.5 0 0 0 6.5-6.5c0-4-3.2-6-4.7-9.3C12.6 2.8 13 2 13 2S7 6.8 6 11c-.3-1.2-1-2.2-2-3-.4 1.2-.5 2.4-.5 3.7A6.5 6.5 0 0 0 12 21Z"/>',
droplet:'<path d="M12 3.5s6 6.6 6 11a6 6 0 0 1-12 0c0-4.4 6-11 6-11Z"/>',
cloudRain:'<path d="M7 16a4.8 4.8 0 0 1-.6-9.5A6.5 6.5 0 0 1 19 8.6 4.3 4.3 0 0 1 18 16Z"/><path d="M8.5 19.5 8 21M12.5 19.5 12 21M16.5 19.5 16 21"/>',
utensils:'<path d="M7 3v7M4.8 3v4.2a2.2 2.2 0 0 0 4.4 0V3M7 12.5V21"/><path d="M17.5 3c-1.8 1.8-2.5 4.5-2.5 7 0 2 .8 3 2.5 3v8"/>',
car:'<path d="m5 16 1.6-6A2 2 0 0 1 8.5 8.5h7A2 2 0 0 1 17.4 10L19 16"/><path d="M4 16h16v4h-2.2M4 20h2.2M9.5 20h5"/><circle cx="7.5" cy="17.8" r="1.7"/><circle cx="16.5" cy="17.8" r="1.7"/>',
shirt:'<path d="m8.5 4-4.8 3.2 2 3.8 2.3-1.2V20h8V9.8l2.3 1.2 2-3.8L15.5 4a3.6 3.6 0 0 1-7 0Z"/>',
zap:'<path d="M13 2.8 4.8 13.5H11L9.8 21.2 18 10.5h-6.2Z"/>',
thermo:'<path d="M10 4a2 2 0 0 1 4 0v9.3a4.5 4.5 0 1 1-4 0Z"/><circle cx="12" cy="17.8" r="1.6" fill="currentColor"/>',
flower:'<circle cx="12" cy="12" r="2.4"/><path d="M12 9.6c-2.2-1.8-2.6-5 0-6.8 2.6 1.8 2.2 5 0 6.8ZM12 14.4c2.2 1.8 2.6 5 0 6.8-2.6-1.8-2.2-5 0-6.8ZM9.6 12c-1.8 2.2-5 2.6-6.8 0 1.8-2.6 5-2.2 6.8 0ZM14.4 12c1.8-2.2 5-2.6 6.8 0-1.8 2.6-5 2.2-6.8 0Z"/>',
wallet:'<path d="M4 7.5A2.5 2.5 0 0 1 6.5 5H19v3"/><path d="M4 7.5V18a2 2 0 0 0 2 2h14a1.5 1.5 0 0 0 1.5-1.5v-8A1.5 1.5 0 0 0 20 9H6.5A2.5 2.5 0 0 1 4 6.5"/><circle cx="16.8" cy="14.5" r="1.1" fill="currentColor"/>',
receipt:'<path d="M6 3h12v18l-2-1.4L14 21l-2-1.4L10 21l-2-1.4L6 21Z"/><path d="M9.5 8h5M9.5 12h5"/>',
bird:'<path d="M4 16c6 1 12-2.5 13.5-9.5L20 5l-1 3.2C19.8 14 15 20 8.5 20H4Z"/><circle cx="15.8" cy="9" r="0.8" fill="currentColor"/><path d="M8 20l-1.5 1.8M11.5 19.8 10.8 22"/>',
cup:'<path d="M6 3.5h12l-1.2 17H7.2Z"/><path d="M6.6 9.5h10.8"/>',
briefcase:'<rect x="3.5" y="8" width="17" height="12" rx="2"/><path d="M9 8V6a3 3 0 0 1 6 0v2M3.5 13.5h17"/>',
ruler:'<rect x="3" y="9" width="18" height="6.5" rx="1.2" transform="rotate(-18 12 12)"/><path d="m8 8.2 1 2M12 6.9l1 2M16 5.6l1 2"/>',
scissors:'<circle cx="6.5" cy="6.5" r="2.8"/><circle cx="6.5" cy="17.5" r="2.8"/><path d="M8.8 8.3 20 19M8.8 15.7 20 5"/>',
ring:'<circle cx="12" cy="15.5" r="5.5"/><path d="m9 7 3-3.5L15 7l-3 3.2Z"/>',
smile:'<circle cx="12" cy="12" r="9"/><path d="M8.5 14.5a4.6 4.6 0 0 0 7 0"/><circle cx="9" cy="9.8" r="0.8" fill="currentColor"/><circle cx="15" cy="9.8" r="0.8" fill="currentColor"/>',
frown:'<circle cx="12" cy="12" r="9"/><path d="M8.5 16.5a4.6 4.6 0 0 1 7 0"/><circle cx="9" cy="9.8" r="0.8" fill="currentColor"/><circle cx="15" cy="9.8" r="0.8" fill="currentColor"/>',
landmark:'<path d="m3.5 9.5 8.5-5.5 8.5 5.5"/><path d="M5.5 9.5v8M10 9.5v8M14 9.5v8M18.5 9.5v8M3.5 20.5h17"/>',
type:'<path d="M5 6V4.5h14V6M12 4.5v15M9.5 19.5h5"/>',
road:'<path d="M6 21 10 3M18 21 14 3M12 18.5v-2.5M12 13v-2.5M12 7.5V5"/>',
bag:'<path d="M5.5 8h13l-1 12.5h-11Z"/><path d="M9 10.5V6.5a3 3 0 0 1 6 0v4"/>',
wind:'<path d="M3.5 8.5h9a2.8 2.8 0 1 0-2.8-2.8M2.5 12.5h13.5a2.8 2.8 0 1 1-2.8 2.8M4 16.5h6"/>',
whatsapp:'<path d="M12 3.5a8.5 8.5 0 0 0-7.3 12.8L3.5 20.5l4.3-1.1A8.5 8.5 0 1 0 12 3.5Z"/><path d="M9.2 8.4c.1-.5.4-.7.8-.7h.6c.2 0 .5.1.6.5l.3 1.2c0 .3 0 .5-.2.7l-.5.6a6.9 6.9 0 0 0 2.9 2.9l.6-.5c.2-.2.4-.2.7-.2l1.2.3c.4.1.6.4.6.6v.6c0 .4-.3.7-.8.8-2.9.8-7.4-3.6-6.8-6.8Z"/>',
message:'<path d="M20 4.5H4v11h4.5V20L13 15.5h7Z"/><path d="M8 9h8M8 12h5"/>',
megaphone:'<path d="m3.5 11 14-5.5v13L3.5 13Z"/><path d="M7 13.2V18a2 2 0 0 0 4 0v-3.6"/>',
mirror:'<rect x="6" y="3" width="12" height="15" rx="6"/><path d="M12 18v3M9 21h6M9.5 9.5 13 6"/>',
shower:'<path d="M5 21V6a4 4 0 0 1 4-4h2"/><path d="M7 6h9l1.5 3h-12Z"/><path d="M8 13.5v.1M12 13.5v.1M16 13.5v.1M8 17.5v.1M12 17.5v.1M16 17.5v.1"/>',
walking:'<circle cx="13" cy="4" r="1.9"/><path d="m12.5 7-2.3 4.5 2.8 3 1 5.5M10.2 11.5 7 14l-1.8 5M12.8 8.5 16 10l2.5.8M13 14.5 9.8 17l-3.3 1.2"/>',
standing:'<circle cx="12" cy="4.6" r="2.1"/><path d="M12 8v6M8.5 10.5 12 9.3l3.5 1.2M12 14l-2.6 6.5M12 14l2.6 6.5"/>',
kneeling:'<circle cx="5.9" cy="15.8" r="2" fill="currentColor" stroke="none"/><path d="M7.8 14.6C10.4 11.4 12.9 9.4 15.6 8.2c1.6-.6 3.2.6 3.3 2.3l.1 3.2-1.9 5.9h3.7"/><path d="M9.8 12.7l.7 5-3.8 1.9"/><path d="M2.8 21.2h18.4"/>',
menu:'<path d="M4.5 7h15M4.5 12h15M4.5 17h15"/>',
info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><circle cx="12" cy="7.8" r="0.8" fill="currentColor"/>',
plus:'<path d="M12 5v14M5 12h14"/>',
beads:'<circle cx="12" cy="4.6" r="2.1"/><circle cx="17.2" cy="7.4" r="2.1"/><circle cx="19" cy="12.6" r="2.1"/><circle cx="16.4" cy="17.4" r="2.1"/><circle cx="12" cy="19.4" r="2.1"/><circle cx="7.6" cy="17.4" r="2.1"/><circle cx="5" cy="12.6" r="2.1"/><circle cx="6.8" cy="7.4" r="2.1"/><path d="M12 19.4v2.2"/>',
filter:'<path d="M4 5h16l-6.2 7.2V19l-3.6-2v-4.8Z"/>'
};

/* IKON MENU 3D BERWARNA (Fariz 2026-12-30, seperti gambar contoh):
   Ka'bah+jam, tangan berdoa, bulan sabit emas+hati, tasbih di atas kitab,
   buku+hati. Filled gradient + highlight + bayangan, transparan, HD
   (vektor). Warna asli dipertahankan di tema dark seperti gambar. */
var P3D={
kaaba:'<polygon points="32,8 54,18 32,28 10,18" fill="url(#rg3Dark)"/><polygon points="10,18 32,28 32,54 10,44" fill="#1c1c22"/><polygon points="54,18 32,28 32,54 54,44" fill="#33333d"/><polygon points="10,23 32,33 32,39 10,29" fill="url(#rg3Gold)"/><polygon points="54,23 32,33 32,39 54,29" fill="#c9971c"/><polygon points="40,36 47,33 47,47 40,50" fill="url(#rg3Gold)"/><polygon points="14,20 30,27 30,29 14,22" fill="#ffffff" opacity=".22"/><circle cx="50" cy="13" r="10" fill="url(#rg3Cream)" stroke="url(#rg3Gold)" stroke-width="3"/><path d="M50 7v6l4.5 3" fill="none" stroke="#8a6508" stroke-width="2.4" stroke-linecap="round"/>',
hands:'<g fill="url(#rg3Skin)"><rect x="13" y="14" width="5.4" height="20" rx="2.7"/><rect x="19.4" y="9" width="5.4" height="25" rx="2.7"/><rect x="25.8" y="12" width="5.4" height="22" rx="2.7"/><path d="M12 32c0-3 2-5 5-5h13c2.5 0 4 2 3.4 4.4L30 48c-.8 4-3.6 6-8 6h-3c-4 0-7-3-7-7Z"/><path d="M12 38c-3.4-1-5.6-4-5-7.4.4-2.4 3.4-3.2 5.4-1.4l3.6 3.4Z"/></g><g fill="url(#rg3Skin)" opacity=".96"><rect x="45.6" y="14" width="5.4" height="20" rx="2.7"/><rect x="39.2" y="9" width="5.4" height="25" rx="2.7"/><rect x="32.8" y="12" width="5.4" height="22" rx="2.7"/><path d="M52 32c0-3-2-5-5-5H34c-2.5 0-4 2-3.4 4.4L34 48c.8 4 3.6 6 8 6h3c4 0 7-3 7-7Z"/><path d="M52 38c3.4-1 5.6-4 5-7.4-.4-2.4-3.4-3.2-5.4-1.4l-3.6 3.4Z"/></g><ellipse cx="24" cy="40" rx="6" ry="9" fill="#ffffff" opacity=".28"/><ellipse cx="41" cy="40" rx="6" ry="9" fill="#ffffff" opacity=".22"/>',
kneeling:'<polygon points="3,49 61,49 56.5,59.5 7.5,59.5" fill="url(#rg3Green)"/>'
+'<polygon points="7,51.2 57,51.2 54,57.6 10,57.6" fill="none" stroke="url(#rg3Gold)" stroke-width="1.6"/>'
+'<path d="M14 56.8q4-4.6 8 0M26 56.8q4-4.6 8 0M38 56.8q4-4.6 8 0" fill="none" stroke="#e8c96a" stroke-width="1.3" opacity=".8"/>'
+'<path d="M40 49.5h13.5q4 0 3.6-3.4-.3-2.8-3.4-3l-9.7-.6Z" fill="url(#rg3Cream)" stroke="#c9b98a" stroke-width=".8"/>'
+'<ellipse cx="56.5" cy="47.5" rx="3.4" ry="2.4" fill="url(#rg3Skin)" transform="rotate(-24 56.5 47.5)"/>'
+'<path d="M47.5 30.5q4.6 3.4 4.2 10.4-.3 6.4-5 8.6H38q-3.4 0-3.2-3.6.2-4.4 4.4-7.4l5-4.6q1.6-1.8 3.3-3.4Z" fill="url(#rg3Green)"/>'
+'<path d="M48 29.5Q38 19.5 27.5 21.5q-7.6 1.4-8.8 8.6-.9 5.4 3.6 8.2 5.4 3.4 13.4 4.4l9 .8q5.4.4 6.2-5 .7-4.6-2.9-9Z" fill="url(#rg3Cream)" stroke="#c9b98a" stroke-width=".8"/>'
+'<path d="M27.5 23.5Q36 21 44 27.5M24 33q6 4.6 13 5.4" fill="none" stroke="#d8c690" stroke-width="1.4" opacity=".8"/>'
+'<path d="M25 30.5q-4.4 6.4-3.6 13.4.4 3.8 4 4.6l6.4 1.2q3 .6 3.8-2 .7-2.4-1.8-3.8l-5-2.8q-.4-4.6 1.6-8.4Z" fill="url(#rg3Cream)" stroke="#c9b98a" stroke-width=".8"/>'
+'<ellipse cx="33.5" cy="48.6" rx="5" ry="2.5" fill="url(#rg3Skin)"/>'
+'<path d="M30.5 47.4q3-1 6 0M31 49.6q2.6.8 5.2 0" fill="none" stroke="#b96f43" stroke-width=".8" opacity=".6"/>'
+'<circle cx="15.5" cy="40.5" r="7.6" fill="url(#rg3Skin)"/>'
+'<path d="M8.6 37.5q1-7.4 8.2-8.4 6.4-.9 9 4.6-4.4-1.6-8.8-1.2-4.8.4-8.4 5Z" fill="url(#rg3Dark)"/>'
+'<path d="M10.5 33.5q5.4-3 11.4-1.4" fill="none" stroke="url(#rg3Gold)" stroke-width="1.5"/>'
+'<ellipse cx="12.5" cy="44.5" rx="2.6" ry="1.7" fill="#e8a37c" opacity=".8"/>'
+'<path d="M9 47.8q3.4 2.4 7.6 2" fill="none" stroke="#a85f36" stroke-width="1" opacity=".55"/>'
+'<ellipse cx="34" cy="27" rx="8" ry="3.6" fill="#fff" opacity=".45" transform="rotate(18 34 27)"/>',
sparkles:'<mask id="rg3MaskBulan"><rect width="64" height="64" fill="#fff"/><circle cx="43" cy="24" r="21" fill="#000"/></mask><circle cx="30" cy="32" r="25" fill="url(#rg3Gold)" mask="url(#rg3MaskBulan)"/><path d="M36 46c-6.5-4.6-10-8.2-10-12.2 0-3.2 2.4-5.3 5.2-5.3 2 0 3.8 1.1 4.8 2.8 1-1.7 2.8-2.8 4.8-2.8 2.8 0 5.2 2.1 5.2 5.3 0 4-3.5 7.6-10 12.2Z" fill="url(#rg3Red)"/><ellipse cx="31" cy="31" rx="3" ry="2" fill="#fff" opacity=".55" transform="rotate(-25 31 31)"/>',
beads:'<polygon points="14,34 32,28 50,34 50,52 32,46 14,52" fill="url(#rg3Green)"/><polygon points="17,36 32,31 47,36 47,49 32,44 17,49" fill="url(#rg3Cream)"/><path d="M32 31v13" stroke="#d8c690" stroke-width="2"/><g fill="url(#rg3Gold)" stroke="#8a6508" stroke-width=".7"><circle cx="32" cy="12" r="3.4"/><circle cx="40" cy="15" r="3.4"/><circle cx="45" cy="21" r="3.4"/><circle cx="45" cy="29" r="3.4"/><circle cx="40" cy="34" r="3.4"/><circle cx="32" cy="36" r="3.4"/><circle cx="24" cy="34" r="3.4"/><circle cx="19" cy="29" r="3.4"/><circle cx="19" cy="21" r="3.4"/><circle cx="24" cy="15" r="3.4"/></g><path d="M32 39v6M28.5 52l3.5-7 3.5 7" fill="none" stroke="url(#rg3Gold)" stroke-width="2.6" stroke-linecap="round"/>',
mosque:'<path d="M32 6c1.8 6.5 11 8.5 11 17H21c0-8.5 9.2-10.5 11-17Z" fill="url(#rg3Green)"/><circle cx="32" cy="5" r="2.6" fill="url(#rg3Gold)"/><rect x="17" y="23" width="30" height="29" rx="2" fill="url(#rg3Cream)"/><rect x="17" y="23" width="30" height="5" fill="url(#rg3Gold)"/><rect x="7" y="20" width="6" height="32" rx="2" fill="url(#rg3Cream)"/><rect x="51" y="20" width="6" height="32" rx="2" fill="url(#rg3Cream)"/><path d="M10 12c.8 3 4 4 4 8H6c0-4 3.2-5 4-8Z" fill="url(#rg3Green)"/><path d="M54 12c.8 3 4 4 4 8h-8c0-4 3.2-5 4-8Z" fill="url(#rg3Green)"/><path d="M26 52V40a6 6 0 0 1 12 0v12Z" fill="url(#rg3Green)"/><rect x="20" y="33" width="5" height="8" rx="2.5" fill="#7fc8a9"/><rect x="39" y="33" width="5" height="8" rx="2.5" fill="#7fc8a9"/><ellipse cx="27" cy="16" rx="4" ry="6" fill="#fff" opacity=".35" transform="rotate(-20 27 16)"/>',
compass:'<circle cx="32" cy="32" r="26" fill="url(#rg3Gold)"/><circle cx="32" cy="32" r="21" fill="url(#rg3Cream)"/><polygon points="32,15 37,32 32,29 27,32" fill="url(#rg3Red)"/><polygon points="32,49 27,32 32,35 37,32" fill="url(#rg3Green)"/><circle cx="32" cy="32" r="4" fill="url(#rg3Gold)" stroke="#8a6508"/><path d="M32 12v4M32 48v4M12 32h4M48 32h4" stroke="#8a6508" stroke-width="2.4" stroke-linecap="round"/><ellipse cx="23" cy="20" rx="8" ry="4.5" fill="#fff" opacity=".5" transform="rotate(-30 23 20)"/>',
book:'<path d="M18 8h28a4 4 0 0 1 4 4v42H20a6 6 0 0 1-6-6V12a4 4 0 0 1 4-4Z" fill="url(#rg3Green)"/><path d="M14 48a6 6 0 0 1 6-6h30v12H20a6 6 0 0 1-6-6Z" fill="url(#rg3Cream)"/><rect x="21" y="15" width="22" height="24" rx="3" fill="none" stroke="url(#rg3Gold)" stroke-width="2.6"/><path d="M32 20l3.2 6.5L42 29l-6.8 2.5L32 38l-3.2-6.5L22 29l6.8-2.5Z" fill="url(#rg3Gold)"/><polygon points="42,8 48,8 48,24 45,20.5 42,24" fill="url(#rg3Red)"/><rect x="17" y="10" width="4" height="42" fill="#fff" opacity=".22"/>',
books:'<rect x="15" y="8" width="30" height="44" rx="4" fill="url(#rg3Cream)"/><rect x="15" y="8" width="7" height="44" rx="3" fill="url(#rg3Green)"/><rect x="27" y="17" width="13" height="3.4" rx="1.7" fill="#c9b98a"/><rect x="27" y="24" width="13" height="3.4" rx="1.7" fill="#ddd0a8"/><rect x="27" y="31" width="9" height="3.4" rx="1.7" fill="#ddd0a8"/><path d="M46 54c-7-5-10.8-8.8-10.8-13.2 0-3.4 2.6-5.7 5.6-5.7 2.1 0 4.1 1.2 5.2 3 1.1-1.8 3.1-3 5.2-3 3 0 5.6 2.3 5.6 5.7C56.8 45.2 53 49 46 54Z" fill="url(#rg3Red)"/><ellipse cx="41" cy="40" rx="3.2" ry="2.1" fill="#fff" opacity=".55" transform="rotate(-25 41 40)"/>',
news:'<rect x="13" y="10" width="34" height="42" rx="4" fill="url(#rg3Cream)"/><rect x="13" y="10" width="34" height="9" rx="4" fill="url(#rg3Green)"/><rect x="19" y="26" width="22" height="3.6" rx="1.8" fill="#b7a06a"/><rect x="19" y="33" width="22" height="3.6" rx="1.8" fill="#ddd0a8"/><rect x="19" y="40" width="15" height="3.6" rx="1.8" fill="#ddd0a8"/><path d="M48 54c-6.4-4.6-9.8-8-9.8-12 0-3.1 2.4-5.2 5.1-5.2 1.9 0 3.7 1.1 4.7 2.8 1-1.7 2.8-2.8 4.7-2.8 2.7 0 5.1 2.1 5.1 5.2 0 4-3.4 7.4-9.8 12Z" fill="url(#rg3Red)"/>',
clock:'<circle cx="32" cy="33" r="24" fill="url(#rg3Cream)" stroke="url(#rg3Gold)" stroke-width="5"/><path d="M32 20v13l9 6" fill="none" stroke="#14532d" stroke-width="4" stroke-linecap="round"/><circle cx="32" cy="33" r="3.4" fill="url(#rg3Gold)"/><ellipse cx="23" cy="21" rx="8" ry="4.5" fill="#fff" opacity=".55" transform="rotate(-30 23 21)"/>',
alarm:'<path d="M15 12 8 5M49 12l7-7" stroke="url(#rg3Gold)" stroke-width="5" stroke-linecap="round"/><circle cx="32" cy="35" r="22" fill="url(#rg3Cream)" stroke="url(#rg3Gold)" stroke-width="5"/><path d="M32 23v12l8 5" fill="none" stroke="#14532d" stroke-width="4" stroke-linecap="round"/><circle cx="32" cy="35" r="3.2" fill="url(#rg3Gold)"/><path d="M20 54l-3 5M44 54l3 5" stroke="#8a6508" stroke-width="4" stroke-linecap="round"/>',
calendar:'<rect x="11" y="13" width="42" height="41" rx="6" fill="url(#rg3Cream)"/><path d="M11 19a6 6 0 0 1 6-6h30a6 6 0 0 1 6 6v8H11Z" fill="url(#rg3Red)"/><rect x="19" y="7" width="5" height="12" rx="2.5" fill="url(#rg3Gold)"/><rect x="40" y="7" width="5" height="12" rx="2.5" fill="url(#rg3Gold)"/><path d="m22 41 7 7 14-15" fill="none" stroke="url(#rg3Green)" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>',
checkCircle:'<circle cx="32" cy="32" r="25" fill="url(#rg3Green)"/><circle cx="32" cy="32" r="25" fill="none" stroke="url(#rg3Gold)" stroke-width="3"/><path d="m20 33 8.5 8.5L45 24" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="23" cy="19" rx="9" ry="5" fill="#fff" opacity=".4" transform="rotate(-28 23 19)"/>',
gear:'<g fill="url(#rg3Gold)"><rect x="27" y="5" width="10" height="54" rx="4"/><rect x="27" y="5" width="10" height="54" rx="4" transform="rotate(45 32 32)"/><rect x="27" y="5" width="10" height="54" rx="4" transform="rotate(90 32 32)"/><rect x="27" y="5" width="10" height="54" rx="4" transform="rotate(135 32 32)"/><circle cx="32" cy="32" r="19"/></g><circle cx="32" cy="32" r="9" fill="url(#rg3Cream)" stroke="#8a6508" stroke-width="2.5"/><ellipse cx="24" cy="20" rx="7" ry="4" fill="#fff" opacity=".45" transform="rotate(-30 24 20)"/>',
home:'<polygon points="32,7 57,30 49,30 49,54 15,54 15,30 7,30" fill="url(#rg3Cream)"/><polygon points="32,5 59,31 51,31 32,14 13,31 5,31" fill="url(#rg3Green)"/><path d="M26 54V40a6 6 0 0 1 12 0v14Z" fill="url(#rg3Brown)"/><rect x="19" y="34" width="7" height="8" rx="2" fill="#8fd0ae"/><rect x="38" y="34" width="7" height="8" rx="2" fill="#8fd0ae"/>',
moon:'<mask id="rg3MaskBulan2"><rect width="64" height="64" fill="#fff"/><circle cx="43" cy="23" r="20" fill="#000"/></mask><circle cx="29" cy="33" r="25" fill="url(#rg3Gold)" mask="url(#rg3MaskBulan2)"/><path d="M47 34l2 5 5 2-5 2-2 5-2-5-5-2 5-2Z" fill="url(#rg3Gold)"/>',
sun:'<g stroke="url(#rg3Gold)" stroke-width="5" stroke-linecap="round"><path d="M32 5v8M32 51v8M5 32h8M51 32h8M13 13l6 6M45 45l6 6M51 13l-6 6M19 45l-6 6"/></g><circle cx="32" cy="32" r="15" fill="url(#rg3Gold)"/><ellipse cx="26" cy="25" rx="6" ry="4" fill="#fff" opacity=".55" transform="rotate(-28 26 25)"/>',
bell:'<path d="M32 8a4 4 0 0 1 4 4c7 2 11 8 11 17 0 9 3 13 6 16H11c3-3 6-7 6-16 0-9 4-15 11-17a4 4 0 0 1 4-4Z" fill="url(#rg3Gold)"/><circle cx="32" cy="52" r="5.5" fill="url(#rg3Red)"/><ellipse cx="24" cy="25" rx="4.5" ry="9" fill="#fff" opacity=".45" transform="rotate(-14 24 25)"/>',
user:'<circle cx="32" cy="22" r="13" fill="url(#rg3Skin)"/><path d="M19 20a13 13 0 0 1 26 0c-4-6-9-8-13-8s-9 2-13 8Z" fill="url(#rg3Dark)"/><path d="M9 56c2.5-11 11-16 23-16s20.5 5 23 16Z" fill="url(#rg3Green)"/><polygon points="27,41 32,50 37,41 32,44" fill="url(#rg3Cream)"/><ellipse cx="26" cy="19" rx="4" ry="6" fill="#fff" opacity=".35"/>',
heart:'<path d="M32 55C16 43 9 34.5 9 24.5 9 16.5 15 11 22 11c4.4 0 8.2 2.3 10 5.8C33.8 13.3 37.6 11 42 11c7 0 13 5.5 13 13.5 0 10-7 18.5-23 30.5Z" fill="url(#rg3Red)"/><ellipse cx="21" cy="21" rx="6" ry="4" fill="#fff" opacity=".55" transform="rotate(-28 21 21)"/>',
star:'<path d="m32 6 7.6 16.2 17.7 2.3-13 12.2 3.4 17.5L32 45.7l-15.7 8.5 3.4-17.5-13-12.2 17.7-2.3Z" fill="url(#rg3Gold)" stroke="#b8860b" stroke-width="2" stroke-linejoin="round"/><ellipse cx="25" cy="22" rx="6" ry="4" fill="#fff" opacity=".5" transform="rotate(-28 25 22)"/>',
mapPin:'<path d="M32 58S13 41 13 26a19 19 0 0 1 38 0c0 15-19 32-19 32Z" fill="url(#rg3Red)"/><circle cx="32" cy="26" r="8.5" fill="url(#rg3Cream)"/><ellipse cx="24" cy="18" rx="5" ry="8" fill="#fff" opacity=".45" transform="rotate(-20 24 18)"/>'
};
var IMG3D={home:"ikon3d/home.svg?v=20261230cepat1",book:"ikon3d/book.svg?v=20261230cepat1",kneeling:"ikon3d/kneeling.svg?v=20261230cepat1",mosque:"ikon3d/mosque.svg?v=20261230cepat1",kaaba:"ikon3d/kaaba.svg?v=20261230cepat1",compass:"ikon3d/compass.svg?v=20261230cepat1",beads:"ikon3d/beads.svg?v=20261230cepat1",sparkles:"ikon3d/sparkles.svg?v=20261230cepat1",clock:"ikon3d/clock.svg?v=20261230cepat1",checkCircle:"ikon3d/checkCircle.svg?v=20261230cepat1",gear:"ikon3d/gear.svg?v=20261230cepat1",news:"ikon3d/news.svg?v=20261230cepat1",moon:"ikon3d/moon.svg?v=20261230cepat1"};
function svg(nama,kelas){
  if(IMG3D[nama])return '<img class="rg-ikon rg-3d rg-img3d'+(kelas?" "+kelas:"")+'" src="'+IMG3D[nama]+'" alt="" aria-hidden="true" loading="lazy">';
  if(nama==="hands")return '<img class="rg-ikon rg-3d rg-doa-img'+(kelas?" "+kelas:"")+'" src="ikon3d/doa.svg?v=20261230cepat1" alt="" aria-hidden="true" loading="lazy">';
  if(P3D[nama])return '<svg class="rg-ikon rg-3d'+(kelas?" "+kelas:"")+'" viewBox="0 0 64 64" aria-hidden="true" focusable="false"><ellipse cx="32" cy="58" rx="19" ry="3.6" fill="rgba(0,0,0,.20)"/>'+P3D[nama]+"</svg>";
  var isi=P[nama]||P.sparkles;
  return '<svg class="rg-ikon'+(kelas?" "+kelas:"")+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">'+isi+"</svg>";
}
window.IkonReligizz=svg;
window.IkonReligizzAda=function(n){return !!P[n];};

/* Peta emoji -> ikon elegan */
var MAP={
"🕌":"mosque","🔔":"bell","🔕":"bellOff","🌙":"moon","☀️":"sun","☀":"sun","🌅":"sunrise","🌇":"sunset","🌑":"moon",
"✅":"checkCircle","✔️":"check","✓":"check","❌":"xCircle","✕":"x","✖️":"x","📖":"book","📚":"books","🤲":"hands","🙏":"hands",
"🕋":"kaaba","🏠":"home","🏡":"home","🗺️":"map","🗺":"map","👤":"user","👥":"users","👨":"user","👩":"user","👧":"user","👶":"smile",
"📋":"clipboard","⚙️":"gear","⚙":"gear","☰":"menu","🗓️":"calendar","🗓":"calendar","📅":"calendar","📰":"news","🧭":"compass",
"⚠️":"alert","⚠":"alert","⭐":"star","☆":"star","🕐":"clock","⏳":"clock","⏰":"alarm","🔖":"bookmark","🔊":"volume","🔇":"volumeX",
"📍":"mapPin","📌":"pin","👁️":"eye","👁":"eye","🙈":"eyeOff","▶️":"play","▶":"play","⏸️":"pause","⏸":"pause","⏹️":"stop","⏹":"stop",
"⏩":"ff","⏪":"rw","📤":"share","🔐":"lock","🔒":"lock","🔍":"search","🔎":"search","✏️":"pencil","✏":"pencil","💾":"save",
"🗑️":"trash","🗑":"trash","⬆️":"arrowUp","⬆":"arrowUp","⬇️":"arrowDown","⬇":"arrowDown","🚪":"logout","🧳":"briefcase",
"📏":"ruler","🍽️":"utensils","🍽":"utensils","💧":"droplet","🌧️":"cloudRain","🌧":"cloudRain","🕊️":"bird","🕊":"bird",
"🎧":"headphones","🧎":"kneeling","🧍":"standing","🚶":"walking","📳":"vibrate","📱":"phone","🥛":"cup","🚿":"shower","🚗":"car",
"📣":"megaphone","🪞":"mirror","👕":"shirt","⚡":"zap","🤒":"thermo","💐":"flower","💰":"wallet","🧾":"receipt","💛":"heart",
"❤️":"heart","❤":"heart","✨":"sparkles","🎉":"sparkles","🌍":"globe","🌿":"leaf","🔥":"flame","🛣️":"road","🛍️":"bag","🛍":"bag",
"🤧":"wind","🥱":"moon","💭":"message","💬":"whatsapp","💍":"ring","🐄":"leaf","⚰️":"moon","✂️":"scissors","✂":"scissors","🔤":"type",
"🔄":"refresh","📺":"tv","🏛️":"landmark","🏛":"landmark","🖼️":"image","🖼":"image","📧":"mail","😔":"frown","→":"arrowR",
"←":"arrowL","⌄":"chevron","⎋":"logout","↕️":"refresh","＋":"plus","➕":"plus","ℹ️":"info","📥":"download","📿":"beads","🌟":"sparkles"
};
var KUNCI=Object.keys(MAP).sort(function(a,b){return b.length-a.length;});
function escRe(s){return s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");}
var RE=new RegExp("("+KUNCI.map(escRe).join("|")+")|([\\u{1F000}-\\u{1FAFF}\\u{2600}-\\u{27BF}\\u{2B00}-\\u{2BFF}\\u{2300}-\\u{23FF}\\u{25A0}-\\u{25FF}]\\uFE0F?)","gu");
var RE_CEK=new RegExp(RE.source,"u");

function kelasUntuk(emoji,nama){
  if(emoji==="⭐")return "rg-isi-emas";
  if(emoji==="✅")return "rg-emerald";
  if(emoji==="❌"||emoji==="⚠️"||emoji==="⚠")return "rg-merah";
  return "";
}
function prosesTeks(node){
  var teks=node.nodeValue;
  if(!teks||!RE_CEK.test(teks))return;
  var induk=node.parentNode;if(!induk)return;
  var tag=induk.nodeName;
  if(tag==="SCRIPT"||tag==="STYLE"||tag==="TEXTAREA")return;
  if(tag==="OPTION"||tag==="TITLE"){node.nodeValue=teks.replace(RE,"").replace(/^\s+/,"");return;}
  if(induk.closest&&induk.closest("[data-ikon-emoji]"))return;
  var frag=document.createDocumentFragment(),terakhir=0,m;
  RE.lastIndex=0;
  while((m=RE.exec(teks))){
    if(m.index>terakhir)frag.appendChild(document.createTextNode(teks.slice(terakhir,m.index)));
    var nama=MAP[m[0]]||MAP[m[0].replace(/️$/,"")]||"sparkles";
    var span=document.createElement("span");
    span.className="rg-ikon-bungkus";span.setAttribute("aria-hidden","true");
    span.innerHTML=svg(nama,kelasUntuk(m[0],nama));
    frag.appendChild(span);
    terakhir=m.index+m[0].length;
  }
  if(terakhir<teks.length)frag.appendChild(document.createTextNode(teks.slice(terakhir)));
  induk.replaceChild(frag,node);
}
function prosesAkar(akar){
  if(!akar)return;
  if(akar.nodeType===3){prosesTeks(akar);return;}
  if(akar.nodeType!==1)return;
  if(akar.closest&&akar.closest("[data-ikon-emoji]"))return;
  /* atribut placeholder/title: emoji dibuang, teksnya tetap */
  ["placeholder","title"].forEach(function(a){
    if(akar.getAttribute&&akar.getAttribute(a)&&RE_CEK.test(akar.getAttribute(a)))
      akar.setAttribute(a,akar.getAttribute(a).replace(RE,"").replace(/^\s+/,""));
  });
  var jalan=document.createTreeWalker(akar,NodeFilter.SHOW_TEXT,null);
  var daftar=[],n;
  while((n=jalan.nextNode()))daftar.push(n);
  daftar.forEach(prosesTeks);
}
function pasangGradasi(){
  if(document.getElementById("rgGrad4dSvg")||!document.body)return;
  var d=document.createElement("div");d.id="rgGrad4dSvg";d.setAttribute("aria-hidden","true");
  d.style.cssText="position:absolute;width:0;height:0;overflow:hidden";
  d.innerHTML='<svg width="0" height="0"><defs><linearGradient id="rgGrad4d" x1="0" y1="0" x2="1" y2="1">'
    +'<stop offset="0" stop-color="#2ea35f"/><stop offset=".48" stop-color="#14532d"/>'
    +'<stop offset=".78" stop-color="#b8860b"/><stop offset="1" stop-color="#e8c96a"/>'
    +'</linearGradient><linearGradient id="rgGradPutihSoft" x1="0" y1="0" x2="1" y2="1">'
    +'<stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#f2f5f3"/>'
    +'<stop offset="1" stop-color="#c9d4ce"/></linearGradient>'
    +'<linearGradient id="rg3Gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe9a8"/><stop offset=".45" stop-color="#e8c96a"/><stop offset=".75" stop-color="#c9971c"/><stop offset="1" stop-color="#8a6508"/></linearGradient>'
    +'<linearGradient id="rg3Green" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4cc47e"/><stop offset=".5" stop-color="#1e7a46"/><stop offset="1" stop-color="#0b3d24"/></linearGradient>'
    +'<linearGradient id="rg3Dark" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#55555f"/><stop offset="1" stop-color="#17171d"/></linearGradient>'
    +'<linearGradient id="rg3Cream" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#fff6da"/><stop offset="1" stop-color="#ecd9a0"/></linearGradient>'
    +'<linearGradient id="rg3Skin" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffd9b8"/><stop offset=".55" stop-color="#f2b183"/><stop offset="1" stop-color="#d98a5a"/></linearGradient>'
    +'<linearGradient id="rg3Red" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff8a7a"/><stop offset=".55" stop-color="#e23b2e"/><stop offset="1" stop-color="#a81f16"/></linearGradient>'
    +'<linearGradient id="rg3Brown" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#b07a45"/><stop offset="1" stop-color="#6e4420"/></linearGradient>'
    +'</defs></svg>';
  document.body.appendChild(d);
}
function pasangCss(){
  if(document.getElementById("ikonReligizzCss"))return;
  var st=document.createElement("style");st.id="ikonReligizzCss";
  st.textContent=
  ".rg-ikon{width:1.14em;height:1.14em;display:inline-block;vertical-align:-.24em;flex:none}"+
  ".rg-ikon-bungkus{display:inline-flex;align-items:center;justify-content:center;vertical-align:middle;line-height:0}"+
  ".rg-isi-emas{fill:#d4a017;stroke:#b8860b}.rg-emerald{stroke:#1e7a46}.rg-merah{stroke:#c0392b}"+
  "html[data-tema=\"gelap\"] .rg-emerald{stroke:#4ade80}"+
  "h1 .rg-ikon,h2 .rg-ikon,h3 .rg-ikon{color:#b8860b;width:1.05em;height:1.05em}"+
  "html[data-tema=\"gelap\"] h1 .rg-ikon,html[data-tema=\"gelap\"] h2 .rg-ikon,html[data-tema=\"gelap\"] h3 .rg-ikon{color:#e8c96a}"+
  "header .hdr-aksi button{color:#0b6b3a}header .hdr-aksi button .rg-ikon{width:21px;height:21px;vertical-align:middle}"+
  "header .hdr-aksi button.aktif{color:#fff}"+
  "html[data-tema=\"gelap\"] header .hdr-aksi button{color:#e8c96a}"+
  "header nav a .rg-ikon{width:16px;height:16px;color:#b8860b;vertical-align:-.2em}"+
  "html[data-tema=\"gelap\"] header nav a .rg-ikon{color:#e8c96a}"+
  "#menuBawah a .mb-ikon{display:inline-flex;align-items:center;justify-content:center;padding:3px 8px}"+
  "#menuBawah a .rg-ikon{width:22px;height:22px;vertical-align:middle}"+
  "#menuBawah a .rg-emerald{stroke:currentColor}"+
  "#menuBawah a.aktif .rg-ikon{color:#fff}"+
  "button .rg-ikon,a .rg-ikon{pointer-events:none}"+
  "@media(max-width:760px){header .hdr-aksi button .rg-ikon{width:19px;height:19px}}"+
  /* Ikon menu 4D HD modern (Fariz 2026-12-29): gradasi emerald-emas, */
  /* bayangan berlapis, kilau kaca, terangkat saat disentuh. */
  ".rg-ikon{filter:drop-shadow(0 1px 1px rgba(20,83,45,.35)) drop-shadow(0 3px 5px rgba(138,101,8,.28))}"+
  "header .hdr-aksi button,header nav a,#panelMenuDesktop a,#menuBawah a,#menuApung a,#btnApung{transform-style:preserve-3d}"+
  "header .hdr-aksi button{background:linear-gradient(145deg,#ffffff 0%,#fff6da 45%,#f3df9e 100%)!important;box-shadow:inset 0 1px 0 #fff,inset 0 -3px 6px rgba(138,101,8,.28),0 6px 14px rgba(138,101,8,.32)!important;transition:transform .18s ease,box-shadow .18s ease}"+
  "header .hdr-aksi button:active{transform:translateY(2px) scale(.96);box-shadow:inset 0 2px 6px rgba(138,101,8,.4),0 2px 6px rgba(138,101,8,.3)!important}"+
  "header .hdr-aksi button .rg-ikon{stroke:url(#rgGrad4d);stroke-width:2.05}"+
  "#panelMenuDesktop a .rg-ikon,header nav a .rg-ikon{stroke:url(#rgGrad4d);stroke-width:2.05;width:20px;height:20px}"+
  "#panelMenuDesktop a{transition:transform .16s ease,background .16s ease}"+
  "#panelMenuDesktop a:hover{transform:translateX(4px)}"+
  "#panelMenuDesktop a.aktif .rg-ikon,#menuBawah a.aktif .rg-ikon,#menuApung a.aktif .rg-ikon{stroke:#fff}"+
  "#menuBawah a .mb-ikon{background:linear-gradient(145deg,#ffffff,#ffeec0);border:1px solid rgba(212,160,23,.55);box-shadow:inset 0 1px 0 #fff,inset 0 -3px 5px rgba(138,101,8,.25),0 5px 12px rgba(138,101,8,.30)}"+
  "#menuBawah a .rg-ikon{stroke:url(#rgGrad4d);stroke-width:2.05}"+
  "#menuBawah a.aktif .mb-ikon{background:linear-gradient(145deg,#2ea35f,#14532d);box-shadow:inset 0 1px 0 rgba(255,255,255,.55),0 6px 14px rgba(20,83,45,.45)}"+
  "#menuApung a .rg-ikon{stroke:url(#rgGrad4d);stroke-width:2.05;width:24px;height:24px}"+
  "#menuApung a{background:linear-gradient(145deg,#ffffff 0%,#fff6da 50%,#f0d98c 100%)!important;box-shadow:inset 0 1px 0 #fff,inset 0 -4px 8px rgba(138,101,8,.30),0 12px 24px rgba(138,101,8,.38)!important}"+
  "#btnApung{background:linear-gradient(145deg,#2ea35f 0%,#1e7a46 45%,#0b3d24 100%)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.6),inset 0 -5px 10px rgba(0,0,0,.35),0 14px 28px rgba(20,83,45,.5)!important}"+
  "#btnApung .rg-ikon{stroke:#fff;stroke-width:2.2}"+
  "html[data-tema=\"gelap\"] header .hdr-aksi button{background:linear-gradient(145deg,#3a2f14,#241c08)!important}"+
  "html[data-tema=\"gelap\"] #menuBawah a .mb-ikon{background:linear-gradient(145deg,#3a2f14,#241c08)}"+
  "html[data-tema=\"gelap\"] #menuApung a{background:linear-gradient(145deg,#3a2f14,#241c08)!important}"+
  /* Tema dark: ikon putih soft, bukan gradasi hijau, tetap HD/4D
     (gradasi putih lembut + bayangan berlapis) — Fariz 2026-12-30. */
  "html[data-tema=\"gelap\"] .rg-ikon:not(.rg-3d){color:#f5f7f5!important;stroke:url(#rgGradPutihSoft)!important;filter:drop-shadow(0 1px 1px rgba(255,255,255,.35)) drop-shadow(0 3px 5px rgba(0,0,0,.55))}"+
  "html[data-tema=\"gelap\"] .rg-isi-emas{fill:#f5f7f5!important;stroke:url(#rgGradPutihSoft)!important}"+
  "html[data-tema=\"gelap\"] .rg-emerald,html[data-tema=\"gelap\"] .rg-merah{stroke:url(#rgGradPutihSoft)!important}"+
  ".rg-doa-img,.rg-img3d{object-fit:contain}"+
  ".rg-3d{stroke:none!important;filter:drop-shadow(0 2px 2px rgba(0,0,0,.28)) drop-shadow(0 5px 7px rgba(0,0,0,.22))}"+
  "#fiturBeranda .fitur-ikon .rg-3d{width:46px!important;height:46px!important}"+
  "#menuBawah a .rg-3d{width:30px!important;height:30px!important}"+
  "#menuApung a .rg-3d{width:34px!important;height:34px!important}"+
  "#panelMenuDesktop a .rg-3d,header nav a .rg-3d{width:28px!important;height:28px!important}"+
  "header .hdr-aksi button .rg-3d{width:27px!important;height:27px!important}"+
  "@media(max-width:760px){header .hdr-aksi button .rg-3d{width:25px!important;height:25px!important}#fiturBeranda .fitur-ikon .rg-3d{width:44px!important;height:44px!important}}";
  document.head.appendChild(st);
}
var antre=[],jadwal=false;
function antreProses(node){
  antre.push(node);
  if(jadwal)return;jadwal=true;
  requestAnimationFrame(function(){
    jadwal=false;var daftar=antre;antre=[];
    daftar.forEach(function(n){if(n.isConnected!==false)prosesAkar(n);});
  });
}
function mulai(){
  pasangCss();pasangGradasi();
  prosesAkar(document.body);
  var obs=new MutationObserver(function(muts){
    muts.forEach(function(mu){
      if(mu.type==="characterData")antreProses(mu.target);
      else mu.addedNodes.forEach(function(n){
        if(n.nodeType===1&&n.classList&&n.classList.contains("rg-ikon-bungkus"))return;
        antreProses(n);
      });
    });
  });
  obs.observe(document.body,{childList:true,subtree:true,characterData:true});
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mulai);
else mulai();
})();
