const SITE_COPY = {
  home: {
    en: {
      navJourney: "5-Step Loop",
      navWhy: "Why SnapSL",
      navPrivacy: "Privacy",
      heroBadge: "⚡ 90% On-Device · No Login · Zero Watermark",
      heroTitlePrefix: "Snap. Post. Sold.",
      heroTitleAccent: "In 15 Seconds.",
      heroLead:
        "The pocket studio built for solo resellers, thrift flippers, and home-kitchen hustlers. Turn a raw photo into an IG Story or TikTok ad, track multi-stock, send WhatsApp invoices, and count real profit — all offline on your phone.",
      ctaJourney: "See the Real App Flow ↓",
      ctaPrivacy: "Privacy Policy",
      journeyEyebrow: "Real App Journey",
      journeyTitle: "5 apps replaced by 1 fast loop",
      journeySub:
        "Actual screenshots from SnapSL. From snapping your drop to counting net profit — zero spreadsheets, zero friction.",
      step1Title: "Snap & Auto-Tag",
      step1Desc:
        "On-device background cutout + AI fills title, tags, captions, and price. Set single or multi-stock qty in 1 tap.",
      step2Title: "Share Studio",
      step2Desc:
        "7 aesthetic looks, your own @handle, zero SnapSL watermark. Export crisp PNG or 6s Video Ad straight to IG, TikTok & WA.",
      step3Title: "My Stock",
      step3Desc:
        "Offline inventory with x5/x12 stock badges, Sitting 14+ Days nudges, quick stock edits, and 1-tap Restock.",
      step4Title: "Quick Sale",
      step4Desc:
        "Pick quantity sold, attach your saved Static QRIS & bank details, and paste a ready-made WhatsApp invoice in 1 tap.",
      step5Title: "My Profit",
      step5Desc:
        "Real net profit after cost & shipping, total units sold, live sparkline, and your recent flips — no calculator needed.",
      whyEyebrow: "Built Different",
      whyTitle: "Fast, private, and yours",
      bento1Title: "Stays on your phone",
      bento1Desc:
        "Inventory, profit, bank info, and QRIS are encrypted locally (SQLCipher + Keystore/Keychain). No account required.",
      bento2Title: "AI looks once, then forgets",
      bento2Desc:
        "EXIF/GPS location is stripped on-device before any AI scan. Photos are processed in RAM with zero server retention.",
      bento3Title: "Works offline & lightweight",
      bento3Desc:
        "Designed for real-world solo sellers on mid-range Android & iOS devices. Manage stock and close sales even without signal.",
      footerPrivacy: "Privacy Policy",
    },
    id: {
      navJourney: "Alur 5 Langkah",
      navWhy: "Kenapa SnapSL",
      navPrivacy: "Privasi",
      heroBadge: "⚡ 90% Di HP Kamu · Tanpa Login · Tanpa Watermark",
      heroTitlePrefix: "Foto. Posting. Laku.",
      heroTitleAccent: "Cuma 15 Detik.",
      heroLead:
        "Studio saku buat solo reseller, thrift seller, dan jualan rumahan. Ubah foto mentah jadi konten IG Story / TikTok, pantau multi-stok, kirim invoice WhatsApp, dan hitung cuan bersih — semua offline di HP kamu.",
      ctaJourney: "Lihat Alur Asli Aplikasi ↓",
      ctaPrivacy: "Kebijakan Privasi",
      journeyEyebrow: "Alur Nyata Aplikasi",
      journeyTitle: "5 aplikasi diringkas jadi 1 alur cepat",
      journeySub:
        "Tangkapan layar asli dari SnapSL. Dari foto produk sampai hitung cuan bersih — tanpa ribet spreadsheet.",
      step1Title: "Foto & Auto-Tag",
      step1Desc:
        "Hapus background langsung di HP + AI bantu isi judul, tag, caption, dan harga. Atur stok satuan atau banyak dalam 1 ketukan.",
      step2Title: "Share Studio",
      step2Desc:
        "7 gaya estetik, pakai @handle tokomu, tanpa watermark SnapSL. Ekspor PNG tajam atau Video Ad 6 detik ke IG, TikTok & WA.",
      step3Title: "Stok Saya",
      step3Desc:
        "Inventori offline dengan badge stok x5/x12, pengingat Mengendap 14+ Hari, edit stok cepat, dan 1-tap Restok.",
      step4Title: "Catat Terjual",
      step4Desc:
        "Pilih jumlah terjual, siapkan QRIS Statis & rekening tersimpan, lalu tempel invoice WhatsApp siap kirim dalam 1 ketukan.",
      step5Title: "Cuan Saya",
      step5Desc:
        "Untung bersih otomatis setelah modal & ongkir, total pcs terjual, grafik cuan, dan riwayat penjualan terbaru.",
      whyEyebrow: "Dirancang Berbeda",
      whyTitle: "Cepat, privat, dan sepenuhnya milikmu",
      bento1Title: "Tersimpan aman di HP kamu",
      bento1Desc:
        "Stok, cuan, rekening, dan QRIS terenkripsi lokal (SQLCipher + Keystore/Keychain). Tidak perlu buat akun.",
      bento2Title: "AI cek sekali, langsung lupa",
      bento2Desc:
        "Metadata EXIF/GPS dihapus di HP sebelum scan AI. Foto hanya diproses di RAM tanpa disimpan di server.",
      bento3Title: "Ringan & tetap jalan offline",
      bento3Desc:
        "Dibuat untuk HP Android & iOS sehari-hari. Kelola stok dan catat penjualan kapan saja meski tanpa sinyal.",
      footerPrivacy: "Kebijakan Privasi",
    },
  },
  privacy: {
    en: {
      navHome: "Home",
      navPrivacy: "Privacy",
      badge: "🔒 Privacy by Design · Zero Server Retention",
      title: "SnapSL Privacy Policy",
      meta: "Effective Date: December 2026 · Applies to SnapSL Android & iOS (dev.dglabsai.snapsl)",
      s1Title: "1. Plain-Language Summary",
      s1Body:
        "SnapSL is built to run 90% on your device with no user account required. Your inventory, prices, profit records, buyer handles, bank details, and Static QRIS image stay locked privately on your phone — never stored on our servers and never sold to third parties.",
      s2Title: "2. What Data Exists & Where It Lives",
      thData: "Data Element",
      thWhere: "Stored Where",
      thLeaves: "Leaves Device?",
      thRetention: "Retention",
      r1Name: "Product Photos & Cutouts",
      r1Where: "On-device private app sandbox (excluded from cloud backup)",
      r1Leaves:
        "Only compressed (≤1024px), EXIF/GPS-stripped JPEG if you trigger AI Auto-Tag or AI Scene",
      r1Ret: "On device until deleted; 0 seconds on API server",
      r2Name: "Product Videos",
      r2Where: "On-device private app sandbox",
      r2Leaves:
        "Never. Videos are recorded & composited 100% on-device (optional AI Auto-Tag sends only 1 stripped keyframe)",
      r2Ret: "On device until deleted",
      r3Name: "Inventory & Sales History",
      r3Where:
        "On-device SQLCipher encrypted SQLite (key in hardware Keystore/Keychain)",
      r3Leaves: "Never",
      r3Ret: "Until deleted by you",
      r4Name: "Bank Details & Static QRIS",
      r4Where:
        "Bank text in hardware Keystore/Keychain; QRIS image in private sandbox",
      r4Leaves:
        "Never (only shared when you manually copy WA text or share QRIS)",
      r4Ret: "Until updated or wiped by you",
      r5Name: "AI Vision / Scene Requests",
      r5Where:
        "Processed ephemerally in RAM via snapsl-api.dglabs-ai.dev (TLS 1.3)",
      r5Leaves:
        "Forwarded to configured AI inference provider without EXIF/GPS or user identity",
      r5Ret: "0 seconds on SnapSL servers (zero disk/log retention)",
      r6Name: "App Attestation & Anti-Replay",
      r6Where: "Short-lived cryptographic hashes in Cloudflare Durable Objects",
      r6Leaves:
        "Google Play Integrity (Android) / Apple App Attest (iOS) tokens strictly to prevent API abuse",
      r6Ret: "Auto-pruned within 180 seconds; zero PII, zero ad tracking",
      s3Title: "3. Device Permissions",
      p1: "Camera: Requested only when you snap a product photo or record a short product clip.",
      p2: "Microphone: Requested only if you record a product video with audio.",
      p3: "Photo Library / Gallery: Uses system Photo Picker (no full gallery read permission) and Add-Only save when you export cards or videos.",
      s4Title: "4. Your Privacy Rights & Data Control",
      s4Body:
        "Wherever you use SnapSL in the world, you retain full ownership and control over your data. SnapSL is built on universal privacy principles — data minimization, on-device encryption, zero ad tracking (no IDFA/AAID), and no user accounts or cross-app profiling.",
      s4Delete:
        "Instant Right to Erasure: Open SnapSL → Profile → App Settings → Delete All My Data to permanently wipe your encrypted SQLite database, private photos/QRIS, ephemeral exports, and Keystore/Keychain entries in a single action.",
      s5Title: "5. Contact",
      s5Lead: "Questions or privacy requests? Email us at ",
    },
    id: {
      navHome: "Beranda",
      navPrivacy: "Privasi",
      badge: "🔒 Privasi Utama · Nol Penyimpanan Server",
      title: "Kebijakan Privasi SnapSL",
      meta: "Berlaku sejak: Desember 2026 · Berlaku untuk SnapSL Android & iOS (dev.dglabsai.snapsl)",
      s1Title: "1. Ringkasan Sederhana",
      s1Body:
        "SnapSL dirancang berjalan 90% langsung di perangkat kamu tanpa perlu membuat akun. Stok, harga, catatan cuan, nama pembeli, info rekening, dan gambar QRIS Statis terkunci aman di HP kamu — tidak pernah disimpan di server kami dan tidak pernah dijual ke pihak ketiga.",
      s2Title: "2. Jenis Data & Lokasi Penyimpanan",
      thData: "Elemen Data",
      thWhere: "Lokasi Simpan",
      thLeaves: "Keluar dari HP?",
      thRetention: "Masa Simpan",
      r1Name: "Foto Produk & Cutout",
      r1Where: "Sandbox privat di perangkat (dikecualikan dari backup cloud)",
      r1Leaves:
        "Hanya JPEG terkompresi (≤1024px) tanpa EXIF/GPS saat kamu memakai AI Auto-Tag atau AI Scene",
      r1Ret: "Di HP sampai dihapus; 0 detik di server API",
      r2Name: "Video Produk",
      r2Where: "Sandbox privat di perangkat",
      r2Leaves:
        "Tidak pernah. Video direkam & dirender 100% di HP (AI Auto-Tag opsional hanya mengirim 1 frame tanpa EXIF)",
      r2Ret: "Di HP sampai dihapus",
      r3Name: "Inventori & Riwayat Penjualan",
      r3Where:
        "SQLite terenkripsi SQLCipher di perangkat (kunci di Keystore/Keychain)",
      r3Leaves: "Tidak pernah",
      r3Ret: "Sampai dihapus oleh kamu",
      r4Name: "Info Rekening & QRIS Statis",
      r4Where:
        "Teks rekening di Keystore/Keychain; gambar QRIS di sandbox privat",
      r4Leaves:
        "Tidak pernah (hanya dibagikan saat kamu menyalin teks WA atau membagikan QRIS secara manual)",
      r4Ret: "Sampai diperbarui atau dihapus oleh kamu",
      r5Name: "Permintaan AI Vision / Scene",
      r5Where:
        "Diproses sementara di RAM melalui snapsl-api.dglabs-ai.dev (TLS 1.3)",
      r5Leaves:
        "Diteruskan ke penyedia AI tanpa EXIF/GPS maupun identitas pengguna",
      r5Ret: "0 detik di server SnapSL (tanpa log/disk)",
      r6Name: "Atestasi Aplikasi & Anti-Replay",
      r6Where: "Hash kriptografi singkat di Cloudflare Durable Objects",
      r6Leaves:
        "Token Google Play Integrity (Android) / Apple App Attest (iOS) khusus untuk mencegah penyalahgunaan API",
      r6Ret: "Otomatis dihapus dalam 180 detik; nol PII, nol pelacakan iklan",
      s3Title: "3. Izin Perangkat",
      p1: "Kamera: Hanya diminta saat kamu memotret produk atau merekam video produk singkat.",
      p2: "Mikrofon: Hanya diminta jika kamu merekam video produk dengan audio.",
      p3: "Galeri / Foto: Menggunakan Photo Picker sistem (tanpa izin baca seluruh galeri) dan izin simpan saja saat ekspor kartu/video.",
      s4Title: "4. Hak Privasi & Kendali Data Kamu",
      s4Body:
        "Di mana pun kamu menggunakan SnapSL, kamu memegang kepemilikan dan kendali penuh atas datamu. SnapSL dibangun dengan prinsip privasi universal — minimalisasi data, enkripsi lokal di perangkat, nol pelacakan iklan (tanpa IDFA/AAID), serta tanpa akun pengguna maupun pelacakan lintas aplikasi.",
      s4Delete:
        "Hak Hapus Data Seketika: Buka SnapSL → Profil → Pengaturan Aplikasi → Hapus Semua Data Saya untuk menghapus permanen database SQLite terenkripsi, foto privat/QRIS, ekspor sementara, dan data Keystore/Keychain dalam satu tindakan.",
      s5Title: "5. Kontak",
      s5Lead: "Ada pertanyaan atau permintaan privasi? Hubungi kami di ",
    },
  },
};

(function initSite() {
  const page = document.body.getAttribute("data-page") || "home";
  const pageCopy = SITE_COPY[page] || SITE_COPY.home;

  function applyLang(lang) {
    const dict = pageCopy[lang] || pageCopy.en;
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-lang") === lang);
    });
  }

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyLang(btn.getAttribute("data-lang"));
    });
  });

  if (navigator.language && navigator.language.toLowerCase().startsWith("id")) {
    applyLang("id");
  }

  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
