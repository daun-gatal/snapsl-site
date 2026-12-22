/* SnapSL site. Page text lives in the HTML. This file holds only what script draws, in both languages. */

/* Content that script draws, in both languages. */
const ADS = [
  { key: "food", en: ["Food and drinks", "Warung board · pre-order with slots left"], id: ["Makanan & minuman", "Papan warung · PO dengan sisa slot"] },
  { key: "fashion", en: ["Fashion", "Street drop · a real price drop"], id: ["Fashion", "Street drop · turun harga asli"] },
  { key: "beauty", en: ["Beauty", "Swatch card · price first"], id: ["Kecantikan", "Kartu swatch · harga dulu"] },
  { key: "phones", en: ["Phones", "Spec sheet · facts pinned on the phone"], id: ["HP", "Lembar spek · fakta ditempel di HP-nya"] },
  { key: "sneakers", en: ["Sneakers", "Big letters · the size says it all"], id: ["Sneakers", "Huruf jumbo · ukurannya paling besar"] },
  { key: "handmade", en: ["Handmade", "Organic · small and calm"], id: ["Handmade", "Organik · kecil dan tenang"] },
  { key: "home", en: ["Home", "Editorial · works without a cutout"], id: ["Rumah", "Editorial · jalan tanpa cutout"] },
  { key: "kpop", en: ["K-pop cards", "Y2K · rare card, first come"], id: ["Kartu K-pop", "Y2K · kartu langka, siapa cepat"] },
  { key: "bag", en: ["Anything else", "Golden hour · new in, with a long name"], id: ["Lainnya", "Golden hour · baru masuk, nama panjang"] },
];

/* The 60 vibes, in the app's order: id, English name, Indonesian name, group. */
const VIBES = [
  ["shop", "Clean shop", "Toko rapi", "looks"],
  ["scrap", "Scrapbook", "Scrapbook", "looks"],
  ["y2k", "Y2K", "Y2K", "looks"],
  ["zine", "Zine", "Zine", "looks"],
  ["coq", "Coquette", "Coquette", "looks"],
  ["street", "Street drop", "Street drop", "looks"],
  ["pasar", "Pasar promo", "Pasar promo", "trade"],
  ["kopi", "Kopi sore", "Kopi sore", "trade"],
  ["film", "Film roll", "Rol film", "looks"],
  ["gum", "Bubblegum", "Bubblegum", "looks"],
  ["chrome", "Chrome", "Chrome", "looks"],
  ["rack", "Thrift rack", "Rak thrift", "trade"],
  ["label", "Label maker", "Label maker", "trade"],
  ["sunset", "Golden hour", "Golden hour", "looks"],
  ["picnic", "Picnic", "Piknik", "looks"],
  ["market", "Night market", "Pasar malam", "trade"],
  ["deco", "Deco card", "Kartu deco", "looks"],
  ["luxe", "Quiet luxe", "Quiet luxe", "looks"],
  ["raya", "Raya", "Raya", "occasions"],
  ["harbol", "Harbolnas", "Harbolnas", "occasions"],
  ["bling", "Bedazzled", "Bling", "looks"],
  ["kolase", "Cut-out collage", "Kolase", "looks"],
  ["whimsy", "Whimsical", "Lucu-lucu", "looks"],
  ["gothic", "Dark gothic", "Gotik", "looks"],
  ["editorial", "Editorial", "Editorial", "looks"],
  ["jumbo", "Big letters", "Huruf jumbo", "looks"],
  ["surreal", "Surreal", "Surreal", "looks"],
  ["organic", "Organic", "Organik", "looks"],
  ["lokal", "Local flavour", "Rasa lokal", "looks"],
  ["maksi", "Maximalist", "Maksimal", "looks"],
  ["notes", "Notes app", "Catatan HP", "looks"],
  ["moss", "Moss", "Lumut", "looks"],
  ["grime", "Cyber grime", "Cyber grime", "looks"],
  ["royalberry", "Royalberry", "Royalberry", "looks"],
  ["pixie", "Pixie dust", "Pixie dust", "looks"],
  ["fotokopi", "Hard copy", "Fotokopi", "looks"],
  ["palazzo", "Palazzo pop", "Palazzo pop", "looks"],
  ["bakery", "Home bakery", "Dapur kue", "trade"],
  ["warung", "Warung board", "Papan warung", "trade"],
  ["specsheet", "Spec sheet", "Lembar spek", "trade"],
  ["sneakerbox", "Sneaker box", "Kotak sepatu", "trade"],
  ["binder", "Card binder", "Binder kartu", "trade"],
  ["skinshelf", "Skincare shelf", "Rak skincare", "trade"],
  ["swatch", "Swatch card", "Kartu swatch", "trade"],
  ["gadget", "Gadget desk", "Meja gadget", "trade"],
  ["carelabel", "Care label", "Label cuci", "trade"],
  ["nasikotak", "Lunch box", "Nasi kotak", "trade"],
  ["newyear", "New year", "Tahun Baru", "occasions"],
  ["imlek", "Lunar new year", "Imlek", "occasions"],
  ["valentine", "Valentine", "Valentine", "occasions"],
  ["ramadan", "Ramadan", "Ramadan", "occasions"],
  ["easter", "Easter", "Paskah", "occasions"],
  ["adha", "Eid al-Adha", "Iduladha", "occasions"],
  ["merdeka", "Independence day", "17 Agustus", "occasions"],
  ["batik", "Batik day", "Hari Batik", "occasions"],
  ["dbldate", "Double date", "Tanggal kembar", "occasions"],
  ["payday", "Payday", "Gajian", "occasions"],
  ["school", "Back to school", "Tahun ajaran baru", "occasions"],
  ["natal", "Christmas", "Natal", "occasions"],
  ["ibu", "Mother's day", "Hari Ibu", "occasions"],
];

const GROUPS = [
  ["looks", "Aesthetics", "Estetika"], ["trade", "By trade", "Per jualan"],
  ["occasions", "Occasions", "Momen"], ["all", "All", "Semua"],
];

/* Rows of five takes, each framing the jacket another way. Occasion vibes never appear here. */
const TAKES = [
  ["street", "luxe", "pixie", "warung", "kolase"],
  ["scrap", "swatch", "gadget", "moss", "bling"],
  ["jumbo", "editorial", "label", "sunset", "lokal"],
  ["zine", "specsheet", "coq", "sneakerbox", "royalberry"],
];

/* Video stories shown as scenes: key, frames, names, the app's one-line description. */
const STORIES = [
  { key: "count", n: 6, en: ["Countdown", "3, 2, 1, then the drop"], id: ["Hitung mundur", "3, 2, 1, lalu produknya muncul"] },
  { key: "specs", n: 5, en: ["Spec rundown", "Three specs, then the price"], id: ["Rangkuman spek", "Tiga spek, lalu harga"] },
  { key: "whyprice", n: 5, en: ["Why this price", "Two reasons, then the price"], id: ["Kenapa harga segini", "Dua alasan, lalu harga"] },
  { key: "firstlook", n: 6, en: ["First look", "A first look, then the details"], id: ["Lihat pertama", "Lihat sekilas, lalu detail"] },
];

const STEP_SHOTS = [
  ["/assets/screens/today.jpg?v=20261223-1", "SnapSL Today screen with Snap an item and Batch drop", "Layar Hari ini di SnapSL dengan tombol foto barang dan drop banyak"],
  ["/assets/screens/details.jpg?v=20261223-1", "SnapSL Check details screen: the product is outlined in the photo, and the title and price are filled in", "Layar Cek detail di SnapSL: produk ditandai di foto, nama dan harga sudah terisi"],
  ["/assets/screens/takes.jpg?v=20261223-1", "SnapSL Make ad screen: the finished ad with a row of five takes under it, and Share at the top", "Layar Buat iklan di SnapSL: iklan jadi dengan lima versi di bawahnya, tombol bagikan di atas"],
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
    ["Finding your product", "AI says where it is. Your phone cuts it out.", "The phone marks the biggest thing near the centre. Tap to change it.", false],
    ["The ad, and its takes", "Planned by AI from your photos.", "Planned on your phone. An ad always comes out.", false],
    ["Cutout, video, slides, music", "Made on your phone.", "Made on your phone.", false],
    ["Vibes, look dials, Shuffle", "On your phone. AI suggests the vibes that fit.", "On your phone.", false],
    ["Editing by hand, Remix", "On your phone.", "On your phone.", false],
    ["From my design", "AI reads up to 3 of your own designs.", "Rests until AI is back. Every vibe and dial still works.", true],
    ["Enhance", "AI suggests changes. You pick.", "Rests until AI is back. Remix and editing by hand still work.", true],
    ["New scene", "7 a week, 3 a day at most.", "Rests until AI is back. Your real photo is used.", true],
    ["Orders, stock, money", "On your phone.", "On your phone.", false],
  ],
  id: [
    ["Nama, kategori, saran harga", "AI membaca fotomu dan mengisinya.", "Kamu ketik nama dan harga. HP mengisi sisanya.", false],
    ["Menemukan produkmu", "AI menunjukkan letaknya. HP yang memotongnya.", "HP menandai benda terbesar di tengah. Ketuk untuk mengubahnya.", false],
    ["Iklan dan versinya", "Dirancang AI dari fotomu.", "Dirancang di HP-mu. Iklan selalu jadi.", false],
    ["Cutout, video, slide, musik", "Dibuat di HP-mu.", "Dibuat di HP-mu.", false],
    ["Vibe, pengaturan tampilan, Acak", "Di HP-mu. AI menyarankan vibe yang cocok.", "Di HP-mu.", false],
    ["Edit dengan tangan, Acak lagi", "Di HP-mu.", "Di HP-mu.", false],
    ["Dari desainku", "AI membaca sampai 3 desain milikmu sendiri.", "Istirahat sampai AI kembali. Semua vibe dan pengaturan tetap jalan.", true],
    ["Poles", "AI memberi saran. Kamu yang memilih.", "Istirahat sampai AI kembali. Acak lagi dan edit tangan tetap jalan.", true],
    ["Latar baru", "7 seminggu, paling banyak 3 sehari.", "Istirahat sampai AI kembali. Foto aslimu yang dipakai.", true],
    ["Pesanan, stok, uang", "Di HP-mu.", "Di HP-mu.", false],
  ],
};

const UI = {
  en: { light: "Light", dark: "Dark", copied: "Copied", copyFail: "Select the number to copy it",
    vibeAlt: "Work jacket ad in the {v} look", shuffled: "Shuffled on the phone. No AI needed.",
    seasonal: "Shows up near its date. Shuffle and AI never pick it.", search: "Search by name", take: "Take {n} of 5: {v}", scene: "Scene {n} of {t}: {s}" },
  id: { light: "Terang", dark: "Gelap", copied: "Tersalin", copyFail: "Pilih nomornya untuk menyalin",
    vibeAlt: "Iklan jaket kerja dengan tampilan {v}", shuffled: "Diacak di HP. Tanpa AI.",
    seasonal: "Muncul menjelang tanggalnya. Acak dan AI tidak pernah memilihnya.", search: "Cari nama", take: "Versi {n} dari 5: {v}", scene: "Adegan {n} dari {t}: {s}" },
};

const ASSET_VER = "20261223-1";
/* The address decides the language: / is English, /id/ is Indonesian. */
const state = { lang: document.documentElement.lang === "id" ? "id" : "en", step: 0, stage: 0, ai: "on", ad: 0, vibe: "scrap", group: "looks", query: "", takes: 0, take: 0, shuffled: false, recent: [], story: "count" };
const $ = (id) => document.getElementById(id);
const all = (sel) => Array.from(document.querySelectorAll(sel));
const on = (id, type, fn) => { const el = $(id); if (el) el.addEventListener(type, fn); };

function setPressed(sel, attr, value) {
  all(sel).forEach((b) => b.setAttribute("aria-pressed", String(b.getAttribute(attr) === String(value))));
}

function renderTheme() {
  const dark = getComputedStyle(document.documentElement).colorScheme.includes("dark");
  $("themeBtn").textContent = dark ? UI[state.lang].light : UI[state.lang].dark;
}

function renderStep() {
  if (!$("stepImg")) return;
  setPressed("[data-step]", "data-step", state.step);
  $("stepImg").src = STEP_SHOTS[state.step][0];
  $("stepImg").alt = STEP_SHOTS[state.step][state.lang === "id" ? 2 : 1];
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

function renderTakes() {
  if (!$("takesRow")) return;
  const row = $("takesRow");
  row.textContent = "";
  TAKES[state.takes].forEach((id, i) => {
    const v = VIBES.find((x) => x[0] === id);
    const b = document.createElement("button");
    b.type = "button";
    b.className = "take";
    b.setAttribute("aria-pressed", String(i === state.take));
    const img = document.createElement("img");
    img.src = `/assets/vibes/${id}.webp?v=${ASSET_VER}`;
    img.alt = UI[state.lang].vibeAlt.replace("{v}", vibeName(v));
    img.loading = "lazy";
    b.append(img);
    b.addEventListener("click", () => { state.take = i; markTake(); });
    row.appendChild(b);
  });
  markTake();
}

function markTake() {
  Array.from($("takesRow").children).forEach((b, i) => b.setAttribute("aria-pressed", String(i === state.take)));
  const v = VIBES.find((x) => x[0] === TAKES[state.takes][state.take]);
  $("takeSub").textContent = UI[state.lang].take.replace("{n}", state.take + 1).replace("{v}", vibeName(v));
}

/* A search looks through all 60, in both languages, whatever group is open. */
function shownVibes() {
  const q = state.query.trim().toLowerCase();
  if (q) return VIBES.filter((v) => `${v[1]} ${v[2]}`.toLowerCase().includes(q));
  return VIBES.filter((v) => state.group === "all" || v[3] === state.group);
}

function renderVibes() {
  if (!$("vibeGrid")) return;
  const chips = $("groupChips");
  chips.textContent = "";
  GROUPS.forEach(([key, en, id]) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "chip";
    chip.textContent = state.lang === "id" ? id : en;
    chip.setAttribute("aria-pressed", String(!state.query.trim() && key === state.group));
    chip.addEventListener("click", () => {
      state.group = key;
      state.query = "";
      $("vibeSearch").value = "";
      renderVibes();
      $("vibeGrid").scrollTop = 0;
    });
    chips.appendChild(chip);
  });
  $("vibeSearch").placeholder = UI[state.lang].search;
  $("vibeSearch").setAttribute("aria-label", UI[state.lang].search);
  const grid = $("vibeGrid");
  const list = shownVibes();
  grid.textContent = "";
  grid.hidden = !list.length;
  $("vibeNone").hidden = list.length > 0;
  list.forEach((v) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "vibe";
    b.dataset.vibe = v[0];
    const img = document.createElement("img");
    img.src = `/assets/vibes/t/${v[0]}.webp?v=${ASSET_VER}`;
    img.alt = "";
    img.loading = "lazy";
    const s = document.createElement("span");
    s.textContent = vibeName(v);
    b.append(img, s);
    b.addEventListener("click", () => { state.vibe = v[0]; state.shuffled = false; markVibe(); });
    grid.appendChild(b);
  });
  markVibe();
}

function markVibe() {
  all("#vibeGrid .vibe").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.vibe === state.vibe)));
  const cur = VIBES.find((v) => v[0] === state.vibe);
  $("vibeImg").src = `/assets/vibes/${cur[0]}.webp?v=${ASSET_VER}`;
  $("vibeImg").alt = UI[state.lang].vibeAlt.replace("{v}", vibeName(cur));
  $("vibeName").textContent = vibeName(cur);
  $("vibeNote").textContent = cur[3] === "occasions" ? UI[state.lang].seasonal : state.shuffled ? UI[state.lang].shuffled : "";
}

/* Like the app: never a seasonal vibe, never one of the last five. */
function shuffleVibe() {
  const pool = VIBES.filter((v) => v[3] !== "occasions" && v[0] !== state.vibe && !state.recent.includes(v[0]));
  const pick = pool[Math.floor(Math.random() * pool.length)];
  state.recent = [state.vibe, ...state.recent].slice(0, 5);
  state.vibe = pick[0];
  state.shuffled = true;
  markVibe();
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
  renderTheme();
  renderStep();
  renderAds();
  renderTakes();
  renderVibes();
  renderStory();
  renderOrder();
  renderAi();
}

/* Remember a language the visitor picked; theme.js uses it on the next visit. */
all("[data-lang]").forEach((a) => ["click", "auxclick"].forEach((type) => a.addEventListener(type, () => {
  try { localStorage.setItem("snapsl-lang", a.dataset.lang); } catch (_) { /* storage may be off */ }
})));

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
on("vibeSearch", "input", () => { state.query = $("vibeSearch").value; renderVibes(); });
on("takesMore", "click", () => { state.takes = (state.takes + 1) % TAKES.length; state.take = 0; renderTakes(); });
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

const copyLabel = $("copyAcct") ? $("copyAcct").textContent : "";
on("copyAcct", "click", async () => {
  const btn = $("copyAcct");
  const label = copyLabel;
  try {
    await navigator.clipboard.writeText($("acct").textContent.replace(/\s/g, ""));
    btn.textContent = UI[state.lang].copied;
  } catch (_) {
    btn.textContent = UI[state.lang].copyFail;
  }
  setTimeout(() => { btn.textContent = label; }, 1800);
});

renderAll();
