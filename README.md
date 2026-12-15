# Bimbel Modulus – Website

Situs statis (HTML, CSS, JavaScript murni) tanpa framework.

## Struktur
`index.html`, `css/style.css`, `js/script.js`, `assets/{images,icons,documentation}`

## 1. Isi data wajib (js/script.js, paling atas)
```js
const SITE_CONFIG = {
  whatsappNumber: "62812xxxxxxx",                  // tanpa +, spasi, atau 0 di depan
  instagramURL: "https://www.instagram.com/akun_resmi/",
  registrationFormURL: "https://forms.gle/xxxx"
};
```
Selama belum diisi, tombol terkait menampilkan pesan "belum diisi" dan tidak membuka tautan palsu.

## 2. Ganti informasi & foto
- **Nama pengajar & pengalaman**: cari `[Nama lengkap pengajar]` dan `[Pengalaman...]` di `index.html`.
- **Foto hero / pengajar**: simpan di `assets/images/` lalu ganti blok `.ph` dengan `<img src="..." alt="..." width="..." height="...">`.
- **Galeri**: simpan foto (maks ±200 KB, format JPG/WebP) di `assets/documentation/` dengan nama deskriptif, mis. `kegiatan-belajar-01.jpg`, lalu isi `src` pada array `GALLERY` di `script.js`. Kategori tanpa foto otomatis tidak tampil sebagai filter. Publikasikan foto siswa hanya dengan izin siswa/orang tua.
- **Testimoni**: bagian "Testimoni" masih kosong; tambahkan kartu hanya untuk testimoni asli yang sudah diizinkan.
- **Favicon/OG image**: ganti `assets/icons/favicon.svg`; tambahkan `og:image` bila ada gambar resmi.
- **Program, FAQ**: edit array `PROGRAMS` dan `FAQ`. Jadwal ada di `index.html` (#jadwal).

## 3. Uji lokal
```
cd bimbel-modulus
python3 -m http.server 8000
```
Buka http://localhost:8000. Periksa lebar 360, 390, 768, 1024, 1440 px, menu mobile, FAQ, galeri/lightbox (Esc, panah kiri/kanan), dan semua tombol setelah SITE_CONFIG diisi.

## 4. Hosting
Unggah seluruh folder ke hosting statis: Netlify (drag and drop), Cloudflare Pages, GitHub Pages, atau hosting cPanel (folder `public_html`).
