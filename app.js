/* SnapSL site. English lives in the HTML; Indonesian lives here. One file for all three pages. */

const ID = {
  navHow: "Cara kerja", navLooks: "Tampilan", navVideo: "Video", navOrders: "Pesanan", navFree: "Gratis", navPrivacy: "Privasi", navBeta: "Ikut beta",
  navAi: "Mode AI",
  aiEyebrow: "Mode AI", aiTitle: "Dua cara membuat iklan.",
  aiSub: "Alat adalah editor yang sudah kamu kenal. AI untuk saat kamu tahu rasanya tapi tidak tahu pengaturannya: ketik beberapa kata, lalu susun iklannya dengan mengetuk.",
  md1T: "Alat", md1D: "Editor seperti biasa: vibe, warna, huruf, bingkai, bentuk, tata letak, plus Poles dan Acak lagi. Cepat kalau kamu sudah tahu maunya.",
  md2T: "AI", md2D: "Ketik maumu, misalnya “hangat dan emas untuk Lebaran”. Kamu dapat 3 tampilan utuh dan 3 pilihan untuk tiap bagian. Ketuk yang kamu suka.",
  aiCap: "Satu tombol, satu iklan. Bolak-balik tidak ada yang hilang. Emulator, data uji.",
  aiFlowT: "Begini jalannya mode AI",
  sh1T: "1. Bilang maumu", sh1D: "Beberapa kata cukup. Atau ketuk mood gratis.",
  sh2T: "2. Ketuk tampilan", sh2D: "Satu tampilan utuh masuk ke iklan. Satu Batalkan mengembalikannya.",
  sh3T: "3. Atur tiap bagian", sh3D: "Kata, warna, huruf, bingkai, bentuk, coretan, tata letak, cerita dan gerak.",
  sh4T: "4. Ganti latar", sh4D: "Gambar, fotomu yang diburamkan, fotomu sendiri, atau adegan AI.",
  aiShotCap: "Layar dari aplikasi di emulator, dengan data uji. Produknya gambar.",
  af1: "tampilan utuh per jawaban", af2: "pilihan untuk tiap bagian", af3: "prompt seminggu, 3 sehari", af4: "mood gratis, tanpa AI",
  at1: "Tidak ada yang dipasang sebelum kamu mengetuknya. Satu Batalkan membatalkan ketukan terakhir.",
  at2: "Tiap benda di fotomu dipotong di HP-mu sebagai potongan sendiri. Tampilkan sampai 3, lalu geser, ubah ukuran, beri bingkai dan bayangan dengan cara yang sama.",
  at3: "Latar: gambar, fotomu yang diburamkan, fotomu sendiri (tidak pernah keluar dari HP), atau adegan AI. Adegan AI bertanya dulu dan memakai 1 gambar AI.",
  at4: "Untuk klip, AI mendesain di sekitarnya dan menawarkan 3 Momen. Videonya sendiri tidak digambar ulang oleh AI.",
  at5: "Tanpa sinyal, AI istirahat atau jatah habis? Ada enam mood gratis yang dibuat di HP-mu: Imut, Berani, Rapi, Retro, Promo dan Meriah.",
  at6: "Harga di iklan itu milikmu. AI tidak pernah menulisnya.",
  rc7: "PROMPT MODE AI", rc7v: "10 (3 SEHARI)",
  y2h: "Tiap benda yang dipotong dari fotomu, dan foto yang kamu pilih sebagai latar: di HP, tidak pernah dikirim. Jawaban AI sebelumnya untuk satu barang juga di HP.",
  yh_1: "Prompt-mu", yh_2: "Kamu mengetuk Bikin pilihan atau Ubah di mode AI",
  yh_3: "Sampai 200 karakter yang kamu ketik, dikirim bersama lembar foto dan fakta barang di atas serta tampilan iklan saat ini (hanya nama, tanpa gambar). Diperlakukan sebagai data, bukan perintah, tidak pernah dicatat, dan tidak disimpan di server kami. Nomor permintaan yang diacak disimpan 10 menit agar permintaan yang sama tidak dihitung dua kali. Harga di iklan tidak pernah ditulis AI.",
  heroPill: "Gratis · Tanpa akun · Tanpa watermark",
  heroA: "Dari foto", heroB: "sampai dibayar.",
  heroLead: "Foto barang jualanmu. SnapSL membuat iklannya dengan tampilan yang cocok untuk tokomu, mengingat siapa yang bilang keep, dan menunjukkan untung bersihmu. Iklan, pesanan dan untung jalan di HP-mu, ada sinyal atau tidak.",
  ctaBeta: "Ikut beta Android", ctaLooks: "Lihat 20 tampilannya",
  heroFoot: "Android 8.0 ke atas. Dibuat untuk HP biasa dan internet yang putus-nyambung.",
  bubbleHeld: "Ditahan sampai Sab 21:00", bubblePaid: "Terjual Rp 340.000 · untungmu Rp 160.000",
  howEyebrow: "Cara kerja", howTitle: "Tiga ketukan sampai terposting.",
  howSub: "Posting harus lebih cepat daripada membuka chat AI dan menjelaskan produkmu dari awal lagi.",
  s1T: "Foto", s1D: "Ambil foto atau klip pendek barang apa pun yang kamu jual. Atau pilih banyak sekaligus dari galeri.",
  s2T: "Cek nama dan harga", s2D: "SnapSL mengisi nama, saran harga dan detailnya, lalu membuat iklannya dengan tampilan yang cocok. Yang kamu ketik selalu dipakai.",
  s3T: "Bagikan", s3D: "Kirim ke Story, TikTok atau WhatsApp sebagai gambar, video atau slide. Caption sudah tersalin.",
  adsEyebrow: "Iklan", adsTitle: "Cocok untuk apa pun jualanmu.",
  lkEyebrow: "Tampilan", lkTitle: "Satu barang. Dua puluh tampilan.",
  lkSub: "Sepuluh iklan berturut-turut seharusnya terlihat seperti sepuluh toko berbeda. Satu vibe mengatur seluruh tampilan dalam satu ketukan. Lalu ubah satu bagian saja, sisanya tetap.",
  lkShuffle: "Acak",
  lkCap: "Jaket dan fakta yang sama di setiap gambar, dibuat oleh mesin iklan aplikasinya sendiri. Jaketnya ilustrasi.",
  lf1: "vibe", lf2: "set warna", lf3: "gaya huruf", lf4: "bingkai foto, dan 12 bentuk",
  lt1: "Ubah satu hal saja: warna, huruf, bingkai foto, bentuk, latar atau doodle.",
  lt2: "Yang kamu atur sendiri tidak diubah. Acak, Acak lagi dan Poles membiarkannya.",
  lt3: "Beri hati pada vibe yang kamu suka. Iklan baru lebih sering memakainya, dan tanda hati tetap di HP-mu.",
  lt4: "Simpan campuran sebagai tampilan tokomu: persis sama di setiap iklan, atau warna dan hurufmu tetap dan sisanya diganti-ganti.",
  lt5: "Dari desainku: SnapSL membaca sampai 3 desain milikmu sendiri dan menampilkan produkmu dengan tampilan itu sebelum ada yang berubah.",
  lt6: "Bingkai digambar di sekeliling produk. Produknya sendiri tidak pernah diwarnai ulang atau diberi filter.",
  adsSub: "Makanan, fashion, kecantikan, HP, sneakers, handmade. SnapSL memilih dari tampilan yang cocok dengan barangnya, dan setiap iklan punya satu tugas: membuat pembeli membalas keep.",
  f1: "jenis: gambar, video, slide", f2: "tata letak", f3: "watermark", f4: "ukuran: 9:16, 4:5, 1:1",
  t3: "Hanya angka asli. Harga coret, Sisa 1 dan jumlah terjual diambil dari stokmu sendiri.",
  t4: "Drop banyak: nomori satu drop dari 1 sampai n, dengan satu tampilan atau campuran, dan posting dalam hitungan menit.",
  t5: "@akunmu di setiap iklan, bukan nama kami.",
  t6: "Acak lagi memberi sudut dan tampilan baru untuk barang yang sama dalam satu ketukan.",
  vdEyebrow: "Video", vdTitle: "Iklan video dari foto yang sama.",
  vdSub: "Tanpa aplikasi edit. Pilih cerita, lalu SnapSL memotong adegan, menggerakkan teks dan menambah musik, semuanya di HP-mu.",
  vdCap: "Adegan dari mesin iklan aplikasinya, berurutan. Produknya digambar.",
  vf1: "cerita", vf2: "transisi", vf3: "set transisi, atau pilih per adegan", vf4: "klip terpanjang yang bisa direkam",
  vt1: "Teks tidak menutupi bagian atas dan bawah layar, tempat Instagram dan TikTok menaruh tombolnya sendiri.",
  vt2: "Last call hanya menampilkan batas asli: stok sisa satu, atau waktu tutup PO.",
  vt3: "Musik bawaan, suara pilihanmu, atau tanpa musik.",
  vt4: "Setiap adegan bisa diedit dengan tangan, seperti iklan gambar.",
  realEyebrow: "Produkmu", realTitle: "Produknya tetap asli.",
  realSub: "AI boleh mengubah tempatnya, tidak pernah barangnya. Dan desainmu tetap milikmu.",
  adsCap: "Contoh iklan buatan aplikasi. Produk di dalamnya digambar.",
  realCap: "Iklan memenuhi layar, alatnya di bawah. Emulator, data uji.",
  r1T: "Latar baru, produk sama",
  r1D: "Latar baru menaruh foto aslimu di tempat yang lebih bagus. Kamu bandingkan sebelum dan sesudah, dan foto asli tidak disentuh. Aplikasi bertanya dulu dan memakai 1 gambar AI. Cek iklan di aplikasi lalu menulis Latar buatan AI, bukan Foto asli.",
  r2T: "Poles, kamu yang memutuskan",
  r2D: "AI menulis setiap perubahan beserta alasannya. Matikan yang tidak kamu mau, kunci yang sudah kamu atur, atau pakai versimu sendiri.",
  r3T: "Ubah apa pun dengan tangan",
  r3D: "Ketuk bagian mana pun dari iklan gambar, adegan video atau slide sampul untuk menggeser, mengubah ukuran, mewarnai atau mengetik ulang. Tambah teks, stiker, logo atau label harga sendiri.",
  r4T: "Cek iklan sebelum posting",
  r4D: "Satu chip memberi tahu kalau ada yang perlu diperbaiki, misalnya harga yang sulit dibaca dengan huruf hias, dan memperbaikinya dalam satu ketukan.",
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
  p2T: "Yang diterima AI", p2D: "Salinan kecil fotomu tanpa data lokasi, plus nama, kategori dan harga barang, dan kata-kata yang kamu ketik di mode AI. Tidak pernah harga modalmu. Tidak pernah pembelimu.",
  p3T: "Tanpa pelacakan", p3D: "Tanpa iklan, tanpa analitik dan tanpa pelacak, di aplikasi maupun di situs ini.",
  pvLink: "Baca kebijakan privasi lengkap",
  spEyebrow: "Buatan indie · gratis", spTitle: "Bantu AI-nya tetap jalan.",
  spBody: "SnapSL tanpa iklan dan tanpa paywall. AI butuh biaya, dan makin banyak penjual berarti server makin besar. Dukungan sekecil apa pun membantu SnapSL tetap gratis.",
  spPaypal: "PayPal · dari mana saja", spBank: "Transfer bank · Indonesia",
  spGo1: "Isi otomatis AI, mode AI dan Poles", spGo2: "Latar baru", spGo3: "Server", spSave: "Simpan QR",
  spPaypalHint: "Pindai dengan aplikasi PayPal. Di HP ini? Simpan dulu, lalu buka di PayPal.",
  spBankHint: "BI-FAST kode 542, dari bank atau e-wallet mana pun.",
  spCopy: "Salin nomor rekening", spNote: "Sukarela. Semua fitur tetap gratis untuk semua orang.",
  clFb: "Ada pertanyaan atau ide?", clFbL: "Sampaikan di grup Masukan",
  bFbBtn: "Buka grup Masukan SnapSL",
  clA: "Coba di", clB: "barang berikutnya.",
  ftTrack: "0 pelacak di situs ini", ftHome: "Beranda", ftSupport: "Dukung", ftFeedback: "Masukan", ftPrivacy: "Kebijakan privasi",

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
  bTry2: "Buka Gaya, ketuk beberapa vibe, lalu Acak. Ubah hurufnya saja atau bingkai fotonya saja.",
  bTry5: "Pindah ke Video dan coba cerita seperti Hitung mundur atau Daftar centang.",
  bTry6: "Ubah sesuatu di iklan dengan tangan, lalu coba Poles atau Acak lagi.",
  bTry3: "Catat satu keep, kirim tagihan, lalu tandai lunas.",
  bTry4: "Lihat Hari ini dan Uang. Lalu nyalakan mode pesawat dan ulangi semuanya.",
  bHelpT: "Masalah dan masukan",
  bHelp1: "Muncul App not available? Browser dan aplikasi Play Store harus memakai akun Gmail yang sama dengan yang gabung ke Google Group.",
  bHelp2: "Lebih suka email? Tulis ke", bHelp3: "Tipe HP dan tangkapan layar sangat membantu.",

  yPill: "Berlaku Desember 2026", yTitle: "Kebijakan privasi SnapSL",
  yMeta: "Untuk SnapSL di Android dan iOS (dev.dglabsai.snapsl).",
  y1T: "1. Versi singkat",
  y1D: "SnapSL jalan tanpa akun. Stok, pesanan, pembeli, untung, rekening dan QRIS tetap di HP-mu. Tidak pernah disimpan di server kami dan tidak pernah dijual. Saat kamu memakai AI, salinan kecil fotomu, beberapa fakta barang dan, di mode AI, kata-kata yang kamu ketik keluar dari HP. Bagian 3 merinci semuanya.",
  y2T: "2. Yang tetap di HP-mu",
  y2a: "Stok, pesanan, pembeli dan penjualan: di database terenkripsi. Kuncinya ada di penyimpanan aman HP.",
  y2b: "Foto, cutout dan klip: di folder pribadi aplikasi, tidak ikut cadangan cloud.",
  y2f: "Gaya tersimpan, vibe yang kamu beri hati dan tampilan tokomu: di database terenkripsi. Tanda hati dan tampilan toko tidak pernah dikirim.",
  y2g: "Tips hari pertama mana yang sudah kamu lihat: di folder pribadi aplikasi.",
  y2c: "Rekening: di penyimpanan aman HP. Gambar QRIS: di folder pribadi aplikasi. Keduanya hanya dibagikan saat kamu sendiri menyalin atau mengirimnya.",
  y2d: "Suara yang kamu pilih untuk iklan video: dicampur di HP, tidak pernah dikirim.",
  y2e: "Iklan jadi: disimpan di folder sementara dan dibersihkan setelah dibagikan.",
  y3T: "3. Yang keluar dari HP, dan kapan",
  yh1: "Apa", yh2: "Kapan", yh3: "Persisnya yang dikirim",
  ya1: "Foto", ya2: "AI mengisi barang, merancang iklan atau menyusun pilihan di mode AI",
  ya3: "Satu lembar berisi sampai 4 foto, atau sampai 16 frame dari klip, paling besar 1024 px, tanpa data lokasi dan kamera. Videonya sendiri tidak pernah keluar.",
  yb1: "Satu foto", yb2: "Kamu mengetuk Latar baru",
  yb3: "Foto itu, batas ukuran sama, plus nama barang, kategori, catatan singkatmu, dan tampilan yang kamu pilih beserta dua warnanya.",
  yc1: "Desainmu sendiri", yc2: "Kamu minta SnapSL membaca gaya (Dari desainku, atau Gayaku)", yc3: "Sampai 3 gambar desain milikmu sendiri yang kamu pilih.",
  yd1: "Fakta barang", yd2: "Setiap permintaan AI",
  yd3: "Nama, kategori, harga, harga sebelumnya yang asli, jumlah, petunjuk singkatmu, jumlah terjual di kategori itu bulan ini, waktu tutup PO dan sisa slotnya, bahasa dan mata uangmu, tata letak dan gaya dari 5 iklan terakhirmu, serta nama vibe yang dipakainya (nama tampilan seperti Scrapbook), dengan nomor versi daftar tampilan aplikasi. Tidak pernah harga modal, caption atau tag.",
  ye1: "Desain iklanmu", ye2: "Kamu mengetuk Poles, atau iklan punya bagian yang kamu tambah",
  ye3: "Tata letak, gaya, vibe, alur dan tulisan di iklan, termasuk yang kamu ketik, plus apa yang kamu kunci dan seberapa jauh AI boleh mengubah. Gambar yang kamu tambah tidak pernah dikirim, hanya posisinya.",
  yf1: "Nomor instalasi", yf2: "Setiap permintaan AI, dan saat aplikasi mengecek sisa jatah AI-mu (sekitar sekali sehari)",
  yf3: "Angka acak buatan aplikasi untuk menghitung jatah mingguanmu. Server hanya menyimpan versi tersandinya (hash) di samping penghitung.",
  yg1: "Cek aplikasi", yg2: "Setiap permintaan AI, dan saat aplikasi mengecek sisa jatah AI-mu (sekitar sekali sehari)",
  yg3: "Token singkat yang diperiksa Google (Play Integrity) atau Apple (App Attest), untuk membuktikan permintaan datang dari aplikasi asli. Nilai cek sekali pakai dihapus dalam 180 detik. Di iPhone, kunci publik aplikasi disimpan agar permintaan berikutnya bisa diperiksa.",
  y3N: "Pembeli, pesanan, penjualan, rekening dan QRIS tidak pernah ada dalam permintaan apa pun.",
  y4T: "4. Siapa yang menangani permintaan AI",
  y4a: "Server kami (snapsl-api.dglabs-ai.dev, di Cloudflare) memegang permintaan di memori hanya selama dijawab. Tidak menyimpan foto, fakta barang atau prompt, dan log-nya hanya berisi kode error.",
  y4b: "Server meneruskan permintaan ke OpenRouter, yang mengirimnya ke model AI. Saat ini kami tidak memakai opsi tanpa-penyimpanan OpenRouter, karena model gambarnya tidak menyediakannya. Jadi ketentuan penyedia itu yang menentukan berapa lama mereka menyimpan yang diterimanya. Permintaan tidak membawa nama, akun atau lokasi.",
  y5T: "5. Izin",
  y5a: "Kamera: hanya saat kamu memotret atau merekam klip.",
  y5b: "Mikrofon: hanya saat kamu merekam klip dengan suara.",
  y5c: "Foto dan file: kamu memilihnya lewat pemilih sistem. SnapSL tidak bisa membaca sisa galerimu.",
  y5e: "Simpan ke Foto (iPhone): hanya untuk menyimpan iklan yang kamu pilih. SnapSL tidak bisa membaca fotomu.",
  y5d: "Internet: untuk AI, dan untuk mengecek jatah AI-mu.",
  y6T: "6. Tanpa pelacakan",
  y6D: "Tanpa analitik, tanpa ID iklan, tanpa perangkat lunak iklan, di aplikasi maupun di situs ini. Masukan adalah pesan yang kamu tulis dan kirim sendiri. Jika kamu menulis di Google Group Masukan SnapSL, anggota grup lain bisa membacanya, dan nama akun Google kamu terlihat.",
  y7T: "7. Hapus semuanya",
  y7D: "Di Hari ini, ketuk foto tokomu untuk membuka Toko & pengaturan, lalu ketuk Hapus semua data saya. Database, foto, gaya, suara, data pembayaran tersimpan dan nomor instalasi terhapus dalam satu langkah. Server masih menyimpan versi tersandi nomor instalasi beserta penghitung mingguannya dan, di iPhone, kunci publik aplikasi. Isinya tidak memuat apa pun tentang kamu atau tokomu.",
  y8T: "8. Kontak", y8D: "Pertanyaan atau permintaan soal datamu:",
};

/* Content that script draws, in both languages. */
const ADS = [
  { key: "food", en: ["Food and drinks", "Picnic · pre-order with slots left"], id: ["Makanan & minuman", "Piknik · PO dengan sisa slot"] },
  { key: "fashion", en: ["Fashion", "Thrift rack · a real price drop"], id: ["Fashion", "Rak thrift · turun harga asli"] },
  { key: "beauty", en: ["Beauty", "Bubblegum · sealed, BPOM listed"], id: ["Kecantikan", "Bubblegum · segel, terdaftar BPOM"] },
  { key: "phones", en: ["Phones", "Label maker · specs pinned on the photo"], id: ["HP", "Label maker · spek ditempel di foto"] },
  { key: "sneakers", en: ["Sneakers", "Night market · price first"], id: ["Sneakers", "Pasar malam · harga dulu"] },
  { key: "handmade", en: ["Handmade", "Kopi sore · made by hand, small batch"], id: ["Handmade", "Kopi sore · buatan tangan, batch kecil"] },
  { key: "home", en: ["Home", "Clean shop · works without a cutout"], id: ["Rumah", "Toko rapi · jalan tanpa cutout"] },
  { key: "kpop", en: ["K-pop cards", "Y2K · rare card, first come"], id: ["Kartu K-pop", "Y2K · kartu langka, siapa cepat"] },
  { key: "bag", en: ["Anything else", "Golden hour · new in, with a long name"], id: ["Lainnya", "Golden hour · baru masuk, nama panjang"] },
];

/* The 20 vibes, in the app's order: id, English name, Indonesian name, moods, seasonal. */
const VIBES = [
  ["shop", "Clean shop", "Toko rapi", ["clean"]],
  ["scrap", "Scrapbook", "Scrapbook", ["cute", "retro"]],
  ["y2k", "Y2K", "Y2K", ["retro"]],
  ["zine", "Zine", "Zine", ["bold"]],
  ["coq", "Coquette", "Coquette", ["cute"]],
  ["street", "Street drop", "Street drop", ["bold"]],
  ["pasar", "Pasar promo", "Pasar promo", ["bold", "promo"]],
  ["kopi", "Kopi sore", "Kopi sore", ["retro"]],
  ["film", "Film roll", "Rol film", ["retro"]],
  ["gum", "Bubblegum", "Bubblegum", ["cute"]],
  ["chrome", "Chrome", "Chrome", ["bold"]],
  ["rack", "Thrift rack", "Rak thrift", ["retro"]],
  ["label", "Label maker", "Label maker", ["clean"]],
  ["sunset", "Golden hour", "Golden hour", ["retro"]],
  ["picnic", "Picnic", "Piknik", ["cute"]],
  ["market", "Night market", "Pasar malam", ["bold", "promo"]],
  ["deco", "Deco card", "Kartu deco", ["cute"]],
  ["luxe", "Quiet luxe", "Quiet luxe", ["clean"]],
  ["raya", "Raya", "Raya", ["festive"], true],
  ["harbol", "Harbolnas", "Harbolnas", ["promo", "festive"], true],
];

const MOODS = [
  ["all", "All", "Semua"], ["cute", "Cute", "Imut"], ["bold", "Bold", "Berani"], ["clean", "Clean", "Rapi"],
  ["retro", "Retro", "Retro"], ["promo", "Promo", "Promo"], ["festive", "Festive", "Meriah"],
];

/* Video stories shown as scenes: key, frames, names, the app's one-line description. */
const STORIES = [
  { key: "count", n: 6, en: ["Countdown", "3, 2, 1, then the drop"], id: ["Hitung mundur", "3, 2, 1, lalu produknya muncul"] },
  { key: "check", n: 5, en: ["Checklist", "Facts tick in one by one"], id: ["Daftar centang", "Fakta muncul satu per satu"] },
  { key: "pov", n: 4, en: ["POV", "A caption like a friend wrote it"], id: ["POV", "Teks seperti ditulis temanmu"] },
  { key: "last", n: 4, en: ["Last call", "Only with a real limit"], id: ["Last call", "Hanya kalau ada batas asli"] },
];

const STEP_SHOTS = [
  ["/assets/screens/today.jpg?v=20261220-1", "SnapSL Today screen with Snap an item and Batch drop"],
  ["/assets/screens/details.jpg?v=20261220-1", "SnapSL Check details screen: AI has read three photos and filled in the title, price and size"],
  ["/assets/screens/share.jpg?v=20261220-1", "SnapSL share sheet with the caption and WhatsApp, Instagram story and TikTok"],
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
    ["Cutout pieces, video, slides, music", "Made on your phone.", "Made on your phone.", false],
    ["Vibes, look dials, Shuffle", "On your phone. AI suggests the vibes that fit.", "On your phone.", false],
    ["Editing by hand, Remix", "On your phone.", "On your phone.", false],
    ["From my design", "AI reads up to 3 of your own designs.", "Rests until AI is back. Every vibe and dial still works.", true],
    ["AI mode", "You type what you want. AI gives 3 whole looks and 3 options for each part, to tap. 10 a week, 3 a day at most.", "Rests until AI is back. Six free moods made on your phone: Cute, Bold, Clean, Retro, Promo, Festive.", true],
    ["Enhance", "AI suggests changes. You pick.", "Rests until AI is back. Remix and editing by hand still work.", true],
    ["New scene", "7 a week, 3 a day at most.", "Rests until AI is back. Your real photo is used.", true],
    ["Orders, stock, money", "On your phone.", "On your phone.", false],
  ],
  id: [
    ["Nama, kategori, saran harga", "AI membaca fotomu dan mengisinya.", "Kamu ketik nama dan harga. HP mengisi sisanya.", false],
    ["Iklannya", "Dirancang AI dari fotomu.", "Dirancang di HP-mu. Iklan selalu jadi.", false],
    ["Potongan benda, video, slide, musik", "Dibuat di HP-mu.", "Dibuat di HP-mu.", false],
    ["Vibe, pengaturan tampilan, Acak", "Di HP-mu. AI menyarankan vibe yang cocok.", "Di HP-mu.", false],
    ["Edit dengan tangan, Acak lagi", "Di HP-mu.", "Di HP-mu.", false],
    ["Dari desainku", "AI membaca sampai 3 desain milikmu sendiri.", "Istirahat sampai AI kembali. Semua vibe dan pengaturan tetap jalan.", true],
    ["Mode AI", "Kamu ketik maumu. AI memberi 3 tampilan utuh dan 3 pilihan untuk tiap bagian, tinggal diketuk. 10 seminggu, paling banyak 3 sehari.", "Istirahat sampai AI kembali. Ada enam mood gratis yang dibuat di HP-mu: Imut, Berani, Rapi, Retro, Promo, Meriah.", true],
    ["Poles", "AI memberi saran. Kamu yang memilih.", "Istirahat sampai AI kembali. Acak lagi dan edit tangan tetap jalan.", true],
    ["Latar baru", "7 seminggu, paling banyak 3 sehari.", "Istirahat sampai AI kembali. Foto aslimu yang dipakai.", true],
    ["Pesanan, stok, uang", "Di HP-mu.", "Di HP-mu.", false],
  ],
};

const UI = {
  en: { light: "Light", dark: "Dark", copied: "Copied", copyFail: "Select the number to copy it",
    vibeAlt: "Work jacket ad in the {v} look", shuffled: "Shuffled on the phone. No AI needed.",
    seasonal: "Only when you tap it. Shuffle and AI never pick it.", scene: "Scene {n} of {t}: {s}" },
  id: { light: "Terang", dark: "Gelap", copied: "Tersalin", copyFail: "Pilih nomornya untuk menyalin",
    vibeAlt: "Iklan jaket kerja dengan tampilan {v}", shuffled: "Diacak di HP. Tanpa AI.",
    seasonal: "Hanya kalau kamu ketuk. Acak dan AI tidak pernah memilihnya.", scene: "Adegan {n} dari {t}: {s}" },
};

const ASSET_VER = "20261220-1";
const state = { lang: "en", step: 0, stage: 0, ai: "on", ad: 0, vibe: "scrap", mood: "all", shuffled: false, recent: [], story: "count" };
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
    img.src = `/assets/ads/${ad.key}.webp?v=${ASSET_VER}`;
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

function vibeName(v) { return state.lang === "id" ? v[2] : v[1]; }

function renderVibes() {
  if (!$("vibeGrid")) return;
  const moods = $("moodChips");
  moods.textContent = "";
  MOODS.forEach(([key, en, id]) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "chip";
    chip.textContent = state.lang === "id" ? id : en;
    chip.setAttribute("aria-pressed", String(key === state.mood));
    chip.addEventListener("click", () => { state.mood = key; renderVibes(); });
    moods.appendChild(chip);
  });
  const grid = $("vibeGrid");
  grid.textContent = "";
  VIBES.forEach((v) => {
    if (state.mood !== "all" && !v[3].includes(state.mood)) return;
    const b = document.createElement("button");
    b.type = "button";
    b.className = "vibe";
    b.setAttribute("aria-pressed", String(v[0] === state.vibe));
    const img = document.createElement("img");
    img.src = `/assets/vibes/${v[0]}.webp?v=${ASSET_VER}`;
    img.alt = "";
    img.loading = "lazy";
    const s = document.createElement("span");
    s.textContent = vibeName(v);
    b.append(img, s);
    b.addEventListener("click", () => { state.vibe = v[0]; state.shuffled = false; renderVibes(); });
    grid.appendChild(b);
  });
  const cur = VIBES.find((v) => v[0] === state.vibe);
  $("vibeImg").src = `/assets/vibes/${cur[0]}.webp?v=${ASSET_VER}`;
  $("vibeImg").alt = UI[state.lang].vibeAlt.replace("{v}", vibeName(cur));
  $("vibeName").textContent = vibeName(cur);
  $("vibeNote").textContent = cur[4] ? UI[state.lang].seasonal : state.shuffled ? UI[state.lang].shuffled : "";
}

/* Like the app: never a seasonal vibe, never one of the last five. */
function shuffleVibe() {
  const pool = VIBES.filter((v) => !v[4] && v[0] !== state.vibe && !state.recent.includes(v[0]));
  const pick = pool[Math.floor(Math.random() * pool.length)];
  state.recent = [state.vibe, ...state.recent].slice(0, 5);
  state.vibe = pick[0];
  state.mood = "all";
  state.shuffled = true;
  renderVibes();
}

function renderStory() {
  if (!$("film")) return;
  const chips = $("storyChips");
  chips.textContent = "";
  STORIES.forEach((st) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "chip";
    chip.textContent = st[state.lang][0];
    chip.setAttribute("aria-pressed", String(st.key === state.story));
    chip.addEventListener("click", () => { state.story = st.key; renderStory(); $("film").scrollTo({ left: 0 }); });
    chips.appendChild(chip);
  });
  const cur = STORIES.find((st) => st.key === state.story);
  $("storySub").textContent = cur[state.lang][1];
  const film = $("film");
  film.textContent = "";
  for (let i = 0; i < cur.n; i += 1) {
    const fig = document.createElement("figure");
    fig.className = "frame";
    const img = document.createElement("img");
    img.src = `/assets/video/${cur.key}_${i}.webp?v=${ASSET_VER}`;
    img.alt = UI[state.lang].scene.replace("{n}", i + 1).replace("{t}", cur.n).replace("{s}", cur[state.lang][0]);
    img.loading = "lazy";
    const cap = document.createElement("figcaption");
    cap.textContent = String(i + 1);
    fig.append(img, cap);
    film.appendChild(fig);
  }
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
  renderVibes();
  renderStory();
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
on("vibeShuffle", "click", shuffleVibe);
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
