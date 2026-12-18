/* SnapSL site. English lives in the HTML; Indonesian lives here. One file for all three pages. */

const ID = {
  navHow: "Cara kerja", navAds: "Iklan", navOrders: "Pesanan", navFree: "Gratis", navPrivacy: "Privasi", navBeta: "Ikut beta",
  heroPill: "Gratis · Tanpa akun · Tanpa watermark",
  heroA: "Dari foto", heroB: "sampai dibayar.",
  heroLead: "Foto barang jualanmu. SnapSL membuat iklannya, mengingat siapa yang bilang keep, dan menunjukkan untung bersihmu. Iklan, pesanan dan untung jalan di HP-mu, ada sinyal atau tidak.",
  ctaBeta: "Ikut beta Android", ctaHow: "Lihat cara kerjanya",
  heroFoot: "Android 8.0 ke atas. Dibuat untuk HP biasa dan internet yang putus-nyambung.",
  bubbleHeld: "Ditahan sampai Sab 21:00", bubblePaid: "Terjual Rp 340.000 · untungmu Rp 160.000",
  howEyebrow: "Cara kerja", howTitle: "Tiga ketukan sampai terposting.",
  howSub: "Posting harus lebih cepat daripada membuka chat AI dan menjelaskan produkmu dari awal lagi.",
  s1T: "Foto", s1D: "Ambil foto atau klip pendek barang apa pun yang kamu jual. Atau pilih banyak sekaligus dari galeri.",
  s2T: "Cek nama dan harga", s2D: "SnapSL mengisi nama, saran harga dan detailnya, lalu membuat iklannya. Yang kamu ketik selalu dipakai.",
  s3T: "Bagikan", s3D: "Kirim ke Story, TikTok atau WhatsApp sebagai gambar, video atau slide. Caption sudah tersalin.",
  adsEyebrow: "Iklan", adsTitle: "Cocok untuk apa pun jualanmu.",
  adsSub: "Makanan, fashion, kecantikan, HP, sneakers, handmade. Setiap posting adalah iklan dengan satu tugas: membuat pembeli membalas keep.",
  f1: "tata letak", f2: "alur video", f3: "gaya, plus gayamu sendiri", f4: "ukuran: 9:16, 4:5, 1:1",
  t1: "Gambar, video atau slide dari barang yang sama.",
  t2: "Video dibuat di HP-mu. Pilih musik bawaan, file suara pilihanmu, atau tanpa musik.",
  t3: "Hanya angka asli. Harga coret, Sisa 1 dan jumlah terjual diambil dari stokmu sendiri.",
  t4: "Drop banyak: nomori satu drop dari 1 sampai n dan posting dalam hitungan menit.",
  t5: "@akunmu di setiap iklan, bukan nama kami.",
  t6: "Acak lagi memberi tampilan baru untuk barang yang sama dalam satu ketukan.",
  realEyebrow: "Produkmu", realTitle: "Produknya tetap asli.",
  realSub: "AI boleh mengubah tempatnya, tidak pernah barangnya. Dan desainmu tetap milikmu.",
  adsCap: "Contoh iklan buatan aplikasi. Produk di dalamnya digambar.",
  realCap: "Punyamu dan hasil poles, berdampingan.",
  r1T: "Latar baru, produk sama",
  r1D: "Latar baru menaruh foto aslimu di tempat yang lebih bagus. Kamu bandingkan sebelum dan sesudah, dan foto asli tidak disentuh. Cek iklan di aplikasi lalu menulis Latar buatan AI, bukan Foto asli.",
  r2T: "Poles, kamu yang memutuskan",
  r2D: "AI menulis setiap perubahan beserta alasannya. Matikan yang tidak kamu mau, kunci yang sudah kamu atur, atau pakai versimu sendiri.",
  r3T: "Ubah apa pun dengan tangan",
  r3D: "Geser, ubah ukuran, warnai atau ketik ulang bagian mana pun dari iklan gambar, adegan video atau slide sampul. Tambah teks, stiker, logo atau label harga sendiri.",
  ordEyebrow: "Setelah posting", ordTitle: "Ikuti setiap keep sampai lunas.",
  ordSub: "Siapa yang keep duluan, siapa yang belum bayar, berapa untungmu sebenarnya. Chat AI melupakan semuanya. SnapSL menyimpannya.",
  stInvoice: "Tagihan", stPaid: "Lunas", ordItem: "Jaket kerja", ordReset: "Ulangi",
  ordCap: "Pembeli minta keep, dan Uang setelah lunas.",
  c1T: "Hari ini", c1D: "Yang perlu kamu urus dulu: keep belum dibayar, keep yang hampir habis, barang yang belum diposting.",
  c2T: "Stok", c2D: "Semua barangmu, mana yang sudah 14 hari lebih belum laku, dan beberapa foto per barang.",
  c3T: "Uang", c3D: "Untung bersih minggu ini, bulan ini dan sepanjang waktu. Ongkir yang dibayar pembeli tidak pernah dihitung sebagai untung.",
  freeEyebrow: "Gratis", freeTitle: "Batas yang kelihatan.",
  freeSub: "Aplikasi menunjukkan sisa jatah sebelum kamu mengetuk dan hanya menghitung yang berhasil. Membuat iklan, pesanan, stok dan uang semuanya jalan tanpa AI sama sekali.",
  rcSub: "GRATIS SETIAP MINGGU", rc1: "ISI OTOMATIS AI, POLES, BACA GAYA", rc2: "LATAR BARU OLEH AI", rc2v: "7 (3 SEHARI)",
  rc3: "IKLAN DIBUAT DI HP", rc4: "PESANAN, STOK, UANG", rc5: "WATERMARK", rc6: "AKUN", noLimit: "TANPA BATAS", none: "TIDAK ADA",
  rcFoot: "AI yang gagal dikembalikan jatahnya. Semua penjual berbagi satu anggaran AI harian yang kecil. Kalau habis, AI istirahat sampai 00:00 WIB dan sisanya tetap jalan.",
  swLabel: "Lihat bedanya:", swOn: "AI nyala", swOff: "AI mati atau tanpa sinyal",
  pvEyebrow: "Privasi", pvTitle: "Tokomu tetap di HP-mu.",
  p1T: "Terkunci di HP-mu", p1D: "Pesanan, pembeli, untung, rekening dan QRIS tidak pernah keluar dari HP, dan stok serta penjualanmu disimpan terenkripsi. Tanpa akun. Satu tombol menghapus semuanya.",
  p2T: "Yang diterima AI", p2D: "Salinan kecil fotomu tanpa data lokasi, plus nama, kategori dan harga barang. Tidak pernah harga modalmu. Tidak pernah pembelimu.",
  p3T: "Tanpa pelacakan", p3D: "Tanpa iklan, tanpa analitik dan tanpa pelacak, di aplikasi maupun di situs ini.",
  pvLink: "Baca kebijakan privasi lengkap",
  spEyebrow: "Buatan indie · gratis", spTitle: "Bantu AI-nya tetap jalan.",
  spBody: "SnapSL tanpa iklan dan tanpa paywall. AI butuh biaya, dan makin banyak penjual berarti server makin besar. Dukungan sekecil apa pun membantu SnapSL tetap gratis.",
  spPaypal: "PayPal · dari mana saja", spBank: "Transfer bank · Indonesia",
  spGo1: "Isi otomatis AI dan Poles", spGo2: "Latar baru", spGo3: "Server", spSave: "Simpan QR",
  spPaypalHint: "Pindai dengan aplikasi PayPal. Di HP ini? Simpan dulu, lalu buka di PayPal.",
  spBankHint: "BI-FAST kode 542, dari bank atau e-wallet mana pun.",
  spCopy: "Salin nomor rekening", spNote: "Sukarela. Semua fitur tetap gratis untuk semua orang.",
  clA: "Coba di", clB: "barang berikutnya.",
  ftTrack: "0 pelacak di situs ini", ftHome: "Beranda", ftSupport: "Dukung", ftPrivacy: "Kebijakan privasi",

  bPill: "Beta tertutup Android · Google Play", bTitle: "Ikut beta SnapSL",
  bLead: "Bantu uji SnapSL di Android 8.0 ke atas sebelum rilis publik. Gratis, tanpa akun, tanpa watermark. Daftarnya sekitar satu menit.",
  b1Tag: "LANGKAH 1", b1T: "Gabung Google Group", b1D: "Pakai akun Google yang sama dengan Play Store di HP-mu.", b1C: "Gabung Google Group",
  b1N: "Daftar anggota hanya terlihat oleh pengelola grup. Grup ini hanya dipakai untuk akses uji Play Store.",
  b2Tag: "LANGKAH 2", b2T: "Jadi penguji di Google Play", b2D: "Buka halaman uji dan ketuk Become a tester.", b2C: "Buka halaman uji",
  b2N: "Kalau Google Play bilang uji belum tersedia, tunggu semenit lalu muat ulang.",
  b3Tag: "LANGKAH 3", b3T: "Pasang dan jangan dihapus selama 14 hari",
  b3D: "Google baru mengizinkan rilis publik setelah penguji memasang aplikasi 14 hari berturut-turut. Tetap terpasang adalah bantuan terbesar.",
  b3C: "Unduh di Google Play",
  b3N: "Ini tampilan Google Play setelah undanganmu aktif. Pemberitahuan developer testing itu wajar untuk akses awal.",
  bTryT: "Yang bisa dicoba",
  bTry1: "Foto satu barang, cek nama dan harga, lalu bagikan iklannya.",
  bTry2: "Ubah sesuatu di iklan dengan tangan, lalu coba Poles atau Acak lagi.",
  bTry3: "Catat satu keep, kirim tagihan, lalu tandai lunas.",
  bTry4: "Lihat Hari ini dan Uang. Lalu nyalakan mode pesawat dan ulangi semuanya.",
  bHelpT: "Masalah dan masukan",
  bHelp1: "Muncul App not available? Browser dan aplikasi Play Store harus memakai akun Gmail yang sama dengan yang gabung ke Google Group.",
  bHelp2: "Menemukan bug atau punya ide? Tulis ke", bHelp3: "Tipe HP dan tangkapan layar sangat membantu.",

  yPill: "Berlaku Desember 2026", yTitle: "Kebijakan privasi SnapSL",
  yMeta: "Untuk SnapSL di Android dan iOS (dev.dglabsai.snapsl).",
  y1T: "1. Versi singkat",
  y1D: "SnapSL jalan tanpa akun. Stok, pesanan, pembeli, untung, rekening dan QRIS tetap di HP-mu. Tidak pernah disimpan di server kami dan tidak pernah dijual. Saat kamu memakai AI, salinan kecil fotomu dan beberapa fakta barang keluar dari HP. Bagian 3 merinci semuanya.",
  y2T: "2. Yang tetap di HP-mu",
  y2a: "Stok, pesanan, pembeli dan penjualan: di database terenkripsi. Kuncinya ada di penyimpanan aman HP.",
  y2b: "Foto, cutout, klip dan gaya tersimpan: di folder pribadi aplikasi, tidak ikut cadangan cloud.",
  y2c: "Rekening: di penyimpanan aman HP. Gambar QRIS: di folder pribadi aplikasi. Keduanya hanya dibagikan saat kamu sendiri menyalin atau mengirimnya.",
  y2d: "Suara yang kamu pilih untuk iklan video: dicampur di HP, tidak pernah dikirim.",
  y2e: "Iklan jadi: disimpan di folder sementara dan dibersihkan setelah dibagikan.",
  y3T: "3. Yang keluar dari HP, dan kapan",
  yh1: "Apa", yh2: "Kapan", yh3: "Persisnya yang dikirim",
  ya1: "Foto", ya2: "AI mengisi barang atau merancang iklan",
  ya3: "Satu lembar berisi sampai 4 foto, atau sampai 16 frame dari klip, paling besar 1024 px, tanpa data lokasi dan kamera. Videonya sendiri tidak pernah keluar.",
  yb1: "Satu foto", yb2: "Kamu mengetuk Latar baru",
  yb3: "Foto itu, batas ukuran sama, plus nama barang, kategori, catatan singkatmu, dan tampilan yang kamu pilih beserta dua warnanya.",
  yc1: "Desainmu sendiri", yc2: "Kamu minta SnapSL membaca gaya", yc3: "Sampai 3 gambar yang kamu pilih.",
  yd1: "Fakta barang", yd2: "Setiap permintaan AI",
  yd3: "Nama, kategori, harga, harga sebelumnya yang asli, jumlah, petunjuk singkatmu, jumlah terjual di kategori itu bulan ini, waktu tutup PO dan sisa slotnya, bahasa dan mata uangmu, serta tata letak dan gaya dari 5 iklan terakhirmu. Tidak pernah harga modal, caption atau tag.",
  ye1: "Desain iklanmu", ye2: "Kamu mengetuk Poles, atau iklan punya bagian yang kamu tambah",
  ye3: "Tata letak, gaya, alur dan tulisan di iklan, termasuk yang kamu ketik, plus apa yang kamu kunci dan seberapa jauh AI boleh mengubah. Gambar yang kamu tambah tidak pernah dikirim, hanya posisinya.",
  yf1: "Nomor instalasi", yf2: "Setiap permintaan AI, dan saat aplikasi mengecek sisa jatah AI-mu (sekitar sekali sehari)",
  yf3: "Angka acak buatan aplikasi untuk menghitung jatah mingguanmu. Server hanya menyimpan versi tersandinya (hash) di samping penghitung.",
  yg1: "Cek aplikasi", yg2: "Setiap permintaan AI, dan saat aplikasi mengecek sisa jatah AI-mu (sekitar sekali sehari)",
  yg3: "Token singkat yang diperiksa Google (Play Integrity) atau Apple (App Attest), untuk membuktikan permintaan datang dari aplikasi asli. Nilai cek sekali pakai dihapus dalam 180 detik. Di iPhone, kunci publik aplikasi disimpan agar permintaan berikutnya bisa diperiksa.",
  y3N: "Pembeli, pesanan, penjualan, rekening dan QRIS tidak pernah ada dalam permintaan apa pun.",
  y4T: "4. Siapa yang menangani permintaan AI",
  y4a: "Server kami (snapsl-api.dglabs-ai.dev, di Cloudflare) memegang permintaan di memori hanya selama dijawab. Tidak menyimpan foto atau fakta barang, dan log-nya hanya berisi kode error.",
  y4b: "Server meneruskan permintaan ke OpenRouter, yang mengirimnya ke model AI. Saat ini kami tidak memakai opsi tanpa-penyimpanan OpenRouter, karena model gambarnya tidak menyediakannya. Jadi ketentuan penyedia itu yang menentukan berapa lama mereka menyimpan yang diterimanya. Permintaan tidak membawa nama, akun atau lokasi.",
  y5T: "5. Izin",
  y5a: "Kamera: hanya saat kamu memotret atau merekam klip.",
  y5b: "Mikrofon: hanya saat kamu merekam klip dengan suara.",
  y5c: "Foto dan file: kamu memilihnya lewat pemilih sistem. SnapSL tidak bisa membaca sisa galerimu.",
  y5e: "Simpan ke Foto (iPhone): hanya untuk menyimpan iklan yang kamu pilih. SnapSL tidak bisa membaca fotomu.",
  y5d: "Internet: untuk AI, dan untuk mengecek jatah AI-mu.",
  y6T: "6. Tanpa pelacakan",
  y6D: "Tanpa analitik, tanpa ID iklan, tanpa perangkat lunak iklan, di aplikasi maupun di situs ini. Masukan adalah pesan yang kamu tulis dan kirim sendiri.",
  y7T: "7. Hapus semuanya",
  y7D: "Di Hari ini, ketuk foto tokomu untuk membuka Toko & pengaturan, lalu ketuk Hapus semua data saya. Database, foto, gaya, suara, data pembayaran tersimpan dan nomor instalasi terhapus dalam satu langkah. Server masih menyimpan versi tersandi nomor instalasi beserta penghitung mingguannya dan, di iPhone, kunci publik aplikasi. Isinya tidak memuat apa pun tentang kamu atau tokomu.",
  y8T: "8. Kontak", y8D: "Pertanyaan atau permintaan soal datamu:",
};

/* Content that script draws, in both languages. */
const ADS = [
  { key: "food", en: ["Food and drinks", "Pre-order with slots left"], id: ["Makanan & minuman", "PO dengan sisa slot"] },
  { key: "fashion", en: ["Fashion", "A real price drop"], id: ["Fashion", "Turun harga asli"] },
  { key: "beauty", en: ["Beauty", "Sealed, BPOM listed"], id: ["Kecantikan", "Segel, terdaftar BPOM"] },
  { key: "phones", en: ["Phones", "Specs pinned on the photo"], id: ["HP", "Spek ditempel di foto"] },
  { key: "sneakers", en: ["Sneakers", "Size and price first"], id: ["Sneakers", "Ukuran dan harga dulu"] },
  { key: "handmade", en: ["Handmade", "Calm and simple"], id: ["Handmade", "Tenang dan sederhana"] },
  { key: "home", en: ["Home", "Works without a cutout"], id: ["Rumah", "Jalan tanpa cutout"] },
  { key: "kpop", en: ["K-pop cards", "Rare card, first come"], id: ["Kartu K-pop", "Kartu langka, siapa cepat"] },
  { key: "bag", en: ["Anything else", "New in, with a long name"], id: ["Lainnya", "Baru masuk, nama panjang"] },
];

const STEP_SHOTS = [
  ["/assets/screens/today.jpg?v=20261218-1", "SnapSL Today screen with Snap an item and Batch drop"],
  ["/assets/screens/details.jpg?v=20261218-1", "SnapSL Check details screen: AI has read three photos and filled in the title, price and size"],
  ["/assets/screens/share.jpg?v=20261218-1", "SnapSL share sheet with the caption and WhatsApp, Instagram story and TikTok"],
];

const STAGES = {
  en: [
    { tag: "Keep · held until Sat 21:00", tone: "warn", next: "Send the invoice",
      note: "Dita said keep first. The jacket is held for her, so nobody else can take it.",
      lines: [["Work jacket", "Rp 340.000"], ["Shipping, buyer pays", "Rp 12.500"], ["Total", "Rp 352.500", "total"]] },
    { tag: "Invoice sent", tone: "", next: "Buyer paid a DP",
      note: "One tap sends the invoice on WhatsApp, with your saved bank details or QRIS.",
      lines: [["Work jacket", "Rp 340.000"], ["Shipping, buyer pays", "Rp 12.500"], ["Total", "Rp 352.500", "total"]] },
    { tag: "DP paid · Rp 252.500 to go", tone: "warn", next: "Mark it paid",
      note: "Today keeps the rest in front of you until it arrives.",
      lines: [["Total", "Rp 352.500"], ["DP paid", "− Rp 100.000"], ["Still to pay", "Rp 252.500", "total"]] },
    { tag: "Paid", tone: "good", next: "",
      note: "The sale is written down. Shipping went to the courier, so it is not counted as profit.",
      lines: [["Sold price", "Rp 340.000"], ["Your cost", "− Rp 180.000"], ["Net profit", "+ Rp 160.000", "profit"]] },
  ],
  id: [
    { tag: "Keep · ditahan sampai Sab 21:00", tone: "warn", next: "Kirim tagihan",
      note: "Dita keep duluan. Jaketnya ditahan untuk dia, jadi tidak bisa diambil orang lain.",
      lines: [["Jaket kerja", "Rp 340.000"], ["Ongkir, dibayar pembeli", "Rp 12.500"], ["Total", "Rp 352.500", "total"]] },
    { tag: "Tagihan terkirim", tone: "", next: "Pembeli bayar DP",
      note: "Satu ketukan mengirim tagihan lewat WhatsApp, lengkap dengan rekening atau QRIS-mu.",
      lines: [["Jaket kerja", "Rp 340.000"], ["Ongkir, dibayar pembeli", "Rp 12.500"], ["Total", "Rp 352.500", "total"]] },
    { tag: "DP masuk · kurang Rp 252.500", tone: "warn", next: "Tandai lunas",
      note: "Hari ini terus menampilkan sisanya sampai dibayar.",
      lines: [["Total", "Rp 352.500"], ["DP masuk", "− Rp 100.000"], ["Sisa bayar", "Rp 252.500", "total"]] },
    { tag: "Lunas", tone: "good", next: "",
      note: "Penjualan tercatat. Ongkir diteruskan ke kurir, jadi tidak dihitung sebagai untung.",
      lines: [["Harga jual", "Rp 340.000"], ["Modalmu", "− Rp 180.000"], ["Untung bersih", "+ Rp 160.000", "profit"]] },
  ],
};

/* Each row: job, with AI, without AI, and whether the job is lost without AI. */
const AI_ROWS = {
  en: [
    ["Name, category, price idea", "AI reads your photos and fills them in.", "You type the name and price. The phone fills in the rest.", false],
    ["The ad", "Planned by AI from your photos.", "Planned on your phone. An ad always comes out.", false],
    ["Cutout, video, slides, music", "Made on your phone.", "Made on your phone.", false],
    ["Editing by hand, Remix", "On your phone.", "On your phone.", false],
    ["Enhance", "AI suggests changes. You pick.", "Rests until AI is back. Remix and editing by hand still work.", true],
    ["New scene", "7 a week, 3 a day at most.", "Rests until AI is back. Your real photo is used.", true],
    ["Orders, stock, money", "On your phone.", "On your phone.", false],
  ],
  id: [
    ["Nama, kategori, saran harga", "AI membaca fotomu dan mengisinya.", "Kamu ketik nama dan harga. HP mengisi sisanya.", false],
    ["Iklannya", "Dirancang AI dari fotomu.", "Dirancang di HP-mu. Iklan selalu jadi.", false],
    ["Cutout, video, slide, musik", "Dibuat di HP-mu.", "Dibuat di HP-mu.", false],
    ["Edit dengan tangan, Acak lagi", "Di HP-mu.", "Di HP-mu.", false],
    ["Poles", "AI memberi saran. Kamu yang memilih.", "Istirahat sampai AI kembali. Acak lagi dan edit tangan tetap jalan.", true],
    ["Latar baru", "7 seminggu, paling banyak 3 sehari.", "Istirahat sampai AI kembali. Foto aslimu yang dipakai.", true],
    ["Pesanan, stok, uang", "Di HP-mu.", "Di HP-mu.", false],
  ],
};

const UI = {
  en: { light: "Light", dark: "Dark", copied: "Copied", copyFail: "Select the number to copy it" },
  id: { light: "Terang", dark: "Gelap", copied: "Tersalin", copyFail: "Pilih nomornya untuk menyalin" },
};

const ASSET_VER = "20261218-1";
const state = { lang: "en", step: 0, stage: 0, ai: "on", ad: 0 };
const $ = (id) => document.getElementById(id);
const all = (sel) => Array.from(document.querySelectorAll(sel));
const on = (id, type, fn) => { const el = $(id); if (el) el.addEventListener(type, fn); };

/* English is whatever the HTML shipped with. */
const EN = {};
all("[data-i18n]").forEach((el) => { EN[el.dataset.i18n] = el.textContent; });

function setPressed(sel, attr, value) {
  all(sel).forEach((b) => b.setAttribute("aria-pressed", String(b.getAttribute(attr) === String(value))));
}

function renderText() {
  const dict = state.lang === "id" ? ID : EN;
  document.documentElement.lang = state.lang;
  all("[data-i18n]").forEach((el) => {
    const k = el.dataset.i18n;
    el.textContent = dict[k] || EN[k];
  });
  setPressed("[data-lang]", "data-lang", state.lang);
}

function renderTheme() {
  const dark = getComputedStyle(document.documentElement).colorScheme.includes("dark");
  $("themeBtn").textContent = dark ? UI[state.lang].light : UI[state.lang].dark;
}

function renderStep() {
  if (!$("stepImg")) return;
  setPressed("[data-step]", "data-step", state.step);
  $("stepImg").src = STEP_SHOTS[state.step][0];
  $("stepImg").alt = STEP_SHOTS[state.step][1];
}

function renderAds() {
  if (!$("adsTrack")) return;
  const chips = $("adChips");
  const track = $("adsTrack");
  chips.textContent = "";
  track.textContent = "";
  ADS.forEach((ad, i) => {
    const [kind, what] = ad[state.lang];
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "chip";
    chip.textContent = kind;
    chip.setAttribute("aria-pressed", String(i === state.ad));
    chip.addEventListener("click", () => goAd(i));
    chips.appendChild(chip);

    const fig = document.createElement("figure");
    fig.className = "ad-card";
    const img = document.createElement("img");
    img.src = `/assets/ads/${ad.key}.png?v=${ASSET_VER}`;
    img.alt = `${kind}: ${what}`;
    img.loading = "lazy";
    const cap = document.createElement("figcaption");
    const b = document.createElement("strong");
    b.textContent = kind;
    const s = document.createElement("span");
    s.textContent = what;
    cap.append(b, s);
    fig.append(img, cap);
    track.appendChild(fig);
  });
}

function goAd(i) {
  if (!$("adsTrack")) return;
  state.ad = Math.max(0, Math.min(ADS.length - 1, i));
  const track = $("adsTrack");
  const card = track.children[state.ad];
  if (card) track.scrollTo({ left: card.offsetLeft - track.offsetLeft, behavior: "smooth" });
  Array.from($("adChips").children).forEach((c, n) => c.setAttribute("aria-pressed", String(n === state.ad)));
}

function renderOrder() {
  if (!$("ordTag")) return;
  const st = STAGES[state.lang][state.stage];
  all("#track button").forEach((b) => {
    const n = Number(b.dataset.stage);
    b.setAttribute("aria-pressed", String(n === state.stage));
    b.classList.toggle("done", n < state.stage);
  });
  const tag = $("ordTag");
  tag.textContent = st.tag;
  tag.className = "tag" + (st.tone ? " " + st.tone : "");
  const lines = $("ordLines");
  lines.textContent = "";
  st.lines.forEach(([label, value, kind]) => {
    const row = document.createElement("div");
    row.className = "line" + (kind ? " " + kind : "");
    const a = document.createElement("span");
    a.textContent = label;
    const b = document.createElement("span");
    b.textContent = value;
    row.append(a, b);
    lines.appendChild(row);
  });
  $("ordNote").textContent = st.note;
  $("ordNext").textContent = st.next;
  $("ordNext").hidden = !st.next;
  $("ordReset").hidden = state.stage === 0;
}

function renderAi() {
  if (!$("aiTable")) return;
  setPressed("[data-ai]", "data-ai", state.ai);
  const table = $("aiTable");
  table.textContent = "";
  AI_ROWS[state.lang].forEach(([job, on, off, lost]) => {
    const row = document.createElement("div");
    row.className = "ai-row" + (state.ai === "off" && lost ? " off" : "");
    const b = document.createElement("b");
    b.textContent = job;
    const s = document.createElement("span");
    s.textContent = state.ai === "on" ? on : off;
    row.append(b, s);
    table.appendChild(row);
  });
}

function renderAll() {
  renderText();
  renderTheme();
  renderStep();
  renderAds();
  renderOrder();
  renderAi();
}

all("[data-lang]").forEach((b) => b.addEventListener("click", () => {
  state.lang = b.dataset.lang;
  try { localStorage.setItem("snapsl-lang", state.lang); } catch (_) { /* storage may be off */ }
  renderAll();
}));

$("themeBtn").addEventListener("click", () => {
  const dark = getComputedStyle(document.documentElement).colorScheme.includes("dark");
  const next = dark ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  try { localStorage.setItem("snapsl-theme", next); } catch (_) { /* storage may be off */ }
  renderTheme();
});

all("[data-step]").forEach((b) => b.addEventListener("click", () => { state.step = Number(b.dataset.step); renderStep(); }));
all("#track button").forEach((b) => b.addEventListener("click", () => { state.stage = Number(b.dataset.stage); renderOrder(); }));
on("ordNext", "click", () => {
  state.stage = Math.min(3, state.stage + 1);
  renderOrder();
  if (state.stage === 3) $("ordReset").focus();
});
on("ordReset", "click", () => { state.stage = 0; renderOrder(); });
all("[data-ai]").forEach((b) => b.addEventListener("click", () => { state.ai = b.dataset.ai; renderAi(); }));
on("adsPrev", "click", () => goAd(state.ad - 1));
on("adsNext", "click", () => goAd(state.ad + 1));
/* Keep the pressed chip and Next/Previous in step when the strip is swiped by hand. */
let adScrollTimer = null;
on("adsTrack", "scroll", () => {
  clearTimeout(adScrollTimer);
  adScrollTimer = setTimeout(() => {
    const track = $("adsTrack");
    const cards = Array.from(track.children);
    if (!cards.length) return;
    const at = track.scrollLeft + track.offsetLeft;
    let best = 0;
    cards.forEach((c, n) => { if (Math.abs(c.offsetLeft - at) < Math.abs(cards[best].offsetLeft - at)) best = n; });
    state.ad = best;
    Array.from($("adChips").children).forEach((c, n) => c.setAttribute("aria-pressed", String(n === best)));
  }, 120);
});
on("adsTrack", "keydown", (e) => {
  if (e.key === "ArrowRight") { e.preventDefault(); goAd(state.ad + 1); }
  if (e.key === "ArrowLeft") { e.preventDefault(); goAd(state.ad - 1); }
});

on("copyAcct", "click", async () => {
  const btn = $("copyAcct");
  const label = (state.lang === "id" ? ID : EN).spCopy;
  try {
    await navigator.clipboard.writeText($("acct").textContent.replace(/\s/g, ""));
    btn.textContent = UI[state.lang].copied;
  } catch (_) {
    btn.textContent = UI[state.lang].copyFail;
  }
  setTimeout(() => { btn.textContent = label; }, 1800);
});

try {
  if (localStorage.getItem("snapsl-lang") === "id") state.lang = "id";
} catch (_) { /* storage may be off */ }

renderAll();
