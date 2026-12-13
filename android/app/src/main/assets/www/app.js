/* NYRA — diary app. Semua data disimpan di HP (localStorage). */
(function () {
'use strict';

/* ---------- Data dasar ---------- */
var THEMES = {
  'Blue Sky':      { bg:'#EAF6FF', card:'#FFFFFF', line:'#D3E8F7', line2:'#E6F1FA', ink:'#1F3446', ink2:'#3B5266', muted:'#50657A', faint:'#7FA3BF', accent:'#1E6FA8', accentInk:'#1E5A85', soft:'#A8DBF7', onSoft:'#0F3B5C', soft2:'#CDE9FB', onAccent:'#FFFFFF', m0:'#EEF7FE', m1:'#DCEFFC', m3:'#4FA8DE', m4:'#1E6FA8', dark:false },
  'Dark':          { bg:'#13161C', card:'#1D2129', line:'#2C323D', line2:'#262B34', ink:'#ECEEF2', ink2:'#C4CAD4', muted:'#9AA3B2', faint:'#6B7486', accent:'#8EC5FF', accentInk:'#A9D3FF', soft:'#2E4A6B', onSoft:'#E3F0FF', soft2:'#243447', onAccent:'#0E1A2A', m0:'#1F2A38', m1:'#2E4A6B', m3:'#5E9FE0', m4:'#A9D3FF', dark:true },
  'Green':         { bg:'#ECF8F1', card:'#FFFFFF', line:'#CFEBDB', line2:'#E3F3EA', ink:'#1D3A2C', ink2:'#355446', muted:'#4D6B5C', faint:'#86A898', accent:'#1B7A51', accentInk:'#1A6B47', soft:'#A9E2C4', onSoft:'#0F3D28', soft2:'#D2F0DF', onAccent:'#FFFFFF', m0:'#F0FAF4', m1:'#D2F0DF', m3:'#4DBA86', m4:'#1B7A51', dark:false },
  'Green Forest':  { bg:'#1B2E25', card:'#24392F', line:'#34503F', line2:'#2D4537', ink:'#EAF2EC', ink2:'#C3D6C9', muted:'#9FB8A8', faint:'#6F8D7B', accent:'#9AD7A8', accentInk:'#B5E5BF', soft:'#3C6B50', onSoft:'#EFFAF1', soft2:'#2F5040', onAccent:'#102519', m0:'#263D31', m1:'#34503F', m3:'#6FB988', m4:'#B5E5BF', dark:true },
  'Lilac':         { bg:'#F4F0FD', card:'#FFFFFF', line:'#E2D9F7', line2:'#EEE8FB', ink:'#2E2546', ink2:'#4A3F66', muted:'#635A7D', faint:'#A197BD', accent:'#7152C9', accentInk:'#5B3FAE', soft:'#D5C8F6', onSoft:'#2E1D63', soft2:'#E7DFFB', onAccent:'#FFFFFF', m0:'#F7F4FE', m1:'#E7DFFB', m3:'#A58DE6', m4:'#7152C9', dark:false },
  'Pink':          { bg:'#FFF0F5', card:'#FFFFFF', line:'#F7D6E2', line2:'#FBE6EE', ink:'#44202E', ink2:'#633A4A', muted:'#7D5464', faint:'#C094A5', accent:'#C2417A', accentInk:'#A33464', soft:'#F8C6D9', onSoft:'#5A1531', soft2:'#FCDDE8', onAccent:'#FFFFFF', m0:'#FFF5F8', m1:'#FCDDE8', m3:'#E57FA8', m4:'#C2417A', dark:false },
  'Yellow Pastel': { bg:'#FFF9E6', card:'#FFFFFF', line:'#F3E6B8', line2:'#F8F0D4', ink:'#3D3418', ink2:'#5A4E2A', muted:'#6E6340', faint:'#B1A57A', accent:'#9A6B00', accentInk:'#7E5800', soft:'#FBE08C', onSoft:'#4A3500', soft2:'#FDEDB8', onAccent:'#FFFFFF', m0:'#FFFBEE', m1:'#FDEDB8', m3:'#E3B437', m4:'#9A6B00', dark:false },
  'Rosegold':      { bg:'#FBF1EE', card:'#FFFFFF', line:'#EED8D0', line2:'#F5E6E1', ink:'#3E2A26', ink2:'#5C433D', muted:'#765B54', faint:'#B8998F', accent:'#9E5648', accentInk:'#8A4A3D', soft:'#EBC3B6', onSoft:'#4C2219', soft2:'#F4DCD3', onAccent:'#FFFFFF', m0:'#FDF6F3', m1:'#F4DCD3', m3:'#D49483', m4:'#9E5648', dark:false }
};
var TOPICS = {
  harian:   { name:'Harian',   bg:'#DCEFFC', fg:'#1E5A85', dot:'#4EA7DD', sub:'Ceritakan harimu' },
  syukur:   { name:'Syukur',   bg:'#FDE3D3', fg:'#8A4220', dot:'#E9925F', sub:'3 hal baik hari ini' },
  refleksi: { name:'Refleksi', bg:'#E6E0FA', fg:'#55409A', dot:'#8B7AD8', sub:'Apa yang kupelajari?' },
  curhat:   { name:'Curhat',   bg:'#FBDDE8', fg:'#9A2F5A', dot:'#E07AA3', sub:'Tumpahkan isi kepala' },
  template: { name:'Template', bg:'#F3E9D2', fg:'#6E5112', dot:'#C9A23C', sub:'' }
};
var PROMPTS = {
  harian: ['Apa yang terjadi hari ini, dan momen mana yang paling ingin kamu ingat?', 'Siapa yang kamu temui hari ini, dan bagaimana rasanya?', 'Kalau hari ini jadi satu judul film, apa judulnya?', 'Apa hal pertama yang kamu pikirkan saat bangun tadi?'],
  syukur: ['Tuliskan tiga hal yang kamu syukuri hari ini, dan kenapa.', 'Siapa orang yang ingin kamu ucapkan terima kasih hari ini?', 'Hal kecil apa yang membuat hari ini terasa cukup?', 'Kemudahan apa yang kamu dapat hari ini tanpa diminta?'],
  refleksi: ['Apa yang kamu pelajari hari ini? Apa yang ingin kamu lakukan lebih baik besok?', 'Kapan kamu merasa paling jadi diri sendiri minggu ini?', 'Keputusan apa yang kamu banggakan hari ini?', 'Kebiasaan apa yang ingin kamu mulai, dan kenapa?'],
  curhat: ['Apa yang sedang memenuhi pikiranmu? Tulis saja tanpa disaring.', 'Apa yang sedang kamu rasakan, dan apa yang kamu butuhkan sekarang?', 'Kalau perasaanmu bisa bicara, apa yang akan ia katakan?', 'Satu langkah kecil apa yang bisa membuatmu sedikit lebih lega?']
};
var DAILY = ['Kapan terakhir kali kamu merasa benar-benar tenang? Apa yang membuatnya begitu?', 'Apa satu hal yang ingin kamu katakan pada dirimu setahun lalu?', 'Lagu apa yang menggambarkan suasana hatimu hari ini?', 'Apa hal sederhana yang selalu berhasil membuatmu tersenyum?', 'Siapa yang paling banyak membantumu bulan ini?', 'Apa yang sedang kamu nantikan minggu ini?', 'Kalau bisa mengulang satu momen minggu ini, momen yang mana?'];
var TEMPLATES = [
  { name:'Jurnal Pagi', cat:'Harian', img:'c01', sec:['Aku bangun dengan perasaan…', 'Tiga niat hari ini', 'Satu hal yang kunantikan', 'Afirmasi untuk diriku'] },
  { name:'Jurnal Malam', cat:'Harian', img:'c02', sec:['Apa yang terjadi hari ini', 'Momen terbaik hari ini', 'Yang ingin kulepaskan sebelum tidur'] },
  { name:'Review Mingguan', cat:'Tujuan', img:'c03', sec:['Pencapaian minggu ini', 'Tantangan terbesar', 'Pelajaran yang kudapat', 'Fokus minggu depan', 'Nilai minggu ini (1–10)'] },
  { name:'Rasa Syukur', cat:'Perasaan', img:'c04', sec:['Tiga hal yang kusyukuri', 'Orang yang ingin kuucapkan terima kasih', 'Hal kecil yang menyenangkan hari ini'] },
  { name:'Refleksi Diri', cat:'Perasaan', img:'c05', sec:['Apa yang kupelajari hari ini', 'Kapan aku merasa paling jadi diri sendiri', 'Apa yang ingin kulakukan lebih baik besok'] },
  { name:'Curhat', cat:'Perasaan', img:'c06', sec:['Apa yang sedang kurasakan', 'Kenapa aku merasa begini', 'Apa yang kubutuhkan sekarang', 'Satu langkah kecil yang bisa kulakukan'] },
  { name:'Surat untuk Diriku', cat:'Kenangan', img:'c07', sec:['Untuk aku yang…', 'Isi surat', 'Boleh dibuka kapan'] },
  { name:'Mimpi & Target', cat:'Tujuan', img:'c08', sec:['Mimpi besarku', 'Target bulan ini', 'Langkah pertama minggu ini', 'Siapa yang bisa membantuku'] },
  { name:'Kenangan', cat:'Kenangan', img:'c09', sec:['Kenangan yang tiba-tiba teringat', 'Siapa saja yang ada di sana', 'Bagaimana perasaanku saat itu', 'Kenapa kenangan ini penting'] },
  { name:'Buku & Film', cat:'Kenangan', img:'c10', sec:['Judul', 'Penilaianku (1–5 bintang)', 'Kutipan atau adegan favorit', 'Apa yang kudapat dari cerita ini'] },
  { name:'Perjalanan', cat:'Kenangan', img:'c11', sec:['Tempat', 'Cuaca', 'Yang kulihat dan kucicipi', 'Momen yang ingin kuingat selamanya'] }
];
var MOODS = ['Berat', 'Kurang', 'Biasa', 'Baik', 'Bahagia'];
var MOOD_VARS = ['var(--line)', 'var(--m1)', 'var(--soft)', 'var(--m3)', 'var(--m4)'];
var HARI = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
var BULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
var BL = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
var EVENT_CATS = { Perayaan:['#FDE3D3', '#6B3A22'], Keluarga:['#FBDDE8', '#7A2D4C'], Perjalanan:['#DCEFFC', '#1E5A85'], Diriku:['#E6E0FA', '#4A3C7A'], Kerja:['#D5F2E6', '#1F6B4F'] };
var HABIT_COLORS = [['#DCEFFC', '#1E5A85'], ['#E6E0FA', '#55409A'], ['#D5F2E6', '#1F6B4F'], ['#FBDDE8', '#9A2F5A'], ['#FDE3D3', '#8A4220']];

var ACT_LATE = [];
var IC = {
  back:'<path d="m15 18-6-6 6-6"/>', next:'<path d="m9 18 6-6-6-6"/>', plus:'<path d="M12 5v14M5 12h14"/>', x:'<path d="M18 6 6 18M6 6l12 12"/>',
  home:'<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1Z"/>',
  book:'<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5Z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>',
  cal:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  check:'<path d="M20 6 9 17l-5-5"/>', user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  pen:'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
  heart:'<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z"/>',
  bulb:'<path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2Z"/>',
  chat:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z"/>',
  lock:'<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  unlock:'<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 7.5-2"/>',
  hour:'<path d="M6 2h12M6 22h12M7 2c0 5 5 6 5 10s-5 5-5 10M17 2c0 5-5 6-5 10s5 5 5 10"/>',
  eye:'<path d="M2 12s3-8 10-8 10 8 10 8-3 8-10 8-10-8-10-8Z"/><circle cx="12" cy="12" r="3"/>',
  eyeoff:'<path d="M9.9 4.2A10 10 0 0 1 12 4c7 0 10 8 10 8a17 17 0 0 1-3.2 4.2M6.6 6.6A17 17 0 0 0 2 12s3 8 10 8a10 10 0 0 0 5.4-1.6"/><path d="m2 2 20 20"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>', clock:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M5 3 2 6M22 6l-3-3"/>',
  chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>', trash:'<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/>',
  shuffle:'<path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/>', water:'<path d="M12 2.7s6 6.3 6 11.3a6 6 0 0 1-12 0c0-5 6-11.3 6-11.3Z"/>',
  flame:'<path d="M12 22c4 0 7-3 7-7 0-4-3-6-4-9-1 2-2 3-4 4 0-2-1-4-2-6-2 3-4 6-4 11 0 4 3 7 7 7Z"/>',
  palette:'<circle cx="13.5" cy="6.5" r="1.5"/><circle cx="17.5" cy="10.5" r="1.5"/><circle cx="8.5" cy="7.5" r="1.5"/><path d="M12 2a10 10 0 0 0 0 20c1 0 1.5-.8 1.5-1.5 0-.4-.2-.8-.4-1.1-.3-.3-.4-.6-.4-1.1 0-.8.7-1.5 1.5-1.5H16a6 6 0 0 0 6-6c0-4.9-4.5-8.8-10-8.8Z"/>',
  type:'<path d="M4 7V4h16v3M9 20h6M12 4v16"/>', download:'<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>', upload:'<path d="M12 21V9M7 14l5-5 5 5M5 3h14"/>',
  gift:'<path d="M20 12v10H4V12M2 7h20v5H2zM12 22V7M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7ZM12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7Z"/>',
  star:'<path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7L12 17.3 5.8 21l1.6-7L2 9.2l7.1-.6Z"/>', info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.01"/>',
  del:'<path d="M21 5H9l-7 7 7 7h12a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1ZM17 9l-6 6M11 9l6 6"/>',
  finger:'<path d="M12 10a2 2 0 0 0-2 2c0 1 0 3-1 5M14 13.1c0 2.5-.5 4.4-1 5.9M17.3 19c.2-1 .7-3.6.7-7a6 6 0 0 0-9-5.2M3 12a9 9 0 0 1 1.3-4.6M6 18.4A12 12 0 0 0 7 12a5 5 0 0 1 .9-2.9"/>'
};
var TOPIC_IC = { harian:'pen', syukur:'heart', refleksi:'bulb', curhat:'chat', template:'book' };
function ic(n, s, w) { return '<svg aria-hidden="true" width="' + (s || 20) + '" height="' + (s || 20) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + (w || 2) + '" stroke-linecap="round" stroke-linejoin="round">' + (IC[n] || '') + '</svg>'; }

/* ---------- Versi & pembaruan ---------- */
var REPO = 'YogaSetiawanXsaintz/nyra';
var WHATSNEW = ['Nomor versi asli dari APK ditampilkan di Profil', 'Pemberitahuan otomatis saat ada versi baru NYRA', 'Catatan "Apa yang baru" untuk setiap versi'];
function appVersion() { try { if (window.NyraAndroid && NyraAndroid.getVersion) return String(NyraAndroid.getVersion()); } catch (e) {} return window.NYRA_VERSION || '1.0'; }
function verNum(v) { return String(v || '').replace(/^v/i, '').split('.').map(function (x) { return parseInt(x, 10) || 0; }); }
function newer(a, b) { var x = verNum(a), y = verNum(b); for (var i = 0; i < Math.max(x.length, y.length); i++) { var d = (x[i] || 0) - (y[i] || 0); if (d) return d > 0; } return false; }
var UPD = { latest: null, checking: false, error: false };
function checkUpdate(manual) {
  if (UPD.checking) return;
  UPD.checking = true; UPD.error = false; if (manual) render.keep = true, render();
  fetch('https://api.github.com/repos/' + REPO + '/releases/latest', { headers: { Accept: 'application/vnd.github+json' } })
    .then(function (r) { if (!r.ok) throw 0; return r.json(); })
    .then(function (d) {
      var apk = (d.assets || []).filter(function (a) { return /\.apk$/i.test(a.name); })[0];
      UPD.latest = { tag: d.tag_name, notes: String(d.body || '').split('---')[0].trim(), url: apk ? apk.browser_download_url : d.html_url, page: d.html_url, date: d.published_at };
      S.ui.lastCheck = Date.now(); S.ui.latest = UPD.latest; save();
    })
    .catch(function () { UPD.error = true; })
    .then(function () {
      UPD.checking = false; var r = route().name;
      if (r === 'home' || r === 'profile') { render.keep = true; render(); }
      if (manual) toast(UPD.error ? 'Tidak bisa memeriksa. Cek koneksi internet.' : hasUpdate() ? 'Versi baru tersedia: ' + UPD.latest.tag : 'NYRA sudah versi terbaru');
    });
}
function hasUpdate() { return !!(UPD.latest && newer(UPD.latest.tag, appVersion())); }
function openUrl(u) { try { if (window.NyraAndroid && NyraAndroid.openUrl) { NyraAndroid.openUrl(u); return; } } catch (e) {} window.open(u, '_blank'); }
function updateBanner() {
  if (!hasUpdate() || S.ui.skip === UPD.latest.tag) return '';
  return '<div style="background:var(--accent);color:var(--onAccent);border-radius:18px;padding:14px 16px;display:flex;align-items:center;gap:12px"><span style="width:40px;height:40px;border-radius:14px;background:rgba(255,255,255,.2);display:flex;align-items:center;justify-content:center;flex-shrink:0">' + ic('download', 20) + '</span><span style="flex:1;display:flex;flex-direction:column;gap:2px"><b style="font-size:15px">Pembaruan tersedia</b><small style="font-size:12px;opacity:.9">NYRA ' + esc(UPD.latest.tag) + ' siap dipasang</small></span><button data-act="upd" style="height:36px;padding:0 14px;border-radius:12px;background:var(--onAccent);color:var(--accent);font-size:13px;font-weight:800">Lihat</button></div>';
}
ACT_LATE.push(function () {
  ACT.upd = function () {
    var L = UPD.latest, notes = (L.notes || 'Perbaikan dan peningkatan kecil.').split(/\n+/).filter(function (x) { return x.trim(); });
    openModal('<div class="row"><span style="width:52px;height:52px;border-radius:18px;background:var(--soft2);color:var(--accentInk);display:flex;align-items:center;justify-content:center">' + ic('download', 24) + '</span><div><h2 class="h2" style="font-size:18px">NYRA ' + esc(L.tag) + '</h2><div class="sub">Versi kamu sekarang: v' + esc(appVersion()) + '</div></div></div>' +
      '<div class="card" style="display:flex;flex-direction:column;gap:8px"><b style="font-size:14px">Apa yang baru</b>' + notes.map(function (n) { return '<div class="row" style="align-items:flex-start;gap:8px;font-size:14px;line-height:1.45"><i class="dot" style="background:var(--accent);margin-top:7px;flex-shrink:0"></i><span>' + esc(n.replace(/^[-*•]\s*/, '')) + '</span></div>'; }).join('') + '</div>' +
      '<p class="sub" style="margin:0;font-size:12px;line-height:1.5">Setelah file terunduh, buka file APK-nya lalu pilih <b>Perbarui</b>. Isi diary tetap aman.</p>' +
      '<button class="btn" data-act="upddl">' + ic('download', 18) + 'Unduh pembaruan</button><button class="btn ghost" data-act="updskip">Nanti saja</button>');
  };
  ACT.upddl = function () { openUrl(UPD.latest.url); closeModal(); };
  ACT.updskip = function () { S.ui.skip = UPD.latest.tag; save(); closeModal(); render.keep = true; render(); };
  ACT.updcheck = function () { checkUpdate(true); };
  ACT.whatsnew = function () {
    openModal('<h2 class="h2" style="font-size:18px">Apa yang baru di v' + esc(appVersion()) + '</h2><div class="card" style="display:flex;flex-direction:column;gap:8px">' + WHATSNEW.map(function (n) { return '<div class="row" style="align-items:flex-start;gap:8px;font-size:14px;line-height:1.45"><i class="dot" style="background:var(--accent);margin-top:7px;flex-shrink:0"></i><span>' + esc(n) + '</span></div>'; }).join('') + '</div><button class="btn" data-act="mclose">Oke</button>');
  };
});

/* ---------- Penyimpanan ---------- */
var KEY = 'nyra.v1';
var S;
function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
function dkey(d) { d = new Date(d); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
function fresh() {
  return {
    v: 1,
    settings: { name: '', theme: 'Blue Sky', font: 'serif', size: 18, pin: null, hide: false },
    entries: [],
    habits: [
      { id: uid(), name: 'Minum air putih', goal: 8, unit: 'gelas', icon: 'water', color: 0, log: {} },
      { id: uid(), name: 'Membaca 15 menit', goal: 1, unit: '', icon: 'book', color: 1, log: {} },
      { id: uid(), name: 'Olahraga ringan', goal: 1, unit: '', icon: 'flame', color: 2, log: {} },
      { id: uid(), name: 'Tidur sebelum 23.00', goal: 1, unit: '', icon: 'clock', color: 3, log: {} }
    ],
    events: [],
    ui: { hide: false }
  };
}
function load() {
  try { var raw = localStorage.getItem(KEY); if (raw) { var d = JSON.parse(raw); if (d && d.v === 1) return d; } } catch (e) {}
  return fresh();
}
var saveT;
function save(now) {
  clearTimeout(saveT);
  var go = function () { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast('Penyimpanan HP penuh. Coba ekspor cadangan.'); } };
  if (now) go(); else saveT = setTimeout(go, 250);
}

/* ---------- Utilitas ---------- */
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]; }); }
function pad(n) { return ('0' + n).slice(-2); }
function hhmm(t) { var d = new Date(t); return pad(d.getHours()) + '.' + pad(d.getMinutes()); }
function longDate(t) { var d = new Date(t); return HARI[d.getDay()] + ', ' + d.getDate() + ' ' + BULAN[d.getMonth()] + ' ' + d.getFullYear(); }
function shortDate(t) { var d = new Date(t); return HARI[d.getDay()].slice(0, 3) + ', ' + d.getDate() + ' ' + BL[d.getMonth()]; }
function words(s) { var m = String(s || '').trim().match(/\S+/g); return m ? m.length : 0; }
function fmtNum(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
function startOfDay(t) { var d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); }
function daysBetween(a, b) { return Math.round((startOfDay(b) - startOfDay(a)) / 86400000); }
function hashPin(p) { var h = 5381; p = 'nyra:' + p; for (var i = 0; i < p.length; i++) h = ((h << 5) + h + p.charCodeAt(i)) | 0; return String(h >>> 0); }
function toast(msg) { var t = document.getElementById('toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(function () { t.classList.remove('show'); }, 2200); }
function greet() { var h = new Date().getHours(); return h < 11 ? 'pagi' : h < 15 ? 'siang' : h < 19 ? 'sore' : 'malam'; }
function done(e) { return !e.draft; }
function published() { return S.entries.filter(done); }
function streak() {
  var days = {}; published().forEach(function (e) { days[dkey(e.created)] = 1; });
  var d = new Date(), n = 0;
  if (!days[dkey(d)]) d.setDate(d.getDate() - 1);
  while (days[dkey(d)]) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
function applyTheme() {
  var t = THEMES[S.settings.theme] || THEMES['Blue Sky'], r = document.documentElement.style;
  Object.keys(t).forEach(function (k) { if (k !== 'dark') r.setProperty('--' + k, t[k]); });
  r.setProperty('--fs', (S.settings.size || 18) + 'px');
  var m = document.querySelector('meta[name=theme-color]'); if (m) m.content = t.bg;
  try { if (window.NyraAndroid) NyraAndroid.setBar(t.bg, !t.dark); } catch (e) {}
}

/* ---------- Router ---------- */
function route() { var h = (location.hash || '#home').slice(1).split('/'); return { name: h[0] || 'home', id: h[1] ? decodeURIComponent(h[1]) : null }; }
function go(path) { if (location.hash === '#' + path) render(); else location.hash = path; }
window.addEventListener('hashchange', function () { closeModal(); render(); });
window.nyraBack = function () {
  if (document.getElementById('modal').classList.contains('open')) { closeModal(); return true; }
  var r = route();
  if (r.name === 'write') { finishEditor(true); return true; }
  if (r.name !== 'home') { history.length > 1 ? history.back() : go('home'); return true; }
  return false;
};

/* ---------- Render ---------- */
var app = document.getElementById('app');
var tickers = [];
function clearTickers() { tickers.forEach(clearInterval); tickers = []; }
var TABS = [['home', 'home', 'Beranda'], ['journal', 'book', 'Jurnal'], ['calendar', 'cal', 'Kalender'], ['habits', 'check', 'Kebiasaan'], ['profile', 'user', 'Profil']];
function nav(active) {
  return '<nav class="nav" aria-label="Menu utama">' + TABS.map(function (t) {
    return '<button data-act="go" data-to="' + t[0] + '" class="' + (t[0] === active ? 'on' : '') + '"' + (t[0] === active ? ' aria-current="page"' : '') + '>' + ic(t[1], 22) + t[2] + '</button>';
  }).join('') + '</nav>';
}
function topbar(title, right, back) {
  return '<div class="top"><button class="ibtn" data-act="back" aria-label="Kembali">' + ic('back', 22) + '</button><h1>' + esc(title) + '</h1>' + (right || '<span style="width:44px"></span>') + '</div>';
}
function render() {
  clearTickers();
  var r = route(), fn = VIEWS[r.name] || VIEWS.home;
  app.innerHTML = fn(r.id);
  if (AFTER[r.name]) AFTER[r.name](r.id);
  var sc = app.querySelector('.screen'); if (sc && !render.keep) sc.scrollTop = 0;
  render.keep = false;
}

var VIEWS = {}, AFTER = {}, ACT = {};

/* Beranda */
VIEWS.home = function () {
  var s = streak(), name = S.settings.name;
  var week = []; for (var i = 6; i >= 0; i--) { var d = new Date(); d.setDate(d.getDate() - i); week.push(published().some(function (e) { return dkey(e.created) === dkey(d); })); }
  var todayH = S.habits.length, doneH = S.habits.filter(function (h) { return (h.log[dkey(Date.now())] || 0) >= h.goal; }).length;
  var ev = upcoming()[0];
  var q = DAILY[Math.floor(Date.now() / 86400000) % DAILY.length];
  var drafts = S.entries.filter(function (e) { return e.draft && (e.title || e.body); });
  var cards = ['harian', 'syukur', 'refleksi', 'curhat'].map(function (k) {
    var t = TOPICS[k];
    return '<button data-act="new" data-topic="' + k + '" style="background:' + t.bg + ';color:' + t.fg + ';border-radius:18px;padding:14px;display:flex;flex-direction:column;gap:8px;text-align:left">' + ic(TOPIC_IC[k], 22) + '<span style="font-size:15px;font-weight:700">' + t.name + '</span><span style="font-size:12px;opacity:.85">' + t.sub + '</span></button>';
  }).join('');
  return '<div class="screen pad-nav">' + updateBanner() +
    '<div class="between" style="align-items:center"><div><div class="sub">' + longDate(Date.now()) + '</div><h1 class="h1" style="font-size:24px">Selamat ' + greet() + (name ? ', ' + esc(name) : '') + '</h1></div>' +
    '<button class="ibtn box" data-act="go" data-to="stats" aria-label="Analitik">' + ic('chart') + '</button></div>' +
    '<div style="background:var(--soft2);border-radius:22px;padding:18px;display:flex;flex-direction:column;gap:14px">' +
      '<div><div class="lbl">Kebiasaan menulis</div><div style="font-size:22px;font-weight:800;color:var(--onSoft)">' + (s ? 'Hari ke-' + s + ' berturut-turut' : 'Mulai cerita pertamamu') + '</div></div>' +
      '<div class="row" style="gap:6px">' + week.map(function (w) { return '<i style="flex:1;height:8px;border-radius:4px;background:' + (w ? 'var(--accent)' : 'var(--card)') + '"></i>'; }).join('') + '</div>' +
      '<button class="btn" data-act="new" data-topic="harian">' + ic('pen', 18) + 'Tulis hari ini</button></div>' +
    (drafts.length ? '<button class="card row" data-act="open" data-id="' + drafts[0].id + '" style="text-align:left"><span class="tag" style="background:var(--soft);color:var(--onSoft)">DRAF</span><span style="flex:1;font-size:14px;font-weight:600">' + esc(drafts[0].title || 'Tanpa judul') + '</span><span class="sub">Lanjutkan</span></button>' : '') +
    '<div class="between"><h2 class="h2">Pilih tema</h2><button data-act="go" data-to="templates" style="font-size:13px;font-weight:700;color:var(--accentInk)">Template jurnal</button></div>' +
    '<div class="grid2">' + cards + '</div>' +
    '<div class="grid2">' +
      '<button class="card" data-act="go" data-to="habits" style="text-align:left;display:flex;flex-direction:column;gap:4px"><span class="sub">Kebiasaan hari ini</span><b style="font-size:20px">' + doneH + ' / ' + todayH + '</b><span class="bar"><i style="width:' + (todayH ? Math.round(doneH / todayH * 100) : 0) + '%"></i></span></button>' +
      '<button class="card" data-act="go" data-to="' + (ev ? 'event/' + ev.id : 'events') + '" style="text-align:left;display:flex;flex-direction:column;gap:4px"><span class="sub">' + (ev ? esc(ev.name) : 'Acara penting') + '</span><b style="font-size:20px">' + (ev ? Math.max(0, daysBetween(Date.now(), ev.at)) + ' hari lagi' : 'Tambah') + '</b><span class="sub">' + (ev ? shortDate(ev.at) : 'Hitung mundur') + '</span></button>' +
    '</div>' +
    '<button class="card" data-act="new" data-topic="refleksi" data-prompt="' + esc(q) + '" style="text-align:left;display:flex;flex-direction:column;gap:6px"><span class="lbl">Pertanyaan hari ini</span><span style="font-size:15px;line-height:1.45;font-weight:600">' + esc(q) + '</span></button>' +
    '</div>' + nav('home');
};

/* Editor */
var ED = null;
function newEntry(topic, opts) {
  opts = opts || {};
  var e = { id: uid(), created: opts.created || Date.now(), updated: Date.now(), topic: topic || 'harian', title: opts.title || '', body: opts.body || '', mood: null, lock: 'none', openAt: null, draft: true, prompt: opts.prompt || null, tpl: opts.tpl || null, font: null };
  S.entries.unshift(e); save();
  go('write/' + e.id);
}
ACT.new = function (el) { newEntry(el.dataset.topic, { prompt: el.dataset.prompt || null }); };
function entryById(id) { for (var i = 0; i < S.entries.length; i++) if (S.entries[i].id === id) return S.entries[i]; return null; }
VIEWS.write = function (id) {
  var e = entryById(id); if (!e) return VIEWS.home();
  ED = e;
  var t = TOPICS[e.topic] || TOPICS.harian;
  var prompt = e.prompt || (PROMPTS[e.topic] ? PROMPTS[e.topic][0] : '');
  var font = e.font || S.settings.font;
  var lockTxt = e.lock === 'pin' ? 'Terkunci PIN' : e.lock === 'kapsul' ? 'Kapsul · ' + shortDate(e.openAt) : 'Terbuka';
  var topics = e.topic === 'template' ? '<span class="tag t-template" style="align-self:flex-start">' + esc(e.tpl || 'Template') + '</span>' :
    '<div class="chips" role="tablist" aria-label="Tema tulisan">' + ['harian', 'syukur', 'refleksi', 'curhat'].map(function (k) {
      return '<button role="tab" class="chip' + (k === e.topic ? ' on' : '') + '" aria-selected="' + (k === e.topic) + '" data-act="topic" data-topic="' + k + '">' + TOPICS[k].name + '</button>';
    }).join('') + '</div>';
  return '<div class="top"><button class="ibtn" data-act="ed-close" aria-label="Kembali">' + ic('back', 22) + '</button>' +
    '<span class="status" id="ed-status">' + ic('check', 14, 2.4) + (e.draft ? 'Draf' : 'Tersimpan') + ' · ' + hhmm(e.updated) + '</span>' +
    '<button class="btn sm" data-act="ed-done">Selesai</button></div>' +
    '<div class="editor f-' + font + '"><div class="body">' + topics +
    (e.topic !== 'template' ? '<div class="prompt" style="background:' + t.bg + ';color:' + t.fg + '"><div class="between" style="align-items:center"><span style="font-size:12px;font-weight:700;letter-spacing:.06em;text-transform:uppercase">Pertanyaan pemantik</span><button data-act="shuffle" aria-label="Ganti pertanyaan" style="color:inherit;height:32px;display:flex;align-items:center;gap:4px;font-size:12px;font-weight:700">' + ic('shuffle', 16) + 'Ganti</button></div><div style="font-size:15px;line-height:1.45;font-weight:600">' + esc(prompt) + '</div></div>' : '') +
    '<div class="between" style="align-items:center"><span style="font-size:13px;font-weight:700">Mood</span><div class="mood" role="radiogroup" aria-label="Mood">' + MOODS.map(function (m, i) {
      return '<button role="radio" aria-label="' + m + '" aria-checked="' + (e.mood === i) + '" class="' + (e.mood === i ? 'on' : '') + '" data-act="mood" data-v="' + i + '" style="background:' + MOOD_VARS[i] + '"></button>';
    }).join('') + '</div></div>' +
    '<div class="sub" style="font-size:12px">' + longDate(e.created) + ' · ' + hhmm(e.created) + '</div>' +
    '<input class="ed-title" data-in="title" placeholder="Judul" value="' + esc(e.title) + '" aria-label="Judul">' +
    '<textarea class="ed-body" data-in="body" placeholder="Mulai menulis di sini…" aria-label="Isi tulisan">' + esc(e.body) + '</textarea>' +
    '</div><div class="toolbar">' +
      '<button class="ibtn" data-act="font" aria-label="Ganti jenis huruf" style="width:auto;padding:0 10px;gap:6px;font-size:13px;font-weight:700">' + ic('type', 18) + (font === 'serif' ? 'Serif' : font === 'sans' ? 'Sans' : 'Tangan') + '</button>' +
      '<button class="ibtn" data-act="lockmenu" aria-label="Kunci tulisan" style="width:auto;padding:0 10px;gap:6px;font-size:13px;font-weight:700">' + ic(e.lock === 'none' ? 'unlock' : e.lock === 'kapsul' ? 'hour' : 'lock', 18) + lockTxt + '</button>' +
      '<button class="ibtn" data-act="ed-delete" aria-label="Hapus tulisan">' + ic('trash', 18) + '</button>' +
      '<span id="ed-words" style="margin-left:auto;font-size:13px;color:var(--muted);font-weight:600;padding-right:6px">' + words(e.body) + ' kata</span>' +
    '</div></div>';
};
AFTER.write = function () {
  var ta = app.querySelector('.ed-body');
  if (ta && !ED.body && !ED.title) setTimeout(function () { ta.focus(); }, 300);
};
function touchEd() {
  ED.updated = Date.now(); save();
  var st = document.getElementById('ed-status'); if (st) st.innerHTML = ic('check', 14, 2.4) + 'Tersimpan otomatis · ' + hhmm(ED.updated);
  var w = document.getElementById('ed-words'); if (w) w.textContent = words(ED.body) + ' kata';
}
function finishEditor(viaBack) {
  if (!ED) { go('home'); return; }
  var empty = !ED.title.trim() && !ED.body.trim();
  if (empty) { S.entries = S.entries.filter(function (x) { return x !== ED; }); save(true); }
  else if (!viaBack) { ED.draft = false; ED.updated = Date.now(); save(true); toast('Tulisan disimpan'); }
  else { save(true); if (ED.draft) toast('Disimpan sebagai draf'); }
  ED = null;
  if (history.length > 1) history.back(); else go('journal');
}
ACT['ed-close'] = function () { finishEditor(true); };
ACT['ed-done'] = function () { finishEditor(false); };
ACT['ed-delete'] = function () {
  confirmBox('Hapus tulisan ini?', 'Tulisan yang dihapus tidak bisa dikembalikan.', 'Hapus', function () {
    S.entries = S.entries.filter(function (x) { return x !== ED; }); ED = null; save(true); toast('Tulisan dihapus'); go('journal');
  });
};
ACT.topic = function (el) { ED.topic = el.dataset.topic; ED.prompt = null; touchEd(); render.keep = true; render(); };
ACT.shuffle = function () {
  var list = PROMPTS[ED.topic] || []; var cur = ED.prompt || list[0]; var i = list.indexOf(cur);
  ED.prompt = list[(i + 1) % list.length]; touchEd(); render.keep = true; render();
};
ACT.mood = function (el) { var v = +el.dataset.v; ED.mood = ED.mood === v ? null : v; touchEd(); app.querySelectorAll('.mood button').forEach(function (b) { var on = +b.dataset.v === ED.mood; b.classList.toggle('on', on); b.setAttribute('aria-checked', on); }); };
ACT.font = function () { var f = ['serif', 'sans', 'hand'], cur = ED.font || S.settings.font; ED.font = f[(f.indexOf(cur) + 1) % 3]; touchEd(); render.keep = true; render(); };
ACT.lockmenu = function () {
  var e = ED, minDate = dkey(Date.now() + 86400000);
  openModal('<h2 class="h2">Kunci tulisan ini</h2>' +
    ['none', 'pin', 'kapsul'].map(function (k) {
      var L = { none:['unlock', 'Terbuka', 'Tampil biasa di jurnal'], pin:['lock', 'Tersegel', 'Butuh PIN untuk membuka'], kapsul:['hour', 'Kapsul waktu', 'Baru bisa dibuka di tanggal tertentu'] }[k];
      return '<button class="li" data-act="setlock" data-v="' + k + '" style="border-radius:14px;padding:6px 8px;' + (e.lock === k ? 'background:var(--soft2)' : '') + '"><span class="ic" style="background:var(--soft2);color:var(--accentInk)">' + ic(L[0], 18) + '</span><span class="tx"><b>' + L[1] + '</b><small>' + L[2] + '</small></span>' + (e.lock === k ? ic('check', 18) : '') + '</button>';
    }).join('') +
    '<div class="field"><label for="kapsul-date">Tanggal dibuka (untuk kapsul waktu)</label><input id="kapsul-date" class="input" type="date" min="' + minDate + '" value="' + (e.openAt ? dkey(e.openAt) : dkey(Date.now() + 19 * 86400000)) + '"></div>');
};
ACT.setlock = function (el) {
  var v = el.dataset.v;
  if (v === 'pin' && !S.settings.pin) { closeModal(); setPinFlow(function () { ED.lock = 'pin'; touchEd(); render.keep = true; render(); toast('Tulisan disegel dengan PIN'); }); return; }
  if (v === 'kapsul') {
    var val = document.getElementById('kapsul-date').value; if (!val) { toast('Pilih tanggal dulu'); return; }
    var p = val.split('-'); var at = new Date(+p[0], +p[1] - 1, +p[2], 7, 0).getTime();
    if (at <= Date.now()) { toast('Pilih tanggal setelah hari ini'); return; }
    ED.openAt = at;
  }
  ED.lock = v; touchEd(); closeModal(); render.keep = true; render();
  toast(v === 'none' ? 'Tulisan terbuka' : v === 'pin' ? 'Tulisan disegel dengan PIN' : 'Kapsul waktu dibuka ' + shortDate(ED.openAt));
};

/* Membuka tulisan (cek kunci) */
function openEntry(id) {
  var e = entryById(id); if (!e) return;
  if (e.lock === 'kapsul' && e.openAt > Date.now()) { toast('Kapsul ini bisa dibuka ' + daysBetween(Date.now(), e.openAt) + ' hari lagi'); return; }
  if (e.lock === 'pin' && S.settings.pin) { askPin('Tulisan ini hanya untukmu', 'Masukkan PIN untuk membuka segel', function () { go('write/' + id); }); return; }
  go('write/' + id);
}
ACT.open = function (el) { openEntry(el.dataset.id); };

/* Jurnal */
var J = { filter: 'semua', q: '', searching: false };
function entryCard(e, hide) {
  var t = TOPICS[e.topic] || TOPICS.harian, blur = hide ? ' blur' : '';
  var tag = '<span class="tag t-' + e.topic + '">' + esc(e.topic === 'template' ? (e.tpl || 'Template') : t.name) + '</span>';
  var mid;
  if (e.lock === 'kapsul' && e.openAt > Date.now()) mid = '<div class="lockbox">' + ic('hour', 18) + '<span style="display:flex;flex-direction:column"><b style="font-size:14px">Kapsul waktu</b><small class="sub">Bisa dibuka ' + daysBetween(Date.now(), e.openAt) + ' hari lagi · ' + shortDate(e.openAt) + '</small></span></div>';
  else if (e.lock === 'pin') mid = '<div class="lockbox"><span style="width:34px;height:34px;border-radius:17px;background:#E6E0FA;color:#55409A;display:flex;align-items:center;justify-content:center">' + ic('lock', 16) + '</span><span style="display:flex;flex-direction:column"><b style="font-size:14px">Tulisan tersegel</b><small class="sub">Ketuk untuk membuka dengan PIN</small></span></div>';
  else mid = '<div class="t' + blur + '">' + esc(e.title || 'Tanpa judul') + '</div>' + (e.body ? '<div class="x' + blur + '">' + esc(e.body.slice(0, 220)) + '</div>' : '');
  return '<button class="entry" data-act="open" data-id="' + e.id + '"><div class="between" style="align-items:center">' + tag + '<span class="sub" style="font-size:12px">' + shortDate(e.created) + (e.mood != null ? ' · ' + MOODS[e.mood] : '') + '</span></div>' + mid + '</button>';
}
VIEWS.journal = function () {
  var hide = S.ui.hide;
  var list = published().filter(function (e) { return J.filter === 'semua' || e.topic === J.filter; });
  if (J.q) { var q = J.q.toLowerCase(); list = list.filter(function (e) { return e.lock === 'none' && ((e.title + ' ' + e.body).toLowerCase().indexOf(q) >= 0); }); }
  list.sort(function (a, b) { return b.created - a.created; });
  var drafts = S.entries.filter(function (e) { return e.draft && (e.title || e.body); });
  var F = [['semua', 'Semua'], ['harian', 'Harian'], ['syukur', 'Syukur'], ['refleksi', 'Refleksi'], ['curhat', 'Curhat'], ['template', 'Template']];
  var groups = '', lastM = '';
  list.forEach(function (e) {
    var d = new Date(e.created), m = BULAN[d.getMonth()] + ' ' + d.getFullYear();
    if (m !== lastM) { groups += '<div class="sub" style="font-weight:700;margin-top:4px">' + m + '</div>'; lastM = m; }
    groups += entryCard(e, hide);
  });
  return '<div class="screen pad-nav">' +
    '<div class="between" style="align-items:center"><div><h1 class="h1">Jurnalku</h1><div class="sub">' + published().length + ' tulisan</div></div><div class="row" style="gap:8px">' +
    '<button class="ibtn box" data-act="search" aria-label="Cari">' + ic('search') + '</button>' +
    '<button class="ibtn box" data-act="hide" aria-pressed="' + hide + '" aria-label="Mode tersembunyi" style="' + (hide ? 'background:var(--accent);color:var(--onAccent);border-color:var(--accent)' : '') + '">' + ic(hide ? 'eyeoff' : 'eye') + '</button></div></div>' +
    (J.searching ? '<input class="input" data-in="jq" placeholder="Cari kata di tulisanmu…" value="' + esc(J.q) + '" aria-label="Cari">' : '') +
    (hide ? '<div class="row" style="background:var(--soft2);border-radius:14px;padding:10px 14px;font-size:13px;color:var(--onSoft)"><b>Mode tersembunyi aktif.</b> Isi tulisan disamarkan.</div>' : '') +
    '<div class="chips" role="tablist" aria-label="Filter tema">' + F.map(function (f) { return '<button role="tab" class="chip' + (J.filter === f[0] ? ' on' : '') + '" aria-selected="' + (J.filter === f[0]) + '" data-act="jfilter" data-v="' + f[0] + '">' + f[1] + '</button>'; }).join('') + '</div>' +
    (drafts.length ? '<div class="card" style="display:flex;flex-direction:column;gap:4px"><div class="row"><span class="tag" style="background:var(--soft);color:var(--onSoft)">DRAF</span><b style="font-size:14px">' + drafts.length + ' belum selesai</b></div>' + drafts.slice(0, 3).map(function (d) {
      return '<button class="li" data-act="open" data-id="' + d.id + '" style="min-height:48px"><span class="tx"><b class="' + (hide ? 'blur' : '') + '">' + esc(d.title || 'Tanpa judul') + '</b><small>Disimpan otomatis · ' + shortDate(d.updated) + ' ' + hhmm(d.updated) + '</small></span>' + ic('next', 18) + '</button>';
    }).join('') + '</div>' : '') +
    (groups || '<div class="empty">' + (J.q ? 'Tidak ada tulisan yang cocok.' : 'Belum ada tulisan di sini.<br>Ketuk <b>Tulis</b> untuk memulai.') + '</div>') +
    '</div><button class="fab" data-act="new" data-topic="' + (J.filter !== 'semua' && J.filter !== 'template' ? J.filter : 'harian') + '">' + ic('plus', 20, 2.4) + 'Tulis</button>' + nav('journal');
};
ACT.jfilter = function (el) { J.filter = el.dataset.v; render.keep = true; render(); };
ACT.hide = function () { S.ui.hide = !S.ui.hide; save(); render.keep = true; render(); };
ACT.search = function () { J.searching = !J.searching; if (!J.searching) J.q = ''; render.keep = true; render(); if (J.searching) { var i = app.querySelector('[data-in=jq]'); if (i) i.focus(); } };

/* Kalender */
var CAL = { y: new Date().getFullYear(), m: new Date().getMonth(), sel: dkey(Date.now()) };
VIEWS.calendar = function () {
  var first = new Date(CAL.y, CAL.m, 1), lead = (first.getDay() + 6) % 7, n = new Date(CAL.y, CAL.m + 1, 0).getDate();
  var byDay = {}; published().forEach(function (e) { var k = dkey(e.created); (byDay[k] = byDay[k] || []).push(e); });
  var today = dkey(Date.now()), cells = '';
  ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'].forEach(function (w) { cells += '<span class="wd">' + w + '</span>'; });
  for (var i = 0; i < lead; i++) cells += '<span></span>';
  var monthCount = 0;
  for (var d = 1; d <= n; d++) {
    var k = dkey(new Date(CAL.y, CAL.m, d)), es = byDay[k] || []; monthCount += es.length;
    cells += '<button data-act="cday" data-k="' + k + '" class="' + (k === CAL.sel ? 'sel ' : '') + (k === today ? 'today ' : '') + (k > today ? 'fut' : '') + '" aria-label="' + d + ' ' + BULAN[CAL.m] + (es.length ? ', ' + es.length + ' tulisan' : '') + '">' + d +
      '<span class="dots">' + es.slice(0, 3).map(function (e) { return '<i style="background:' + (TOPICS[e.topic] || TOPICS.harian).dot + '"></i>'; }).join('') + '</span></button>';
  }
  var sel = (byDay[CAL.sel] || []).slice().sort(function (a, b) { return a.created - b.created; });
  var sp = CAL.sel.split('-'), selDate = new Date(+sp[0], +sp[1] - 1, +sp[2]);
  return '<div class="screen pad-nav"><div><h1 class="h1">Kalender</h1><div class="sub">' + monthCount + ' tulisan di bulan ini</div></div>' +
    '<div class="card" style="padding:10px 10px 14px"><div class="between" style="align-items:center"><button class="ibtn" data-act="cmon" data-d="-1" aria-label="Bulan sebelumnya">' + ic('back') + '</button><b>' + BULAN[CAL.m] + ' ' + CAL.y + '</b><button class="ibtn" data-act="cmon" data-d="1" aria-label="Bulan berikutnya">' + ic('next') + '</button></div><div class="cal">' + cells + '</div></div>' +
    '<div class="row" style="flex-wrap:wrap;gap:8px 14px;font-size:12px;font-weight:600;color:var(--ink2)">' + ['harian', 'syukur', 'refleksi', 'curhat'].map(function (k) { return '<span class="row" style="gap:6px"><i class="dot" style="background:' + TOPICS[k].dot + '"></i>' + TOPICS[k].name + '</span>'; }).join('') + '</div>' +
    '<div class="between"><h2 class="h2">' + longDate(selDate) + '</h2></div>' +
    (sel.length ? sel.map(function (e) { return entryCard(e, S.ui.hide); }).join('') : '<div class="card" style="display:flex;flex-direction:column;gap:10px"><span class="sub">Belum ada tulisan di hari ini.</span>' + (CAL.sel <= today ? '<button class="btn sm" data-act="cwrite" style="align-self:flex-start">Tulis untuk hari ini</button>' : '') + '</div>') +
    '</div>' + nav('calendar');
};
ACT.cday = function (el) { CAL.sel = el.dataset.k; render.keep = true; render(); };
ACT.cmon = function (el) { CAL.m += +el.dataset.d; if (CAL.m < 0) { CAL.m = 11; CAL.y--; } if (CAL.m > 11) { CAL.m = 0; CAL.y++; } render.keep = true; render(); };
ACT.cwrite = function () { var p = CAL.sel.split('-'), now = new Date(); var t = new Date(+p[0], +p[1] - 1, +p[2], now.getHours(), now.getMinutes()).getTime(); newEntry('harian', { created: Math.min(t, Date.now()) }); };

/* Kebiasaan */
var HB = { edit: false };
VIEWS.habits = function () {
  var k = dkey(Date.now()), todo = [], fin = [];
  S.habits.forEach(function (h) { ((h.log[k] || 0) >= h.goal ? fin : todo).push(h); });
  var total = S.habits.length, dc = fin.length, pct = total ? Math.round(dc / total * 100) : 0, C = 2 * Math.PI * 34;
  var week = ''; for (var i = 6; i >= 0; i--) {
    var d = new Date(); d.setDate(d.getDate() - i); var dk = dkey(d);
    var p = total ? S.habits.filter(function (h) { return (h.log[dk] || 0) >= h.goal; }).length / total : 0, sz = Math.round(p * 26);
    week += '<div style="display:flex;flex-direction:column;align-items:center;gap:4px"><span style="font-size:11px;font-weight:' + (i ? 600 : 800) + ';color:' + (i ? 'var(--muted)' : 'var(--accentInk)') + '">' + HARI[d.getDay()].charAt(0) + '</span><span role="img" aria-label="' + HARI[d.getDay()] + ': ' + Math.round(p * 100) + ' persen" style="width:34px;height:34px;border-radius:17px;border:' + (i ? '1px solid var(--line)' : '2px solid var(--accent)') + ';background:var(--card);display:flex;align-items:center;justify-content:center"><i style="width:' + sz + 'px;height:' + sz + 'px;border-radius:13px;background:' + (p === 1 ? 'var(--accent)' : 'var(--soft)') + '"></i></span></div>';
  }
  function streakOf(h) { var n = 0, d = new Date(); if ((h.log[dkey(d)] || 0) < h.goal) d.setDate(d.getDate() - 1); while ((h.log[dkey(d)] || 0) >= h.goal) { n++; d.setDate(d.getDate() - 1); } return n; }
  function row(h, isDone) {
    var c = HABIT_COLORS[h.color % HABIT_COLORS.length], v = h.log[k] || 0, cnt = h.goal > 1;
    var right = HB.edit ? '<button class="chk" style="border:0;background:#FBE3E6;color:#9F1D35" data-act="hdel" data-id="' + h.id + '" aria-label="Hapus ' + esc(h.name) + '">' + ic('trash', 18) + '</button>' :
      isDone ? '<button class="chk done" data-act="hundo" data-id="' + h.id + '" aria-label="Batalkan ' + esc(h.name) + '">' + ic('check', 20, 3) + '</button>' :
      '<button class="chk" data-act="htap" data-id="' + h.id + '" aria-label="' + (cnt ? 'Tambah satu, ' : 'Tandai selesai, ') + esc(h.name) + '">' + (cnt ? '+1' : '') + '</button>';
    var s = streakOf(h);
    return '<div class="habit"' + (isDone ? ' style="opacity:.85"' : '') + '><span class="hicon" style="background:' + c[0] + ';color:' + c[1] + '">' + ic(h.icon || 'check', 20) + '</span><span style="flex:1;display:flex;flex-direction:column;gap:3px;min-width:0"><b style="font-size:15px;' + (isDone ? 'text-decoration:line-through;text-decoration-color:var(--faint)' : '') + '">' + esc(h.name) + '</b><small class="sub" style="font-size:12px">' +
      (cnt ? v + ' dari ' + h.goal + ' ' + esc(h.unit) : (isDone ? 'Selesai hari ini' : 'Belum dilakukan hari ini')) + (s ? ' · ' + s + ' hari beruntun' : '') + '</small>' +
      (cnt && !isDone ? '<span class="bar" style="height:6px"><i style="width:' + Math.round(v / h.goal * 100) + '%"></i></span>' : '') + '</span>' + right + '</div>';
  }
  var cheer = !total ? 'Tambahkan kebiasaan pertamamu.' : dc === total ? 'Semua beres. Bangga sama kamu!' : (total - dc) === 1 ? 'Tinggal satu lagi, ayo selesaikan.' : 'Tinggal ' + (total - dc) + ' lagi. Pelan-pelan saja.';
  return '<div class="screen pad-nav"><div class="between" style="align-items:center"><div><h1 class="h1">Kebiasaan</h1><div class="sub">' + longDate(Date.now()) + '</div></div><div class="row" style="gap:8px">' +
    '<button class="ibtn box" data-act="go" data-to="events" aria-label="Acara penting">' + ic('clock') + '</button>' +
    '<button class="ibtn box" data-act="hedit" aria-pressed="' + HB.edit + '" aria-label="Atur kebiasaan" style="width:auto;padding:0 12px;font-size:13px;font-weight:700">' + (HB.edit ? 'Selesai' : 'Atur') + '</button></div></div>' +
    '<div style="display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px">' + week + '</div>' +
    '<div style="background:var(--soft2);border-radius:22px;padding:16px;display:flex;align-items:center;gap:16px;color:var(--onSoft)"><div class="ring"><svg width="84" height="84" viewBox="0 0 84 84" aria-hidden="true"><circle cx="42" cy="42" r="34" fill="none" stroke="var(--card)" stroke-width="10"/><circle cx="42" cy="42" r="34" fill="none" stroke="var(--accent)" stroke-width="10" stroke-linecap="round" stroke-dasharray="' + (C * (total ? dc / total : 0)).toFixed(1) + ' ' + C.toFixed(1) + '" transform="rotate(-90 42 42)"/></svg><b>' + pct + '%</b></div><div style="display:flex;flex-direction:column;gap:4px"><b style="font-size:20px">' + dc + ' dari ' + total + ' selesai</b><span style="font-size:13px;line-height:1.4">' + cheer + '</span></div></div>' +
    (todo.length ? '<div class="between"><h2 class="h2">Belum selesai</h2><span style="font-size:12px;font-weight:700;color:var(--accentInk)">' + todo.length + ' lagi</span></div>' + todo.map(function (h) { return row(h, false); }).join('') : '') +
    (fin.length ? '<div class="between"><h2 class="h2">Sudah selesai</h2><span class="sub" style="font-size:12px">ketuk untuk batal</span></div>' + fin.map(function (h) { return row(h, true); }).join('') : '') +
    '<button class="btn dash" data-act="hadd">' + ic('plus', 18) + 'Tambah kebiasaan</button></div>' + nav('habits');
};
function habit(id) { for (var i = 0; i < S.habits.length; i++) if (S.habits[i].id === id) return S.habits[i]; }
ACT.htap = function (el) { var h = habit(el.dataset.id), k = dkey(Date.now()); h.log[k] = (h.log[k] || 0) + 1; save(); render.keep = true; render(); if (h.log[k] >= h.goal) toast(h.name + ' selesai!'); };
ACT.hundo = function (el) { var h = habit(el.dataset.id), k = dkey(Date.now()); h.log[k] = Math.max(0, h.goal - 1); if (!h.log[k]) delete h.log[k]; save(); render.keep = true; render(); };
ACT.hedit = function () { HB.edit = !HB.edit; render.keep = true; render(); };
ACT.hdel = function (el) { var h = habit(el.dataset.id); confirmBox('Hapus kebiasaan?', '“' + h.name + '” dan riwayatnya akan dihapus.', 'Hapus', function () { S.habits = S.habits.filter(function (x) { return x !== h; }); save(); render.keep = true; render(); }); };
ACT.hadd = function () {
  var icons = ['water', 'book', 'flame', 'clock', 'heart', 'pen', 'star', 'check'];
  openModal('<h2 class="h2">Kebiasaan baru</h2><div class="field"><label for="h-name">Nama kebiasaan</label><input id="h-name" class="input" placeholder="mis. Jalan kaki 5.000 langkah" maxlength="40"></div>' +
    '<div class="grid2"><div class="field"><label for="h-goal">Target per hari</label><input id="h-goal" class="input" type="number" min="1" max="50" value="1"></div><div class="field"><label for="h-unit">Satuan (opsional)</label><input id="h-unit" class="input" placeholder="gelas, halaman…" maxlength="12"></div></div>' +
    '<div class="field"><label>Ikon</label><div class="row" style="flex-wrap:wrap;gap:8px" role="radiogroup" aria-label="Ikon">' + icons.map(function (n, i) { return '<button class="ibtn box hic' + (i ? '' : ' on') + '" role="radio" aria-checked="' + (i === 0) + '" data-act="hic" data-v="' + n + '" style="' + (i ? '' : 'background:var(--soft2);border:2px solid var(--accent)') + '">' + ic(n) + '</button>'; }).join('') + '</div></div>' +
    '<button class="btn" data-act="hsave">Simpan kebiasaan</button>');
  ACT.hic.v = 'water';
};
ACT.hic = function (el) { ACT.hic.v = el.dataset.v; document.querySelectorAll('.hic').forEach(function (b) { var on = b === el; b.setAttribute('aria-checked', on); b.style.background = on ? 'var(--soft2)' : ''; b.style.border = on ? '2px solid var(--accent)' : ''; }); };
ACT.hsave = function () {
  var name = document.getElementById('h-name').value.trim(); if (!name) { toast('Isi nama kebiasaan'); return; }
  var goal = Math.max(1, Math.min(50, parseInt(document.getElementById('h-goal').value, 10) || 1));
  S.habits.push({ id: uid(), name: name, goal: goal, unit: document.getElementById('h-unit').value.trim(), icon: ACT.hic.v || 'check', color: S.habits.length % HABIT_COLORS.length, log: {} });
  save(); closeModal(); render(); toast('Kebiasaan ditambahkan');
};

/* Acara & countdown */
function upcoming() { return S.events.filter(function (e) { return e.at > Date.now(); }).sort(function (a, b) { return a.at - b.at; }); }
function split(ms) { ms = Math.max(0, ms); var s = Math.floor(ms / 1000); return [Math.floor(s / 86400), Math.floor(s % 86400 / 3600), Math.floor(s % 3600 / 60), s % 60]; }
function cdHTML(at, id) { var p = split(at - Date.now()); return '<div class="cd" role="timer" id="' + id + '">' + [[p[0], 'hari'], [pad(p[1]), 'jam'], [pad(p[2]), 'menit'], [pad(p[3]), 'detik']].map(function (x) { return '<span><b>' + x[0] + '</b>' + x[1] + '</span>'; }).join('') + '</div>'; }
function tickCd(at, id) { tickers.push(setInterval(function () { var el = document.getElementById(id); if (!el) return; var p = split(at - Date.now()); var b = el.querySelectorAll('b'); b[0].textContent = p[0]; b[1].textContent = pad(p[1]); b[2].textContent = pad(p[2]); b[3].textContent = pad(p[3]); }, 1000)); }
function evColor(e) { return EVENT_CATS[e.cat] || EVENT_CATS.Perayaan; }
VIEWS.events = function () {
  var up = upcoming(), past = S.events.filter(function (e) { return e.at <= Date.now(); }).sort(function (a, b) { return b.at - a.at; });
  var first = up[0], rest = up.slice(1);
  var head = '';
  if (first) { var c = evColor(first); head = '<button data-act="go" data-to="event/' + first.id + '" style="background:' + c[0] + ';color:' + c[1] + ';border-radius:24px;padding:18px;display:flex;flex-direction:column;gap:14px;text-align:left"><span style="font-size:11px;font-weight:800;letter-spacing:.08em;text-transform:uppercase">Paling dekat</span><span style="font-family:var(--serif);font-size:26px;font-weight:500;line-height:1.1">' + esc(first.name) + '</span><span style="font-size:13px;font-weight:600">' + longDate(first.at) + ' · ' + hhmm(first.at) + '</span>' + cdHTML(first.at, 'cd-first') + '</button>'; }
  function row(e, isPast) {
    var c = evColor(e), d = new Date(e.at), left = daysBetween(Date.now(), e.at);
    var prog = Math.min(100, Math.max(0, Math.round((Date.now() - e.created) / (e.at - e.created) * 100)));
    return '<button data-act="go" data-to="event/' + e.id + '" class="card row" style="text-align:left;gap:12px' + (isPast ? ';opacity:.7' : '') + '"><span style="width:52px;height:52px;border-radius:14px;background:' + c[0] + ';color:' + c[1] + ';display:flex;flex-direction:column;align-items:center;justify-content:center;flex-shrink:0"><b style="font-size:20px;line-height:1">' + d.getDate() + '</b><small style="font-size:11px;font-weight:700">' + BL[d.getMonth()] + '</small></span><span style="flex:1;display:flex;flex-direction:column;gap:5px;min-width:0"><b style="font-size:15px">' + esc(e.name) + '</b>' + (isPast ? '<small class="sub">Sudah lewat</small>' : '<span class="bar" style="height:6px"><i style="width:' + prog + '%;background:' + c[1] + '"></i></span>') + '</span>' + (isPast ? '' : '<span style="display:flex;flex-direction:column;align-items:flex-end"><b style="font-size:20px;color:var(--accentInk);line-height:1">' + left + '</b><small class="sub" style="font-size:11px">hari lagi</small></span>') + '</button>';
  }
  return topbar('Acara Penting', '<button class="ibtn" data-act="eadd" aria-label="Tambah acara" style="background:var(--accent);color:var(--onAccent)">' + ic('plus', 20, 2.4) + '</button>') +
    '<div class="screen">' + (head || '<div class="empty">Belum ada acara.<br>Tambahkan ulang tahun, liburan, atau hari penting lain untuk dihitung mundur.</div>') +
    (rest.length ? '<h2 class="h2">Akan datang</h2>' + rest.map(function (e) { return row(e, false); }).join('') : '') +
    (past.length ? '<h2 class="h2">Sudah lewat</h2>' + past.slice(0, 10).map(function (e) { return row(e, true); }).join('') : '') +
    '<button class="btn dash" data-act="eadd">' + ic('plus', 18) + 'Tambah acara</button></div>';
};
AFTER.events = function () { var f = upcoming()[0]; if (f) tickCd(f.at, 'cd-first'); };
function eventById(id) { for (var i = 0; i < S.events.length; i++) if (S.events[i].id === id) return S.events[i]; }
VIEWS.event = function (id) {
  var e = eventById(id); if (!e) return VIEWS.events();
  var c = evColor(e), prog = Math.min(100, Math.max(0, Math.round((Date.now() - e.created) / (e.at - e.created) * 100))), past = e.at <= Date.now();
  var nd = e.prep.filter(function (p) { return p.done; }).length;
  return '<div style="background:' + c[0] + ';color:' + c[1] + ';padding:12px 16px 18px;border-radius:0 0 28px 28px;flex-shrink:0;display:flex;flex-direction:column;gap:10px">' +
    '<div class="between" style="align-items:center"><button class="ibtn" data-act="back" aria-label="Kembali" style="background:rgba(255,255,255,.7);color:inherit">' + ic('back', 22) + '</button><span style="font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase">' + esc(e.cat) + '</span><button class="ibtn" data-act="edel" data-id="' + e.id + '" aria-label="Hapus acara" style="background:rgba(255,255,255,.7);color:inherit">' + ic('trash', 18) + '</button></div>' +
    '<h1 style="margin:4px 0 0;font-family:var(--serif);font-weight:500;font-size:30px;line-height:1.1;text-align:center">' + esc(e.name) + '</h1><div style="text-align:center;font-size:13px;font-weight:600">' + longDate(e.at) + ' · ' + hhmm(e.at) + '</div>' +
    (past ? '<div style="text-align:center;font-weight:800">Hari ini sudah lewat. Semoga berkesan!</div>' : cdHTML(e.at, 'cd-ev')) + '</div>' +
    '<div class="screen">' +
    '<div style="display:flex;flex-direction:column;gap:6px"><div class="between sub" style="font-size:12px"><span>Menuju hari H</span><b style="color:var(--accentInk)">' + prog + '%</b></div><span class="bar" style="height:10px"><i style="width:' + prog + '%"></i></span></div>' +
    '<div class="list"><div class="between" style="padding:10px 0"><h2 class="h2" style="font-size:15px">Persiapan</h2><span class="sub" style="font-size:12px">' + nd + ' dari ' + e.prep.length + ' beres</span></div>' +
    e.prep.map(function (p, i) { return '<button class="li" role="checkbox" aria-checked="' + !!p.done + '" data-act="eprep" data-i="' + i + '" style="min-height:48px"><span style="width:24px;height:24px;border-radius:8px;flex-shrink:0;display:flex;align-items:center;justify-content:center;' + (p.done ? 'background:var(--accent);color:var(--onAccent)' : 'border:2px solid var(--faint)') + '">' + (p.done ? ic('check', 14, 3.2) : '') + '</span><span class="tx"><b style="' + (p.done ? 'text-decoration:line-through;color:var(--muted)' : '') + '">' + esc(p.t) + '</b></span></button>'; }).join('') +
    '<div class="row" style="padding:10px 0"><input class="input" id="prep-in" placeholder="Tambah persiapan…" maxlength="60" style="height:44px" aria-label="Tambah persiapan"><button class="ibtn" data-act="eprepadd" aria-label="Tambah" style="background:var(--accent);color:var(--onAccent)">' + ic('plus', 20, 2.4) + '</button></div></div>' +
    '<button class="btn dash" data-act="new" data-topic="harian">' + ic('pen', 18) + 'Tulis jurnal untuk acara ini</button></div>';
};
AFTER.event = function (id) { var e = eventById(id); if (e && e.at > Date.now()) tickCd(e.at, 'cd-ev'); };
ACT.eprep = function (el) { var e = eventById(route().id); var p = e.prep[+el.dataset.i]; p.done = !p.done; save(); render.keep = true; render(); };
ACT.eprepadd = function () { var i = document.getElementById('prep-in'), v = i.value.trim(); if (!v) return; eventById(route().id).prep.push({ t: v, done: false }); save(); render.keep = true; render(); };
ACT.edel = function (el) { var e = eventById(el.dataset.id); confirmBox('Hapus acara?', '“' + e.name + '” akan dihapus dari daftar.', 'Hapus', function () { S.events = S.events.filter(function (x) { return x !== e; }); save(); go('events'); }); };
ACT.eadd = function () {
  openModal('<h2 class="h2">Acara baru</h2><div class="field"><label for="e-name">Nama acara</label><input id="e-name" class="input" placeholder="mis. Ulang tahun Ibu" maxlength="40"></div>' +
    '<div class="grid2"><div class="field"><label for="e-date">Tanggal</label><input id="e-date" class="input" type="date" min="' + dkey(Date.now()) + '"></div><div class="field"><label for="e-time">Jam</label><input id="e-time" class="input" type="time" value="09:00"></div></div>' +
    '<div class="field"><label for="e-cat">Jenis</label><select id="e-cat" class="input">' + Object.keys(EVENT_CATS).map(function (k) { return '<option>' + k + '</option>'; }).join('') + '</select></div>' +
    '<button class="btn" data-act="esave">Simpan acara</button>');
};
ACT.esave = function () {
  var name = document.getElementById('e-name').value.trim(), d = document.getElementById('e-date').value, t = document.getElementById('e-time').value || '09:00';
  if (!name || !d) { toast('Isi nama dan tanggal acara'); return; }
  var p = d.split('-'), q = t.split(':'); var at = new Date(+p[0], +p[1] - 1, +p[2], +q[0], +q[1]).getTime();
  if (at <= Date.now()) { toast('Pilih waktu yang belum lewat'); return; }
  S.events.push({ id: uid(), name: name, at: at, cat: document.getElementById('e-cat').value, created: Date.now(), prep: [] });
  save(); closeModal(); render(); toast('Acara ditambahkan');
};

/* Analitik */
var ST = { p: 1 };
var STOP = 'yang dan di ke dari aku saya ini itu dengan untuk tapi juga sudah ada tidak akan lebih karena jadi bisa sangat lagi saja pada dalam kamu apa mau masih sama seperti kalau atau sekali banget aja nya pun lalu terus agar supaya kami kita mereka dia ia hari tadi hanya belum sedang oleh bahwa jika maka namun tetap harus ya iya gak nggak tak kok sih deh dong kan biar buat bagi para saat ketika setelah sebelum sampai semua sesuatu begitu begini sini situ sana mana siapa bagaimana kenapa mengapa yg dgn utk tdk sdh'.split(' ');
VIEWS.stats = function () {
  var span = [7, 30, 0][ST.p], from = span ? startOfDay(Date.now()) - (span - 1) * 86400000 : 0;
  var es = published().filter(function (e) { return e.created >= from; });
  var tw = 0, days = {}, moods = [0, 0, 0, 0, 0], hours = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], topics = {}, freq = {};
  es.forEach(function (e) {
    tw += words(e.body); days[dkey(e.created)] = 1; if (e.mood != null) moods[e.mood]++;
    hours[Math.floor(new Date(e.created).getHours() / 2)]++; topics[e.topic] = (topics[e.topic] || 0) + 1;
    if (e.lock === 'none') (e.title + ' ' + e.body).toLowerCase().replace(/[^a-zÀ-ɏ\s-]/g, ' ').split(/\s+/).forEach(function (w) { if (w.length >= 3 && STOP.indexOf(w) < 0) freq[w] = (freq[w] || 0) + 1; });
  });
  var nd = Object.keys(days).length, totalDays = span || (es.length ? daysBetween(Math.min.apply(null, es.map(function (e) { return e.created; })), Date.now()) + 1 : 0);
  var mm = Math.max.apply(null, moods), topMood = mm ? MOODS[moods.indexOf(mm)] : '–';
  var hm = Math.max.apply(null, hours), peak = hours.indexOf(hm);
  // mood line: last N days avg
  var N = span || 30, pts = [];
  for (var i = N - 1; i >= 0; i--) { var dk = dkey(Date.now() - i * 86400000); var ms = es.filter(function (e) { return dkey(e.created) === dk && e.mood != null; }); pts.push(ms.length ? ms.reduce(function (a, e) { return a + e.mood; }, 0) / ms.length : null); }
  var W = 300, H = 110, line = [], dots = '';
  pts.forEach(function (v, i) { if (v == null) return; var x = 30 + (N > 1 ? i * (W - 40) / (N - 1) : 0), y = 100 - v * 22; line.push(x.toFixed(1) + ',' + y.toFixed(1)); dots += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="3.5" fill="var(--card)" stroke="var(--accent)" stroke-width="2"/>'; });
  var tk = Object.keys(topics), tt = es.length || 1;
  var top = Object.keys(freq).sort(function (a, b) { return freq[b] - freq[a]; }).slice(0, 22), fmax = top.length ? freq[top[0]] : 1;
  var hcount = {}; S.habits.forEach(function (h) { hcount[h.name] = Object.keys(h.log).filter(function (k) { return new Date(k).getTime() >= from - 86400000 && h.log[k] >= h.goal; }).length; });
  var hk = Object.keys(hcount).sort(function (a, b) { return hcount[b] - hcount[a]; }).slice(0, 4), hmax = Math.max(1, hk.length ? hcount[hk[0]] : 1);
  function tile(l, v, s) { return '<div class="card" style="display:flex;flex-direction:column;gap:4px;padding:14px"><span class="sub" style="font-size:12px;font-weight:600">' + l + '</span><b style="font-size:24px;color:var(--accentInk);letter-spacing:-.02em">' + v + '</b><span class="sub" style="font-size:12px">' + s + '</span></div>'; }
  return topbar('Analitik') + '<div class="screen">' +
    '<div class="seg" role="radiogroup" aria-label="Periode">' + ['7 hari', '30 hari', 'Semua'].map(function (l, i) { return '<button role="radio" aria-checked="' + (ST.p === i) + '" class="' + (ST.p === i ? 'on' : '') + '" data-act="sp" data-v="' + i + '">' + l + '</button>'; }).join('') + '</div>' +
    (!es.length ? '<div class="empty">Belum ada tulisan di periode ini.<br>Analitik akan muncul setelah kamu mulai menulis.</div>' :
    '<div class="grid2">' + tile('Total kata ditulis', fmtNum(tw), es.length + ' tulisan') + tile('Hari aktif', nd + (totalDays ? ' / ' + totalDays : ''), 'hari menulis') + tile('Mood terbanyak', topMood, mm ? mm + ' kali' : 'belum ada data') + tile('Rata-rata', fmtNum(Math.round(tw / es.length)), 'kata per tulisan') + '</div>' +
    '<div class="card" style="display:flex;flex-direction:column;gap:8px"><h2 class="h2" style="font-size:14px">Grafik emosi</h2>' + (line.length ? '<svg viewBox="0 0 ' + W + ' ' + H + '" width="100%" role="img" aria-label="Grafik mood harian"><path d="M30 12H' + W + 'M30 56H' + W + 'M30 100H' + W + '" stroke="var(--line2)"/><text x="0" y="15" font-size="9" fill="var(--muted)">Bahagia</text><text x="0" y="103" font-size="9" fill="var(--muted)">Berat</text>' + (line.length > 1 ? '<polyline points="' + line.join(' ') + '" fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linejoin="round"/>' : '') + dots + '</svg>' : '<span class="sub">Pilih mood saat menulis agar grafik muncul.</span>') + '</div>' +
    '<div class="card" style="display:flex;flex-direction:column;gap:8px"><h2 class="h2" style="font-size:14px">Jam paling sering menulis</h2><div class="sub">Paling sering pukul <b style="color:var(--accentInk)">' + pad(peak * 2) + '.00–' + pad(peak * 2 + 2) + '.00</b></div><div style="display:flex;align-items:flex-end;gap:4px;height:64px" role="img" aria-label="Jumlah tulisan per dua jam">' + hours.map(function (v) { return '<i style="flex:1;border-radius:5px;height:' + Math.max(4, Math.round(v / (hm || 1) * 64)) + 'px;background:' + (v === hm && v ? 'var(--accent)' : v ? 'var(--soft)' : 'var(--line)') + '"></i>'; }).join('') + '</div><div class="between sub" style="font-size:11px"><span>00.00</span><span>06.00</span><span>12.00</span><span>18.00</span><span>24.00</span></div></div>' +
    '<div class="card" style="display:flex;flex-direction:column;gap:10px"><h2 class="h2" style="font-size:14px">Tema tulisan</h2><div style="display:flex;gap:3px;height:12px">' + tk.map(function (k) { return '<i style="flex:' + topics[k] + ';border-radius:6px;background:' + (TOPICS[k] || TOPICS.harian).dot + '"></i>'; }).join('') + '</div><div class="row" style="flex-wrap:wrap;gap:6px 14px;font-size:12px;color:var(--ink2)">' + tk.map(function (k) { return '<span class="row" style="gap:6px"><i class="dot" style="background:' + (TOPICS[k] || TOPICS.harian).dot + '"></i>' + (TOPICS[k] || TOPICS.harian).name + ' ' + Math.round(topics[k] / tt * 100) + '%</span>'; }).join('') + '</div></div>' +
    (hk.length ? '<div class="card" style="display:flex;flex-direction:column;gap:10px"><h2 class="h2" style="font-size:14px">Aktivitas favorit</h2>' + hk.map(function (n) { return '<div class="row"><span style="width:120px;font-size:13px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + esc(n) + '</span><span class="bar" style="flex:1;height:10px"><i style="width:' + Math.round(hcount[n] / hmax * 100) + '%"></i></span><b style="width:26px;text-align:right;font-size:13px">' + hcount[n] + '</b></div>'; }).join('') + '<span class="sub" style="font-size:12px">Jumlah hari kebiasaan selesai</span></div>' : '') +
    '<div class="card" style="display:flex;flex-direction:column;gap:8px"><h2 class="h2" style="font-size:14px">Word cloud</h2>' + (top.length ? '<div class="wc">' + top.map(function (w, i) { var sz = 13 + Math.round(freq[w] / fmax * 20); return '<span style="font-size:' + sz + 'px;font-weight:' + (sz > 24 ? 800 : sz > 18 ? 700 : 500) + ';font-family:' + (i % 3 ? 'var(--sans)' : 'var(--serif)') + ';color:' + ['var(--accentInk)', 'var(--ink)', 'var(--m4)', 'var(--ink2)', 'var(--muted)'][i % 5] + '" title="' + freq[w] + ' kali">' + esc(w) + '</span>'; }).join('') + '</div>' : '<span class="sub">Belum cukup kata.</span>') + '</div>') +
    '</div>';
};
ACT.sp = function (el) { ST.p = +el.dataset.v; render.keep = true; render(); };

/* Template */
var TP = { cat: 'Semua' };
VIEWS.templates = function () {
  var cats = ['Semua', 'Harian', 'Perasaan', 'Tujuan', 'Kenangan'];
  var list = TEMPLATES.map(function (t, i) { return { t: t, i: i }; }).filter(function (o) { return TP.cat === 'Semua' || o.t.cat === TP.cat; });
  return '<div style="flex:1;min-height:0;display:flex;flex-direction:column;background:#F4ECDC;color:#3B2F22">' +
    '<div class="top"><button class="ibtn" data-act="back" aria-label="Kembali" style="color:#3B2F22">' + ic('back', 22) + '</button><span></span><span style="width:44px"></span></div>' +
    '<div style="padding:0 20px"><h1 style="margin:0;font-family:var(--vintage);font-weight:700;font-size:34px;line-height:1.05">Template Jurnal</h1><div style="font-family:var(--serif);font-style:italic;font-size:15px;color:#5A4A38">Sebelas buku, sebelas cara bercerita.</div></div>' +
    '<div class="chips" role="tablist" style="padding:12px 20px">' + cats.map(function (c) { var on = TP.cat === c; return '<button role="tab" aria-selected="' + on + '" data-act="tcat" data-v="' + c + '" style="height:36px;padding:0 12px;border-radius:18px;font-size:12px;font-weight:700;white-space:nowrap;flex-shrink:0;' + (on ? 'background:#2F5F63;color:#FBF6EC;border:1px solid #2F5F63' : 'color:#5A4A38;border:1px solid #CDBB98') + '">' + c + '</button>'; }).join('') + '</div>' +
    '<div class="screen" style="padding-top:4px"><div class="grid2" style="gap:18px 14px">' + list.map(function (o) {
      return '<button data-act="tuse" data-i="' + o.i + '" aria-label="Pakai template ' + o.t.name + '" style="display:flex;flex-direction:column;gap:8px;text-align:left;color:#3B2F22"><span class="cover"><img src="covers/' + o.t.img + '.jpg" alt="" loading="lazy"><span class="plate">' + o.t.name + '</span></span><span style="font-size:11px;font-weight:600;color:#6E5E48">' + o.t.cat + ' · ' + o.t.sec.length + ' bagian</span></button>';
    }).join('') + '</div></div></div>';
};
ACT.tcat = function (el) { TP.cat = el.dataset.v; render.keep = true; render(); };
ACT.tuse = function (el) {
  var t = TEMPLATES[+el.dataset.i];
  var body = t.sec.map(function (s) { return '◆ ' + s + '\n\n'; }).join('\n');
  newEntry('template', { title: t.name + ' · ' + shortDate(Date.now()), body: body, tpl: t.name });
};

/* Profil & pengaturan */
VIEWS.profile = function () {
  var st = S.settings, n = published().length, tw = published().reduce(function (a, e) { return a + words(e.body); }, 0);
  var sw = Object.keys(THEMES).map(function (k) { var t = THEMES[k]; return '<button class="swatch' + (st.theme === k ? ' on' : '') + '" role="radio" aria-checked="' + (st.theme === k) + '" data-act="theme" data-v="' + k + '"><span style="background:' + t.bg + '"><i style="background:' + t.soft + '"></i><em style="background:' + t.accent + '"></em></span>' + k + '</button>'; }).join('');
  function li(icn, bg, fg, title, sub, right, act, extra) { return '<' + (act ? 'button' : 'div') + ' class="li"' + (act ? ' data-act="' + act + '"' : '') + (extra || '') + '><span class="ic" style="background:' + bg + ';color:' + fg + '">' + ic(icn, 16) + '</span><span class="tx"><b>' + title + '</b><small>' + sub + '</small></span>' + (right || '') + '</' + (act ? 'button' : 'div') + '>'; }
  var chev = ic('next', 18);
  return '<div class="screen pad-nav">' +
    '<div class="row" style="gap:14px"><div aria-hidden="true" style="width:64px;height:64px;border-radius:32px;background:var(--soft);color:var(--onSoft);display:flex;align-items:center;justify-content:center;font-size:26px;font-weight:800;flex-shrink:0">' + esc((st.name || 'N').charAt(0).toUpperCase()) + '</div><div style="flex:1;min-width:0"><h1 class="h1" style="font-size:24px">' + esc(st.name || 'Namamu') + '</h1><div class="sub">' + n + ' tulisan · ' + fmtNum(tw) + ' kata · ' + streak() + ' hari beruntun</div></div><button class="ibtn box" data-act="rename" aria-label="Ubah nama">' + ic('pen', 18) + '</button></div>' +
    '<div class="list">' + li('chart', '#DCEFFC', '#1E5A85', 'Analitik', 'Kata, hari aktif, mood, word cloud', chev, 'go', ' data-to="stats"') + li('clock', '#FDE3D3', '#8A4220', 'Acara penting', 'Hitung mundur hari spesial', chev, 'go', ' data-to="events"') + li('book', '#F3E9D2', '#6E5112', 'Template jurnal', '11 template bergaya buku antik', chev, 'go', ' data-to="templates"') + '</div>' +
    '<h2 class="h2">Tampilan</h2><div class="card"><div style="font-size:14px;font-weight:700">Tema warna</div><div class="swatches" role="radiogroup" aria-label="Tema warna">' + sw + '</div>' +
    '<div style="font-size:14px;font-weight:700;margin-top:6px">Jenis huruf tulisan</div><div class="seg" style="margin-top:8px" role="radiogroup">' + [['serif', 'Serif'], ['sans', 'Sans'], ['hand', 'Tulisan tangan']].map(function (f) { return '<button role="radio" aria-checked="' + (st.font === f[0]) + '" class="' + (st.font === f[0] ? 'on' : '') + '" data-act="setfont" data-v="' + f[0] + '">' + f[1] + '</button>'; }).join('') + '</div>' +
    '<div class="between" style="margin-top:14px"><label for="fs" style="font-size:14px;font-weight:700">Ukuran tulisan</label><b id="fs-v" style="font-size:13px;color:var(--accentInk)">' + st.size + '</b></div><input id="fs" type="range" min="14" max="26" step="1" value="' + st.size + '" data-in="fs" style="width:100%;accent-color:var(--accent);height:32px">' +
    '<div style="font-family:var(--serif);font-size:var(--fs);line-height:1.6;color:var(--ink2)">Contoh: Siangnya hujan deras, dan aku duduk dekat jendela sambil membaca.</div></div>' +
    '<h2 class="h2">Privasi</h2><div class="list">' +
      li('lock', '#E6E0FA', '#55409A', 'PIN diary', st.pin ? 'Aktif · untuk tulisan tersegel' : 'Belum diatur', '<span class="sub" style="font-weight:700;color:var(--accentInk)">' + (st.pin ? 'Ubah' : 'Atur') + '</span>', 'pin') +
      (st.pin ? li('unlock', '#FBE3E6', '#9F1D35', 'Hapus PIN', 'Tulisan tersegel jadi terbuka', '', 'pinoff') : '') +
      li('eyeoff', '#D5F2E6', '#1F6B4F', 'Mode tersembunyi', 'Samarkan isi tulisan di Jurnal', '<span class="sw' + (S.ui.hide ? ' on' : '') + '" role="switch" aria-checked="' + S.ui.hide + '"><i></i></span>', 'hide2') + '</div>' +
    '<h2 class="h2">Cadangan</h2><div class="list">' + li('download', '#DCEFFC', '#1E5A85', 'Ekspor cadangan', 'Simpan semua data sebagai teks', chev, 'export') + li('upload', '#FDE3D3', '#8A4220', 'Pulihkan cadangan', 'Tempel teks cadangan', chev, 'import') + '</div>' +
    '<h2 class="h2">Tentang</h2><div class="list">' +
      li('download', hasUpdate() ? 'var(--accent)' : '#DCEFFC', hasUpdate() ? 'var(--onAccent)' : '#1E5A85', hasUpdate() ? 'Pembaruan tersedia: ' + esc(UPD.latest.tag) : 'Periksa pembaruan', UPD.checking ? 'Memeriksa…' : hasUpdate() ? 'Ketuk untuk melihat dan mengunduh' : (S.ui.lastCheck ? 'Terakhir dicek ' + shortDate(S.ui.lastCheck) + ' ' + hhmm(S.ui.lastCheck) : 'Cek versi terbaru di GitHub'), hasUpdate() ? '<span class="tag" style="background:var(--accent);color:var(--onAccent)">Baru</span>' : chev, hasUpdate() ? 'upd' : 'updcheck') +
      li('star', '#FDE3D3', '#8A4220', 'Apa yang baru', 'Perubahan di versi ini', chev, 'whatsnew') +
      li('info', '#E6E0FA', '#55409A', 'Versi aplikasi', 'NYRA v' + esc(appVersion()), '', '') + '</div>' +
    '<div class="sub" style="text-align:center;font-size:12px;padding-top:6px">NYRA v' + esc(appVersion()) + ' · Semua data tersimpan hanya di HP ini.</div>' +
    '</div>' + nav('profile');
};
ACT.theme = function (el) { S.settings.theme = el.dataset.v; save(); applyTheme(); render.keep = true; render(); };
ACT.setfont = function (el) { S.settings.font = el.dataset.v; save(); render.keep = true; render(); };
ACT.hide2 = function () { S.ui.hide = !S.ui.hide; save(); render.keep = true; render(); };
ACT.rename = function () { openModal('<h2 class="h2">Namamu</h2><input id="nm" class="input" maxlength="24" value="' + esc(S.settings.name) + '" placeholder="Nama panggilan"><button class="btn" data-act="rsave">Simpan</button>'); setTimeout(function () { var i = document.getElementById('nm'); if (i) i.focus(); }, 200); };
ACT.rsave = function () { S.settings.name = document.getElementById('nm').value.trim(); save(); closeModal(); render(); };
ACT.pin = function () {
  if (S.settings.pin) askPin('Ubah PIN', 'Masukkan PIN lama', function () { setPinFlow(function () { render(); toast('PIN diubah'); }); });
  else setPinFlow(function () { render(); toast('PIN diatur'); });
};
ACT.pinoff = function () { askPin('Hapus PIN', 'Masukkan PIN untuk konfirmasi', function () { S.settings.pin = null; S.entries.forEach(function (e) { if (e.lock === 'pin') e.lock = 'none'; }); save(); render(); toast('PIN dihapus'); }); };
ACT.export = function () {
  var data = JSON.stringify(S);
  try { if (window.NyraAndroid && NyraAndroid.share) { NyraAndroid.share('Cadangan NYRA ' + dkey(Date.now()), data); return; } } catch (e) {}
  openModal('<h2 class="h2">Ekspor cadangan</h2><p class="sub" style="margin:0">Salin semua teks di bawah, lalu simpan di tempat aman (misalnya catatan atau email ke dirimu sendiri).</p><textarea class="input" rows="8" readonly id="exp">' + esc(data) + '</textarea><button class="btn" data-act="copyexp">Salin</button>');
};
ACT.copyexp = function () { var t = document.getElementById('exp'); t.select(); try { document.execCommand('copy'); toast('Tersalin'); } catch (e) { toast('Salin manual dengan menekan lama'); } };
ACT.import = function () { openModal('<h2 class="h2">Pulihkan cadangan</h2><p class="sub" style="margin:0">Tempel teks cadangan NYRA. Data di HP ini akan diganti.</p><textarea class="input" rows="8" id="imp" placeholder="{&quot;v&quot;:1, …}"></textarea><button class="btn" data-act="doimport">Pulihkan</button>'); };
ACT.doimport = function () {
  try { var d = JSON.parse(document.getElementById('imp').value); if (!d || d.v !== 1 || !d.entries) throw 0; S = d; S.ui = S.ui || { hide: false }; save(true); applyTheme(); closeModal(); go('home'); toast('Cadangan dipulihkan'); }
  catch (e) { toast('Teks cadangan tidak valid'); }
};

/* ---------- Modal, PIN, konfirmasi ---------- */
var modal = document.getElementById('modal');
function openModal(html) { modal.innerHTML = '<div class="backdrop" data-act="mclose"></div><div class="sheet" role="dialog" aria-modal="true">' + html + '</div>'; modal.classList.add('open'); }
function closeModal() { modal.classList.remove('open'); modal.innerHTML = ''; }
ACT.mclose = closeModal;
function confirmBox(title, msg, okLabel, ok) {
  openModal('<h2 class="h2">' + esc(title) + '</h2><p class="sub" style="margin:0">' + esc(msg) + '</p><div class="grid2"><button class="btn ghost" data-act="mclose">Batal</button><button class="btn danger" data-act="cok">' + esc(okLabel) + '</button></div>');
  ACT.cok = function () { closeModal(); ok(); };
}
var PIN = { v: '', cb: null, check: null };
function pinUI(title, sub) {
  var keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', 'del'];
  openModal('<div style="display:flex;flex-direction:column;align-items:center;gap:8px;padding-top:6px"><span style="width:72px;height:72px;border-radius:36px;background:var(--soft2);color:var(--accentInk);display:flex;align-items:center;justify-content:center">' + ic('lock', 32, 1.8) + '</span><h2 style="margin:8px 0 0;font-family:var(--serif);font-weight:500;font-size:24px;text-align:center">' + esc(title) + '</h2><div class="sub" id="pin-sub">' + esc(sub) + '</div></div>' +
    '<div class="pins" id="pins" role="status" aria-label="PIN">' + '<i></i><i></i><i></i><i></i></div>' +
    '<div class="pinpad">' + keys.map(function (k) { return k === '' ? '<span></span>' : '<button data-act="pk" data-k="' + k + '" aria-label="' + (k === 'del' ? 'Hapus' : 'Angka ' + k) + '"' + (k === 'del' ? ' style="background:transparent"' : '') + '>' + (k === 'del' ? ic('del', 24) : k) + '</button>'; }).join('') + '</div>');
  PIN.v = '';
}
function paintPins() { var p = document.querySelectorAll('#pins i'); for (var i = 0; i < 4; i++) p[i].className = i < PIN.v.length ? 'f' : ''; }
ACT.pk = function (el) {
  var k = el.dataset.k;
  if (k === 'del') PIN.v = PIN.v.slice(0, -1); else if (PIN.v.length < 4) PIN.v += k;
  paintPins();
  if (PIN.v.length === 4) setTimeout(function () { var v = PIN.v; PIN.v = ''; if (PIN.check(v)) { var cb = PIN.cb; closeModal(); cb(v); } else { var p = document.getElementById('pins'); if (p) { p.classList.remove('shake'); void p.offsetWidth; p.classList.add('shake'); } paintPins(); } }, 180);
};
function askPin(title, sub, cb) { PIN.cb = cb; PIN.check = function (v) { var ok = hashPin(v) === S.settings.pin; if (!ok) { var s = document.getElementById('pin-sub'); if (s) s.textContent = 'PIN salah, coba lagi'; } return ok; }; pinUI(title, sub); }
function setPinFlow(cb) {
  var first = null;
  PIN.cb = function step(v) {
    if (first === null) { first = v; PIN.cb = step; pinUI('Ulangi PIN', 'Masukkan PIN yang sama sekali lagi'); PIN.check = function (x) { var ok = x === first; if (!ok) { var s = document.getElementById('pin-sub'); if (s) s.textContent = 'PIN tidak sama, coba lagi'; } return ok; }; return; }
    S.settings.pin = hashPin(v); save(true); cb();
  };
  PIN.check = function () { return true; };
  pinUI('Buat PIN', 'Pilih 4 angka yang mudah kamu ingat');
}

/* ---------- Event delegation ---------- */
ACT.go = function (el) { go(el.dataset.to); };
ACT.back = function () { if (!window.nyraBack()) go('home'); };
document.addEventListener('click', function (ev) {
  var el = ev.target.closest('[data-act]'); if (!el) return;
  var f = ACT[el.dataset.act]; if (f) { ev.preventDefault(); f(el, ev); }
});
document.addEventListener('input', function (ev) {
  var el = ev.target, k = el.dataset && el.dataset.in; if (!k) return;
  if ((k === 'title' || k === 'body') && ED) { ED[k] = el.value; touchEd(); }
  else if (k === 'jq') { J.q = el.value; var pos = el.selectionStart; render.keep = true; render(); var i = app.querySelector('[data-in=jq]'); if (i) { i.focus(); try { i.setSelectionRange(pos, pos); } catch (e) {} } }
  else if (k === 'fs') { S.settings.size = +el.value; document.getElementById('fs-v').textContent = el.value; applyTheme(); save(); }
});
document.addEventListener('keydown', function (ev) { if (ev.key === 'Enter' && ev.target.id === 'prep-in') ACT.eprepadd(); });
document.addEventListener('visibilitychange', function () { if (document.hidden) save(true); });

/* ---------- Mulai ---------- */
ACT_LATE.forEach(function (f) { f(); });
S = load();
S.ui = S.ui || { hide: !!S.settings.hide };
applyTheme();
if (!location.hash) history.replaceState(null, '', '#home');
if (S.ui.latest) UPD.latest = S.ui.latest;
render();
var curV = appVersion();
if (S.ui.seenVer && S.ui.seenVer !== curV) setTimeout(function () { ACT.whatsnew(); }, 1600);
S.ui.seenVer = curV; save();
if (!S.ui.lastCheck || Date.now() - S.ui.lastCheck > 6 * 3600000) setTimeout(function () { checkUpdate(false); }, 2500);
setTimeout(function () { var s = document.getElementById('splash'); if (s) { s.classList.add('hide'); setTimeout(function () { s.remove(); }, 450); } }, 1300);
window.__nyra = { get state() { return S; }, render: render, go: go };
})();
