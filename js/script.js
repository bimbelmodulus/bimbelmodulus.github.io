'use strict';
/* ===== KONFIGURASI: isi tiga nilai ini saja ===== */
const SITE_CONFIG = {
  whatsappNumber: "628952076542",   // format 62812xxxxxxx (tanpa +, spasi, atau 0 di depan)
  instagramURL: "https://www.instagram.com/bimbelmodulus?obrf=MXE0YW92ZXByYWE2Zg==",        // https://www.instagram.com/akun_resmi/
  registrationFormURL: "https://docs.google.com/forms/d/e/1FAIpQLSciAXkZ0ISlTlY7XY7CUmUQI7Go0X9hDDXo9GEvqiDOh15HEg/viewform" // https://forms.gle/...
};

/* ===== DATA KONTEN ===== */
const PROGRAMS = [
  ["SD","Matematika SD","Penguatan dasar berhitung dan pemahaman konsep matematika siswa SD.","Membangun fondasi matematika yang kuat."],
  ["SMP","Matematika SMP","Pendampingan materi matematika jenjang SMP.","Memahami konsep dan terbiasa mengerjakan soal."],
  ["SMA","Matematika SMA","Pendampingan materi matematika jenjang SMA.","Memahami konsep dan terbiasa mengerjakan soal."],
  ["TKA","Persiapan TKA","Persiapan menghadapi Tes Kemampuan Akademik.","Mengenal bentuk soal dan berlatih terarah."],
  ["UT","Persiapan UTBK","Persiapan menghadapi UTBK.","Berlatih soal sesuai target ujian."],
  ["PM","Penalaran Matematika","Melatih kemampuan bernalar dan memecahkan masalah.","Berpikir logis dalam menyelesaikan soal."],
  ["PK","Pengetahuan Kuantitatif","Latihan materi kuantitatif untuk keperluan ujian.","Terbiasa dengan soal kuantitatif."],
  ["+","Persiapan Ujian Lainnya","Program persiapan ujian lain, dengan konfirmasi terlebih dahulu.","Sesuai kebutuhan, hubungi kami."]
];
const GALLERY_CATEGORIES = ["Kegiatan Belajar","Aktivitas Pengajar","Dokumentasi Program","Kegiatan Kelompok"];
/* Path relatif terhadap index.html. Hanya tambahkan foto yang sudah mendapat izin. */
const GALLERY = [
  {cat:"Kegiatan Belajar",src:"assets/documentation/kegiatan-belajar-01.jpeg",alt:"Kegiatan belajar 1",cap:"Kegiatan belajar 1"},
  {cat:"Kegiatan Belajar",src:"assets/documentation/kegiatan-belajar-02.jpeg",alt:"Kegiatan belajar 2",cap:"Kegiatan belajar 2"},
  {cat:"Aktivitas Pengajar",src:"assets/documentation/aktivitas-pengajar-01.jpeg",alt:"Aktivitas pengajar",cap:"Aktivitas pengajar"},
  {cat:"Dokumentasi Program",src:"assets/documentation/dokumentasi-program-01.jfif",alt:"Dokumentasi program",cap:"Dokumentasi program"},
  {cat:"Kegiatan Kelompok",src:"assets/documentation/belajar-kelompok-01.jpeg",alt:"Kegiatan belajar kelompok",cap:"Kegiatan belajar kelompok"}
];
const FAQ = [
  ["Apa saja program belajar yang tersedia?","Matematika SD, SMP, dan SMA, persiapan TKA dan UTBK, penalaran matematika, pengetahuan kuantitatif, serta persiapan ujian lain yang perlu dikonfirmasi."],
  ["Apakah Bimbel Modulus menerima siswa SD, SMP, dan SMA?","Ya, Bimbel Modulus melayani siswa SD, SMP, dan SMA."],
  ["Apakah tersedia les privat?","Ya. Tersedia les privat dan kelompok kecil (umumnya hingga lima siswa). Pengaturan kelas bergantung pada ketersediaan dan konfirmasi."],
  ["Bagaimana cara mendaftar?","Isi Google Form melalui tombol Daftar Sekarang. Kami akan menghubungi Anda untuk konfirmasi."],
  ["Apakah biaya les ditampilkan di website?","Biaya tidak ditampilkan di website. Silakan hubungi kami melalui WhatsApp untuk informasi biaya."],
  ["Bagaimana cara mengetahui jadwal yang tersedia?","Jadwal tersedia pada hari Senin dan Selasa sore serta Sabtu mulai pukul 12.00 hingga malam. Hubungi kami melalui WhatsApp untuk memastikan jadwal terbaru."],
  ["Di mana lokasi Bimbel Modulus?","Surau Gadang, Bukittinggi, Sumatera Barat. Informasi lokasi lengkap dapat diperoleh dengan menghubungi kami melalui WhatsApp."],
  ["Apakah Bimbel Modulus membuka rekrutmen tentor?","Ya, kami membuka rekrutmen tentor mitra matematika. Lihat bagian Rekrutmen Tentor atau hubungi kami melalui WhatsApp."]
];

/* ===== UTILITAS ===== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; };
const esc = s => s.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('show'),3500);}
const validHttps = u => { try { return new URL(u).protocol === 'https:'; } catch { return false; } };
const validWA = n => /^62\d{8,13}$/.test(n);

/* ===== TAUTAN (WhatsApp, Instagram, Formulir) ===== */
function wireLinks(){
  const {whatsappNumber:wa, instagramURL:ig, registrationFormURL:reg} = SITE_CONFIG;
  const bind = (a, url, missing) => {
    if (url) { a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer'; }
    else { a.href = '#kontak'; a.addEventListener('click', e => { e.preventDefault(); toast(missing); }); }
  };
  $$('[data-wa]').forEach(a => bind(a, validWA(wa) ? `https://wa.me/${wa}?text=${encodeURIComponent(a.dataset.wa)}` : '', 'Nomor WhatsApp belum diisi di SITE_CONFIG.'));
  $$('[data-ig]').forEach(a => bind(a, validHttps(ig) ? ig : '', 'Tautan Instagram belum diisi di SITE_CONFIG.'));
  $$('[data-reg]').forEach(a => bind(a, validHttps(reg) ? reg : '', 'Tautan Google Form belum diisi di SITE_CONFIG.'));
}

/* ===== NAVIGASI ===== */
function initNav(){
  const burger = $('#burger'), menu = $('#menu');
  const close = () => { menu.classList.remove('open'); burger.setAttribute('aria-expanded','false'); burger.setAttribute('aria-label','Buka menu'); };
  burger.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    burger.setAttribute('aria-expanded', open); burger.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
  });
  $$('a', menu).forEach(a => a.addEventListener('click', close));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  const links = $$('.menu a[href^="#"]');
  const io = new IntersectionObserver(es => es.forEach(en => {
    if (en.isIntersecting) links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + en.target.id));
  }), {rootMargin:'-40% 0px -55% 0px'});
  links.forEach(l => { const s = $(l.getAttribute('href')); if (s) io.observe(s); });
  const top = $('#top');
  addEventListener('scroll', () => { top.hidden = scrollY < 600; }, {passive:true});
  top.addEventListener('click', () => scrollTo({top:0}));
}

/* ===== PROGRAM ===== */
function renderPrograms(){
  const g = $('#programGrid');
  PROGRAMS.forEach(([ic, t, d, o]) => {
    const c = el('article','card pcard',`<div class="icon" aria-hidden="true">${ic}</div><h4>${t}</h4><p>${d}</p><p class="muted"><b>Tujuan:</b> ${o}</p>`);
    const b = el('a','btn btn--ghost','Tanya Program Ini'); b.dataset.wa = `Assalamu'alaikum, Kak. Saya ingin bertanya tentang program ${t} di Bimbel Modulus.`;
    c.append(b); g.append(c);
  });
}

/* ===== GALERI + LIGHTBOX ===== */
function guard(root){ const im = $('img', root); if (!im) return;
  im.addEventListener('error', () => { console.warn('Gambar gagal dimuat:', im.getAttribute('src')); im.replaceWith(el('div','ph__box','<b>Foto gagal dimuat</b>')); }, {once:true}); }
let shown = [], idx = 0, lastFocus = null;
function renderGallery(filter = 'Semua'){
  const g = $('#gallery'); g.innerHTML = '';
  shown = GALLERY.filter(i => filter === 'Semua' || i.cat === filter);
  shown.forEach((it, n) => {
    const b = el('button','gi'); b.type = 'button'; b.setAttribute('aria-label','Buka foto: ' + it.cap);
    b.innerHTML = (it.src ? `<img src="${esc(it.src)}" alt="${esc(it.alt)}" loading="lazy" width="800" height="600">` : `<div class="ph__box"><b>Foto menyusul</b></div>`) + `<span>${esc(it.cap)}</span>`;
    guard(b); b.addEventListener('click', () => openLB(n)); g.append(b);
  });
}
function initGallery(){
  const f = $('#filters');
  const cats = ['Semua', ...GALLERY_CATEGORIES.filter(c => GALLERY.some(i => i.cat === c))]; // kategori kosong tidak ditampilkan
  cats.forEach((c, i) => {
    const b = el('button','',c); b.type = 'button'; b.setAttribute('aria-pressed', i === 0);
    b.addEventListener('click', () => { $$('button', f).forEach(x => x.setAttribute('aria-pressed', x === b)); renderGallery(c); });
    f.append(b);
  });
  renderGallery();
  const lb = $('#lb');
  $('#lbClose').onclick = closeLB; $('#lbPrev').onclick = () => step(-1); $('#lbNext').onclick = () => step(1);
  lb.addEventListener('click', e => { if (e.target === lb) closeLB(); });
  document.addEventListener('keydown', e => {
    if (lb.hidden) return;
    if (e.key === 'Escape') closeLB();
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'Tab') { const bs = $$('button', lb), first = bs[0], last = bs[bs.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); } }
  });
}
function showLB(){
  const it = shown[idx];
  $('#lbImg').innerHTML = it.src ? `<img src="${esc(it.src)}" alt="${esc(it.alt)}">` : `<div class="ph__box"><b>Foto menyusul</b></div>`;
  guard($('#lbImg'));
  $('#lbCap').textContent = it.cap;
}
function openLB(n){ idx = n; lastFocus = document.activeElement; showLB(); $('#lb').hidden = false; document.body.style.overflow = 'hidden'; $('#lbClose').focus(); }
function closeLB(){ $('#lb').hidden = true; document.body.style.overflow = ''; if (lastFocus) lastFocus.focus(); }
function step(d){ idx = (idx + d + shown.length) % shown.length; showLB(); }

/* ===== FAQ ===== */
function renderFAQ(){
  const l = $('#faqList');
  FAQ.forEach(([q, a], i) => {
    const d = el('div','fi');
    d.style.cssText = 'background:#fff;border:1px solid #dfeafa;border-radius:14px;margin-bottom:10px;overflow:hidden';
    d.innerHTML = `<button type="button" aria-expanded="false" aria-controls="fa${i}" id="fq${i}">${q}</button><div class="a" id="fa${i}" role="region" aria-labelledby="fq${i}" hidden><p>${a}</p></div>`;
    const b = $('button', d), p = $('.a', d);
    b.addEventListener('click', () => { const o = b.getAttribute('aria-expanded') === 'true'; b.setAttribute('aria-expanded', String(!o)); p.hidden = o; });
    l.append(d);
  });
}

/* ===== MULAI ===== */
document.addEventListener('DOMContentLoaded', () => {
  $('#yr').textContent = new Date().getFullYear();
  renderPrograms(); renderFAQ(); initGallery(); initNav();
  wireLinks(); // terakhir, agar tombol buatan JS ikut terhubung
});