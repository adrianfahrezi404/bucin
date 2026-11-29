/* =======================================================================
   PENGATURAN UTAMA — SILAKAN GANTI DATA DI BAGIAN INI SESUAI KEBUTUHAN
   ======================================================================= */

// 1. KATA SANDI PEMBUKA (format DDMMYYYY -> 23 Oktober 2026 = "23102026")
const PASSWORD_BENAR = "23102026";

// Pesan manis jika salah memasukkan kata sandi
const PESAN_SANDI_SALAH = [
  "Hehe bukan itu sayang, coba ingat lagi tanggal spesial kita 💛",
  "Hmm hampir benar? Coba format DDMMYYYY tanpa spasi ya, My Jihan Gueh ✨",
  "Clue-nya: bulan Oktober, malam yang paling indah buat Mas Yaan 🌻",
  "Ayo coba sekali lagi, tanggal jadian kita yang nggak akan pernah kita lupa 💛"
];

// 2. TANGGAL & JAM JADIAN (Format ISO: YYYY-MM-DDTHH:MM:SS+07:00 untuk WIB)
const TANGGAL_JADIAN = new Date("2026-10-23T20:09:00+07:00");

// 3. PERJALANAN KITA (TIMELINE) — Tambah/ubah 4 sampai 6 momen di sini
const TIMELINE_MOMENTS = [
  {
    tanggal: "Awal Cerita",
    judul: "Pertama Kali Kenal",
    cerita: "Dari obrolan singkat yang awalnya terasa biasa saja, kita cuma sekedar menjadi teman cerita dan ga berharap lebih lalu kedua nya masih berharap dengan masa lalu kita. Ternyata justru jadi awal dari hal paling indah yang pernah terjadi di hidup kita."
  },
  {
    tanggal: "Momen Seru",
    judul: "Ngobrol Sampai Lupa Waktu",
    cerita: "Entah kenapa tiap cerita sama kamu selalu terasa ringan. Hal-hal sederhana pun jadi seru banget kalau dibahas bareng My Jihan Gueh."
  },
  {
    tanggal: "Telfon Pertama",
    judul: "Pertama Kali Telfon",
    cerita: "Hari itu aku bahas no 2 dan anehnya dengan aku cerita tentang dia kamu jadi ada ketertarikan sama aku, walaupun setelah cerita tentang dia jadi di ungkit2 trus huuu, tapi gapapa itu wajar karena emang aku sama dia lumayan lama. Rasanya waktu berjalan terlalu cepat dan aku sekarang gatau apakah kamu masih ada keyakinan kalo aku bakal balik ke dia lagi atau ngga, kalo dari aku udah gamau balik ke dia lagi karena sekarang udah ada My Jihan Gueh yang lucu dan imut"
  },
  {
    tanggal: "23 Oktober 2026 • 20.09",
    judul: "Resmi Saling suka 💛",
    cerita: "Malam di mana pada saat itu aku lagi ke curug dan kita chatan sampai akhirnya kamu nanya aku suka apa, aku jawab aku suka jihan DAMNNNNN disitu kamu langsung salting dan tau kalo ternyata kamu ga suka sendirian tetapi baru tau kalo aku juga suka kamu."
  },
  {
    tanggal: "Hari Ini & Seterusnya",
    judul: "Terus Tumbuh Bersama",
    cerita: "Masih banyak tempat yang ingin kita kunjungi, makanan yang ingin kita coba, hari yang ingin kita nikmati berdua, dan cerita yang ingin kita buat bersama."
  }
];

// Fungsi pembuat gambar placeholder polaroid SVG (otomatis tampil cantik sebelum diganti foto asli)
function buatPlaceholderFoto(emoji, judul, warna1, warna2) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
      <defs>
        <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${warna1}"/>
          <stop offset="100%" stop-color="${warna2}"/>
        </linearGradient>
      </defs>
      <rect width="800" height="600" fill="url(#g)"/>
      <circle cx="670" cy="110" r="85" fill="rgba(255,255,255,0.35)"/>
      <circle cx="130" cy="490" r="110" fill="rgba(255,255,255,0.28)"/>
      <text x="400" y="275" text-anchor="middle" font-size="92">${emoji}</text>
      <text x="400" y="365" text-anchor="middle" font-family="sans-serif" font-size="30" font-weight="600" fill="#6b4d1d">${judul}</text>
      <text x="400" y="410" text-anchor="middle" font-family="sans-serif" font-size="20" fill="#8b6b35">(Ganti dengan foto asli kalian di kode)</text>
    </svg>
  `;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

// 4. GALERI FOTO — Menggunakan foto asli yang disimpan di dalam folder assets/
const GALLERY_PHOTOS = [
  {
    src: "assets/cantikan bunga atau orangnya.jpeg",
    alt: "Jihan bersama bunga — cantikan bunga atau orangnya",
    caption: "Cantikan Bunga atau Orangnya?",
    sub: "Nggak perlu mikir dua kali, jelas jauh lebih cantik Jihan daripada bunganya 💐💛"
  },
  {
    src: "assets/gaya andalan jihan 2 jari.jpeg",
    alt: "Gaya andalan Jihan dengan pose 2 jari",
    caption: "Gaya Andalan Jihan: 2 Jari ✌️",
    sub: "Pose wajib andalan kamu yang entah kenapa selalu kelihatan lucu dan manis banget."
  },
  {
    src: "assets/jihan pake almet.jpeg",
    alt: "Jihan memakai almamater",
    caption: "Jihan Pake Almet ✨",
    sub: "Keren, anggun, dan tetap gemesin—bangga banget punya kamu yang selalu semangat!"
  },
  {
    src: "assets/pose lope yang lucu banget.jpeg",
    alt: "Pose lope Jihan yang lucu banget",
    caption: "Pose Lope yang Lucu Banget 🫶",
    sub: "Hati kecil dari tangan kamu ini sukses bikin hatiku ikutan meleleh tiap kali lihat fotonya."
  },
  {
    src: "assets/senyum ala jihan.jpeg",
    alt: "Senyum manis khas ala Jihan",
    caption: "Senyum Ala Jihan ☀️",
    sub: "Senyum khas yang selalu jadi obat capek paling ampuh dan bikin hari terasa hangat."
  },
  {
    src: "assets/jihan praktek.jpeg",
    alt: "Jihan sedang praktek",
    caption: "Jihan Lagi Praktek 🩺✨",
    sub: "Keren banget pas lagi serius praktek—selalu bangga lihat kamu sungguh-sungguh ngejar cita-cita!"
  }
];

// 5. 6 ALASAN AKU SAYANG KAMU — Silakan ganti sesuai isi hatimu
const LOVE_REASONS = [
  {
    ikon: "🥰",
    teks: "Muka lucumu, suara kamu yang bikin gemas, sampai segala aktivitas random-mu yang nggak pernah ketebak—semuanya selalu sukses bikin aku senyum-senyum sendiri."
  },
  {
    ikon: "☁️",
    teks: "Kamu selalu jadi tempat pulang paling tenang untuk bercerita tentang apa pun, tempat di mana aku merasa didengarkan tanpa takut dihakimi."
  },
  {
    ikon: "🌱",
    teks: "Kamu mau menerima aku apa adanya—walaupun proses yang aku jalani masih panjang dan masih lama, kamu tetap setia mau menemani langkahku dari awal."
  },
  {
    ikon: "🌷",
    teks: "Cara kamu memperlakukan aku dengan sangat baik, lembut, dan penuh perhatian selalu bikin aku merasa jadi orang yang paling beruntung."
  },
  {
    ikon: "✨",
    teks: "Kamu selalu jadi support system terbaikku yang nggak pernah lelah menyemangati, dan selalu mau nurut sama aku dengan cara yang bikin aku makin sayang."
  },
  {
    spesial: true,
    label: "👑 Alasan Paling Penting dari yang Terpenting",
    ikon: "💛",
    teks: "Karena kamu adalah Jihan. Aku suka semuanya tentang kamu nggak ada alasan yang benar-benar bisa menjelaskan semuanya, intinya aku suka dan sayang sama kamu ya karena kamu Jihan."
  }
];

// 6. ISI SURAT CINTA — Silakan edit teks surat dari Adrian untuk Jihan di sini
const ISI_SURAT_CINTA = `Untuk Jihan yang paling aku sayang,

Hai My Jihan Gueh, terima kasih ya sudah membuka hadiah kecil ini. Aku buat halaman sederhana ini karena aku ingin punya satu tempat kecil yang bisa kamu buka kapan pun kamu lagi kangen, lagi capek, atau sekadar ingin diingatkan betapa berharganya kamu buatku.

Sejak 23 Oktober 2026 malam itu, hari-hariku terasa punya warna baru seperti warna kuning hangat seperti matahari sore yang pelan, tenang, dan bikin betah. Terima kasih sudah hadir dengan segala kehangatanmu, sudah mau support aku dengan segala kondisiku yang saat ini progres nya masih sangat minim atau bisa dibilang belum ada 5%, terima kasih sudah nerima aku apa adanya aku janji aku akan berusaha menjadi lebih baik agar bisa mendapatkan perkejaan sesuai keinginan aku dan bisa mencapai FINANSIAL FREEDOM.

Kalau suatu hari nanti kita ketemu hari yang berat atau rasa lelah, semoga kita selalu ingat untuk saling menggenggam lebih erat, bukan saling menjauh. Aku mungkin belum sempurna, tapi aku janji akan selalu berusaha menjagamu, mendengarkanmu, dan mencintaimu dengan cara yang paling tulus.

Terima kasih sudah jadi bagian paling indah di hidupku, My Jihan Gueh.

Dengan penuh sayang,
Adrian 💛`;

// 7. KUPON CINTA — Tambah atau ubah daftar voucher di sini
const LOVE_COUPONS = [
  {
    ikon: "🍜",
    judul: "1x Traktir Makan",
    deskripsi: "Bebas pilih makanan atau tempat makan favorit My Jihan Gueh, Adrian yang traktir!",
    kode: "KUPON-MAKAN-01"
  },
  {
    ikon: "🤗",
    judul: "1x Peluk Hangat",
    deskripsi: "Berlaku kapan saja saat kamu capek, kangen, atau sekadar ingin dipeluk lama.",
    kode: "KUPON-PELUK-02"
  },
  {
    ikon: "🎬",
    judul: "1x Nonton Bareng",
    deskripsi: "Film pilihan My Jihan Gueh (boleh maraton juga!), lengkap dengan camilan kesukaanmu.",
    kode: "KUPON-NONTON-03"
  },
  {
    ikon: "🌇",
    judul: "1x Jalan Sore & Jajan",
    deskripsi: "Keliling santai menikmati cahaya sore, ngobrol panjang, dan jajan es krim bareng atau ke perpus untuk belajar.",
    kode: "KUPON-SORE-04"
  }
];

/* =======================================================================
   LOGIKA APLIKASI (TIDAK PERLU DIUBAH KECUALI INGIN KUSTOMISASI LANJUT)
   ======================================================================= */

// --- 1. Latar Belakang Kelopak & Hati Melayang ---
function buatPartikelMelayang(container, jumlah, simbolList) {
  if (!container) return;
  const frag = document.createDocumentFragment();
  for (let i = 0; i < jumlah; i++) {
    const el = document.createElement("span");
    el.className = "floating-petal";
    el.textContent = simbolList[i % simbolList.length];
    el.style.left = `${Math.random() * 96}%`;
    el.style.fontSize = `${0.85 + Math.random() * 0.9}rem`;
    el.style.setProperty("--dur", `${10 + Math.random() * 10}s`);
    el.style.setProperty("--delay", `${-Math.random() * 12}s`);
    el.style.setProperty("--drift", `${(Math.random() - 0.5) * 90}px`);
    el.style.setProperty("--max-op", `${0.32 + Math.random() * 0.32}`);
    frag.appendChild(el);
  }
  container.appendChild(frag);
}

buatPartikelMelayang(document.getElementById("ambientBg"), 14, ["💛", "🌼", "✨", "🤍"]);
buatPartikelMelayang(document.getElementById("openingParticles"), 16, ["💛", "🌼", "🌸", "✨"]);

// Hati beterbangan di bagian penutup
function buatHatiPenutup() {
  const container = document.getElementById("closingHearts");
  if (!container) return;
  const frag = document.createDocumentFragment();
  const simbol = ["💛", "💛", "✨", "🌼", "🤍"];
  for (let i = 0; i < 14; i++) {
    const el = document.createElement("span");
    el.className = "rising-heart";
    el.textContent = simbol[i % simbol.length];
    el.style.left = `${5 + Math.random() * 90}%`;
    el.style.fontSize = `${0.9 + Math.random() * 0.95}rem`;
    el.style.setProperty("--dur", `${6 + Math.random() * 5}s`);
    el.style.setProperty("--delay", `${-Math.random() * 7}s`);
    el.style.setProperty("--drift", `${(Math.random() - 0.5) * 70}px`);
    frag.appendChild(el);
  }
  container.appendChild(frag);
}
buatHatiPenutup();

// --- 2. Layar Pembuka & Validasi Kata Sandi ---
const openingScreen = document.getElementById("openingScreen");
const openingCard = document.getElementById("openingCard");
const passwordForm = document.getElementById("passwordForm");
const passwordInput = document.getElementById("passwordInput");
const passwordError = document.getElementById("passwordError");
let salahCount = 0;

passwordForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const inputVal = passwordInput.value.replace(/\s+/g, "");

  if (inputVal === PASSWORD_BENAR) {
    passwordError.textContent = "";
    openingScreen.classList.add("opened");
    document.body.classList.remove("locked");
    luncurkanConfetti(32);

    // Coba putar musik otomatis dengan lembut saat hadiah dibuka (jika file audio tersedia)
    cobaPutarMusik(true);

    setTimeout(() => {
      openingScreen.setAttribute("aria-hidden", "true");
    }, 1000);
  } else {
    passwordError.textContent = PESAN_SANDI_SALAH[salahCount % PESAN_SANDI_SALAH.length];
    salahCount += 1;
    openingCard.classList.remove("shake");
    void openingCard.offsetWidth;
    openingCard.classList.add("shake");
    passwordInput.focus();
  }
});

// --- 3. Penghitung Waktu Real-Time ---
const inlineDaysEl = document.getElementById("inlineDays");
const countDaysEl = document.getElementById("countDays");
const countHoursEl = document.getElementById("countHours");
const countMinutesEl = document.getElementById("countMinutes");
const countSecondsEl = document.getElementById("countSeconds");
const togetherSentenceEl = document.getElementById("togetherSentence");

function pad2(num) {
  return String(num).padStart(2, "0");
}

function updateCounter() {
  const sekarang = new Date();
  let selisihMs = sekarang.getTime() - TANGGAL_JADIAN.getTime();
  const belumMulai = selisihMs < 0;
  if (belumMulai) selisihMs = Math.abs(selisihMs);

  const totalDetik = Math.floor(selisihMs / 1000);
  const hari = Math.floor(totalDetik / 86400);
  const jam = Math.floor((totalDetik % 86400) / 3600);
  const menit = Math.floor((totalDetik % 3600) / 60);
  const detik = totalDetik % 60;

  countDaysEl.textContent = hari;
  countHoursEl.textContent = pad2(jam);
  countMinutesEl.textContent = pad2(menit);
  countSecondsEl.textContent = pad2(detik);

  if (belumMulai) {
    togetherSentenceEl.innerHTML = `Menuju <strong>${hari}</strong> hari lagi menuju tanggal spesial kita`;
  } else {
    inlineDaysEl.textContent = hari;
  }
}

updateCounter();
setInterval(updateCounter, 1000);

// --- 4. Render Timeline Perjalanan Kita ---
const timelineContainer = document.getElementById("timelineContainer");
TIMELINE_MOMENTS.forEach((momen) => {
  const item = document.createElement("article");
  item.className = "timeline-item reveal";
  item.innerHTML = `
    <span class="timeline-dot" aria-hidden="true">💛</span>
    <div class="timeline-card">
      <span class="timeline-date">${momen.tanggal}</span>
      <h3>${momen.judul}</h3>
      <p>${momen.cerita}</p>
    </div>
  `;
  timelineContainer.appendChild(item);
});

// --- 5. Render Galeri Polaroid & Lightbox Dialog ---
const galleryTrack = document.getElementById("galleryTrack");
const photoLightbox = document.getElementById("photoLightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxSub = document.getElementById("lightboxSub");
const lightboxClose = document.getElementById("lightboxClose");

GALLERY_PHOTOS.forEach((foto) => {
  const safeSrc = encodeURI(foto.src);
  const card = document.createElement("button");
  card.type = "button";
  card.className = "polaroid reveal";
  card.setAttribute("aria-label", `Perbesar foto: ${foto.caption}`);
  card.innerHTML = `
    <div class="polaroid-img-wrap">
      <img src="${safeSrc}" alt="${foto.alt}" loading="lazy" />
    </div>
    <p class="polaroid-caption">${foto.caption}</p>
    <p class="polaroid-sub">${foto.sub}</p>
  `;
  card.addEventListener("click", () => {
    lightboxImg.src = safeSrc;
    lightboxImg.alt = foto.alt;
    lightboxCaption.textContent = foto.caption;
    lightboxSub.textContent = foto.sub;
    photoLightbox.showModal();
  });
  galleryTrack.appendChild(card);
});

lightboxClose.addEventListener("click", () => photoLightbox.close());

// Fallback light-dismiss untuk browser (mis. Safari) yang belum mendukung <dialog closedby="any">
if (!("closedBy" in HTMLDialogElement.prototype)) {
  photoLightbox.addEventListener("click", (event) => {
    if (event.target !== photoLightbox) return;
    const rect = photoLightbox.getBoundingClientRect();
    const isDialogContent =
      rect.top <= event.clientY &&
      event.clientY <= rect.top + rect.height &&
      rect.left <= event.clientX &&
      event.clientX <= rect.left + rect.width;
    if (!isDialogContent) {
      photoLightbox.close();
    }
  });
}

// --- 6. Render 6 Kartu Flip Alasan Aku Sayang Kamu ---
const reasonsGrid = document.getElementById("reasonsGrid");
LOVE_REASONS.forEach((item, index) => {
  const wrapper = document.createElement("div");
  wrapper.className = item.spesial ? "reveal reason-featured" : "reveal";

  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = item.spesial ? "flip-card is-special" : "flip-card";
  btn.setAttribute("aria-pressed", "false");
  const labelKartu = item.label || `Alasan #${index + 1}`;
  btn.innerHTML = `
    <span class="flip-card-inner">
      <span class="flip-face flip-front">
        <span class="flip-num">${labelKartu}</span>
        <span class="flip-icon" aria-hidden="true">${item.ikon}</span>
        <span class="flip-prompt">Ketuk untuk membuka 💛</span>
      </span>
      <span class="flip-face flip-back">
        <span class="flip-text">${item.teks}</span>
      </span>
    </span>
  `;
  btn.addEventListener("click", () => {
    const flipped = btn.classList.toggle("is-flipped");
    btn.setAttribute("aria-pressed", String(flipped));
  });

  wrapper.appendChild(btn);
  reasonsGrid.appendChild(wrapper);
});

// --- 7. Surat Cinta dengan Efek Typewriter ---
const letterSection = document.getElementById("letterSection");
const letterTextEl = document.getElementById("letterText");
const skipTypeBtn = document.getElementById("skipTypeBtn");
let typewriterStarted = false;
let typewriterTimer = null;

function tampilkanSemuaSurat() {
  if (typewriterTimer) {
    clearTimeout(typewriterTimer);
    typewriterTimer = null;
  }
  letterTextEl.textContent = ISI_SURAT_CINTA;
  skipTypeBtn.style.display = "none";
}

function mulaiTypewriter() {
  if (typewriterStarted) return;
  typewriterStarted = true;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    tampilkanSemuaSurat();
    return;
  }

  let idx = 0;
  const cursor = document.createElement("span");
  cursor.className = "typing-cursor";
  cursor.setAttribute("aria-hidden", "true");

  const textNode = document.createTextNode("");
  letterTextEl.textContent = "";
  letterTextEl.appendChild(textNode);
  letterTextEl.appendChild(cursor);

  function ketikBerikutnya() {
    if (idx < ISI_SURAT_CINTA.length) {
      textNode.nodeValue += ISI_SURAT_CINTA[idx];
      const char = ISI_SURAT_CINTA[idx];
      idx += 1;
      const jeda = char === "\n" ? 220 : char === "." || char === "," ? 95 : 26;
      typewriterTimer = setTimeout(ketikBerikutnya, jeda);
    } else {
      cursor.remove();
      skipTypeBtn.style.display = "none";
    }
  }

  ketikBerikutnya();
}

skipTypeBtn.addEventListener("click", tampilkanSemuaSurat);

if ("IntersectionObserver" in window) {
  const letterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          mulaiTypewriter();
          letterObserver.disconnect();
        }
      });
    },
    { threshold: 0.25 }
  );
  letterObserver.observe(letterSection);
} else {
  tampilkanSemuaSurat();
}

// --- 8. Pemutar Musik & Tombol Musik Pojok ---
const audioEl = document.getElementById("ourSong");
const playPauseBtn = document.getElementById("playPauseBtn");
const musicFab = document.getElementById("musicFab");
const vinylDisc = document.getElementById("vinylDisc");
const progressBar = document.getElementById("progressBar");
const progressFill = document.getElementById("progressFill");
const currentTimeLabel = document.getElementById("currentTimeLabel");
const durationLabel = document.getElementById("durationLabel");
const musicNotice = document.getElementById("musicNotice");

function formatWaktu(detik) {
  if (!Number.isFinite(detik) || detik < 0) return "0:00";
  const m = Math.floor(detik / 60);
  const s = Math.floor(detik % 60);
  return `${m}:${pad2(s)}`;
}

function sinkronTampilanMusik(sedangPutar) {
  playPauseBtn.textContent = sedangPutar ? "⏸ Jeda Lagu" : "▶ Putar Lagu";
  musicFab.textContent = sedangPutar ? "🔊" : "🎵";
  musicFab.classList.toggle("playing", sedangPutar);
  vinylDisc.classList.toggle("spinning", sedangPutar);
}

function cobaPutarMusik(heningJikaGagal = false) {
  const playPromise = audioEl.play();
  if (playPromise !== undefined) {
    playPromise
      .then(() => {
        musicNotice.classList.remove("show");
        sinkronTampilanMusik(true);
      })
      .catch(() => {
        sinkronTampilanMusik(false);
        if (!heningJikaGagal) {
          musicNotice.classList.add("show");
        }
      });
  }
}

function toggleMusik() {
  if (audioEl.paused) {
    cobaPutarMusik(false);
  } else {
    audioEl.pause();
    sinkronTampilanMusik(false);
  }
}

playPauseBtn.addEventListener("click", toggleMusik);
musicFab.addEventListener("click", toggleMusik);

audioEl.addEventListener("loadedmetadata", () => {
  durationLabel.textContent = formatWaktu(audioEl.duration);
});

audioEl.addEventListener("timeupdate", () => {
  if (!audioEl.duration) return;
  const persen = (audioEl.currentTime / audioEl.duration) * 100;
  progressFill.style.width = `${persen}%`;
  progressBar.setAttribute("aria-valuenow", String(Math.round(persen)));
  currentTimeLabel.textContent = formatWaktu(audioEl.currentTime);
});

audioEl.addEventListener("error", () => {
  sinkronTampilanMusik(false);
});

progressBar.addEventListener("click", (e) => {
  if (!audioEl.duration) return;
  const rect = progressBar.getBoundingClientRect();
  const rasio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
  audioEl.currentTime = rasio * audioEl.duration;
});

// --- 9. Bagian Interaktif: Tombol "Tidak" yang Kabur & Hujan Confetti ---
const askArena = document.getElementById("askArena");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const askResponse = document.getElementById("askResponse");
const confettiLayer = document.getElementById("confettiLayer");

function kaburkanTombolTidak() {
  const arenaRect = askArena.getBoundingClientRect();
  const btnRect = noBtn.getBoundingClientRect();
  const padding = 12;
  const maxX = Math.max(padding, arenaRect.width - btnRect.width - padding);
  const maxY = Math.max(padding, arenaRect.height - btnRect.height - padding);

  const acakX = padding + Math.random() * (maxX - padding);
  const acakY = padding + Math.random() * (maxY - padding);

  noBtn.style.position = "absolute";
  noBtn.style.left = `${acakX}px`;
  noBtn.style.top = `${acakY}px`;
}

noBtn.addEventListener("pointerenter", (e) => {
  if (e.pointerType !== "touch") kaburkanTombolTidak();
});
noBtn.addEventListener("touchstart", (e) => {
  e.preventDefault();
  kaburkanTombolTidak();
}, { passive: false });
noBtn.addEventListener("click", (e) => {
  e.preventDefault();
  kaburkanTombolTidak();
});

function luncurkanConfetti(jumlah = 42) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const simbol = ["💛", "✨", "🌼", "🎉", "💛", "🧡"];
  for (let i = 0; i < jumlah; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.textContent = simbol[i % simbol.length];
    piece.style.left = `${Math.random() * 98}%`;
    piece.style.fontSize = `${0.95 + Math.random() * 1.1}rem`;
    piece.style.setProperty("--dur", `${2.1 + Math.random() * 1.6}s`);
    piece.style.setProperty("--dx", `${(Math.random() - 0.5) * 180}px`);
    confettiLayer.appendChild(piece);
    setTimeout(() => piece.remove(), 3900);
  }
}

yesBtn.addEventListener("click", () => {
  askResponse.classList.add("show");
  noBtn.style.display = "none";
  yesBtn.textContent = "Yay, Terus Bersama 💛";
  luncurkanConfetti(55);
});

// --- 10. Kupon Cinta (Tanpa localStorage, tersimpan selama halaman terbuka) ---
const couponsGrid = document.getElementById("couponsGrid");
LOVE_COUPONS.forEach((kupon) => {
  const card = document.createElement("article");
  card.className = "coupon-card reveal";
  card.innerHTML = `
    <div class="coupon-top">
      <div class="coupon-emoji" aria-hidden="true">${kupon.ikon}</div>
      <div>
        <h3 class="coupon-title">${kupon.judul}</h3>
        <p class="coupon-desc">${kupon.deskripsi}</p>
      </div>
    </div>
    <div class="coupon-footer">
      <span class="coupon-code">${kupon.kode}</span>
      <button type="button" class="btn-claim">Klaim Kupon</button>
    </div>
  `;

  const claimBtn = card.querySelector(".btn-claim");
  claimBtn.addEventListener("click", () => {
    card.classList.add("claimed");
    claimBtn.disabled = true;
    claimBtn.textContent = "Sudah Diklaim 💛";
    luncurkanConfetti(18);
  });

  couponsGrid.appendChild(card);
});

// Tombol hujan hati lagi di penutup
document.getElementById("replayHeartsBtn").addEventListener("click", () => {
  luncurkanConfetti(40);
});

// --- 11. Fallback Animasi Scroll Reveal untuk Browser Tanpa View Timeline ---
const supportsScrollTimeline =
  typeof CSS !== "undefined" &&
  CSS.supports("(animation-timeline: view()) and (animation-range: entry)");

if (!supportsScrollTimeline) {
  document.documentElement.classList.add("js-reveal-fallback");
  const revealEls = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }
}
