# 💛 Website Romantis Satu Halaman — Untuk Jihan, dari Adrian

Website romantis satu halaman (*single-page*) bertema kuning hangat seperti cahaya matahari sore, dibuat menggunakan **HTML, CSS, dan JavaScript murni** (tanpa framework dan tanpa `localStorage`).

Proyek ini awalnya dibuat sebagai hadiah kecil dari **Adrian** untuk **Jihan**, namun struktur kodenya dirancang rapi dan mudah disesuaikan sehingga **siapa pun bisa memakainya sebagai template** untuk orang tersayang.

---

## ✨ Fitur Utama

1. **Layar Pembuka & Kata Sandi Tanggal Jadian**
   - Dilengkapi animasi kelopak & hati kuning melayang.
   - Menggunakan kata sandi berformat `DDMMYYYY` dengan pesan manis jika salah memasukkan.
2. **Hitung Hari Bersama (Real-Time)**
   - Menampilkan hitungan langsung hari, jam, menit, dan detik sejak tanggal & jam jadian.
3. **Perjalanan Kita (Timeline)**
   - Menampilkan momen-momen penting secara zig-zag kiri-kanan di layar laptop dan satu kolom rapi di HP.
4. **Galeri Foto Polaroid**
   - Bisa digeser (*swipe*) di HP dan tampil sebagai grid polaroid di laptop.
   - Dilengkapi efek *zoom* (lightbox modal) saat foto diklik.
5. **6 Alasan Aku Sayang Kamu (Kartu Flip 3D)**
   - Kartu interaktif yang bisa diketuk/diklik untuk dibalik, termasuk 1 kotak spesial untuk alasan paling penting.
6. **Surat Cinta (Efek Mengetik / Typewriter)**
   - Tampil di atas desain kertas surat bergaris dengan efek mengetik otomatis saat bagian ini terlihat di layar.
7. **Pemutar Lagu Kita**
   - Pemutar audio sederhana dengan piringan vinyl berputar, *progress bar*, tombol play/pause, serta tombol musik mengambang di pojok kanan bawah.
8. **Pertanyaan Interaktif**
   - Tombol **"Tidak"** yang kabur secara acak saat didekati/disentuh, dan hujan confetti hati kuning saat tombol **"Mau 💛"** diklik.
9. **Kupon Cinta**
   - Kartu voucher romantis (traktir makan, peluk hangat, nonton bareng, jalan sore) yang bisa diklaim.
10. **Penutup Hangat**
    - Pesan penutup dengan animasi hati kuning beterbangan.

---

## 📁 Struktur File

```text
.
├── index.html          # Struktur utama halaman website
├── style.css           # Tema warna kuning pastel/madu, tata letak responsif & animasi
├── script.js           # Data (sandi, tanggal, foto, alasan, surat, kupon) & logika interaktif
├── assets/             # Folder kumpulan foto untuk bagian Galeri Kita (*.jpeg / *.jpg / *.png)
├── audio/              # Folder file musik latar (everything-you-are.mp3)
└── README.md           # Dokumentasi proyek
```

---

## 🚀 Cara Menggunakan & Menyesuaikan untuk Pasanganmu

### 1. Unduh atau Clone Repository
```bash
git clone https://github.com/USERNAME/NAMA-REPO.git
cd NAMA-REPO
```
*(Atau klik tombol **Code → Download ZIP** di halaman GitHub lalu ekstrak).*

### 2. Ubah Data di `script.js`
Buka file `script.js` dan edit bagian **`PENGATURAN UTAMA`** di paling atas:

| Bagian | Variabel di `script.js` | Keterangan |
| :--- | :--- | :--- |
| Kata Sandi | `PASSWORD_BENAR` | Ubah ke tanggal spesialmu (format `DDMMYYYY`, misal `"23102026"`). |
| Tanggal Jadian | `TANGGAL_JADIAN` | Ubah tanggal & jam mulai hitungan (format ISO, misal `"2026-10-23T20:09:00+07:00"`). |
| Timeline | `TIMELINE_MOMENTS` | Edit tanggal, judul, dan cerita perjalanan kalian. |
| Galeri Foto | `GALLERY_PHOTOS` | Ganti `src` dengan path foto di folder `assets/` (misal `"assets/foto1.jpg"`), beserta `caption` dan `sub`. |
| 6 Alasan | `LOVE_REASONS` | Edit 6 alasan sayang (kartu dengan `spesial: true` akan tampil di kotak khusus). |
| Surat Cinta | `ISI_SURAT_CINTA` | Tulis isi surat cintamu sendiri. |
| Kupon Cinta | `LOVE_COUPONS` | Ubah atau tambah daftar kupon hadiah. |

### 3. Ganti Nama & Teks di `index.html`
Buka `index.html` lalu sesuaikan teks berikut sesuai namamu dan pasanganmu:
- Judul tab browser (`<title>`)
- Layar pembuka (`Untuk ..., dari ...`)
- Sapaan di bagian hitung hari (`Hai, ...`)
- Judul lagu & artis di bagian **Lagu Kita**, serta nama file audio pada tag `<audio id="ourSong" src="...">`
- Pertanyaan di bagian interaktif & pesan penutup

### 4. Masukkan Foto & Lagu Sendiri
- Simpan semua file foto (`.jpg` / `.jpeg` / `.png`) di dalam folder **`assets/`**, lalu sesuaikan path-nya di `GALLERY_PHOTOS` pada `script.js` (contoh: `assets/foto1.jpg`).
- Simpan file lagu (`.mp3`) di dalam folder **`audio/`**, lalu sesuaikan atribut `src` pada tag `<audio id="ourSong">` di `index.html` (contoh: `audio/everything-you-are.mp3`).

### 5. Jalankan di Browser
Cukup klik dua kali file `index.html` untuk membukanya langsung di Chrome, Edge, Firefox, atau Safari.

---

## 🌐 Cara Online-kan Gratis lewat GitHub Pages

1. Upload seluruh file proyek ke repository GitHub kamu (pastikan repository bersifat **Public**).
2. Buka tab **Settings** → pilih menu **Pages** di sisi kiri.
3. Di bagian **Branch**, pilih `main` dan folder `/ (root)`, lalu klik **Save**.
4. Tunggu 1–2 menit, lalu buka link yang muncul (contoh: `https://username.github.io/nama-repo/`).
5. Bagikan link tersebut ke pasanganmu!

---

## 🛠️ Teknologi yang Digunakan

- **HTML5** (semantik, elemen native `<dialog>` & `<audio>`)
- **CSS3** (Mobile-First, Flexbox & Grid, CSS Variables, Scroll-Driven Animations)
- **Vanilla JavaScript** (tanpa library eksternal, ringan untuk perangkat mobile, tanpa `localStorage`)
- **Google Fonts** (`Poppins` & `Quicksand`)

---

## 💛 Lisensi

Bebas digunakan, dimodifikasi, dan dibagikan untuk keperluan pribadi atau sebagai hadiah untuk orang tersayang.
