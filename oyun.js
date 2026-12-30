// Oyun mağazada açılınca adresini buraya yaz; bütün düğmeler kendiliğinden bağlanır.
const MAGAZA = "";

if (MAGAZA) for (const a of document.querySelectorAll(".magaza")) {
  a.href = MAGAZA;
  a.textContent = "Google Play'den indir";
}

// Android testi. Google testi onaylayınca TEST_ACIK'ı true yap: 2. ve 3. adım açılır.
const TEST_ACIK = false;
const GRUP_ACIK = false;    // test grubu kurulunca true
const LINK = {
  grup: "https://groups.google.com/g/kopek-ciftligi-testciler/about",
  test: "https://play.google.com/apps/testing/com.kopekciftligi.oyun",
  play: "https://play.google.com/store/apps/details?id=com.kopekciftligi.oyun",
};
for (const a of document.querySelectorAll("[data-link]")) {
  if (a.dataset.link === "grup" ? GRUP_ACIK : TEST_ACIK) a.href = LINK[a.dataset.link];
  else { a.textContent = "Yakında açılacak"; a.setAttribute("aria-disabled", "true"); }
}
const bekle = document.querySelector(".bekle");
bekle.hidden = TEST_ACIK;
if (!GRUP_ACIK) bekle.textContent = "Test hazırlanıyor. Düğmeler çok yakında burada açılacak.";

// Instagram gibi uygulamaların içindeki tarayıcıda Google girişi engellenebilir: Android'de Chrome'a geçirir.
const ua = navigator.userAgent;
if (/Android/.test(ua) && /Instagram|FBAN|FBAV|FB_IAB|musical_ly|Bytedance|; wv\)/.test(ua)) {
  const u = location.origin + location.pathname + "?katil";
  for (const k of document.querySelectorAll(".chrome")) {
    k.hidden = false;
    k.querySelector("a").href = u.replace(/^https?:/, "intent:") + "#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=" + encodeURIComponent(u) + ";end";
  }
}
if (new URLSearchParams(location.search).has("katil")) document.getElementById("test").scrollIntoView({ behavior: "instant" });

// Değerler oyundaki scripts/breeds.gd ile aynıdır: güç, hız, dayanıklılık, koruma.
const IRK = {
  kangal: ["Kangal", [66, 56, 70, 74], "Sürünün başında durur. Gücü ve dayanıklılığı dengelidir, kapıyı ona emanet et."],
  akbas: ["Akbaş", [58, 62, 66, 70], "Kangaldan biraz hafif, biraz daha çevik. İlk köpek için iyi bir başlangıç."],
  alman: ["Alman Kurdu", [60, 68, 66, 72], "Koşuda da bekçilikte de iş görür. Ne öğretirsen onu olur."],
  tazi: ["Türk Tazısı", [38, 88, 62, 30], "Pistin sahibi. Bekçilik bekleme, yarışta arkasına bakmaz."],
  malakli: ["Aksaray Malaklısı", [82, 42, 64, 78], "Ağır ve iri. Ağırlık çekmede öne çıkar, acele ettirmeye gelmez."],
  alabay: ["Alabay", [82, 46, 70, 80], "Kurt indiğinde duvarın başında görmek isteyeceğin köpek."],
};
const secim = document.querySelector(".secim"), resim = document.getElementById("irk-resim");
const satir = [...document.querySelectorAll(".deger dd")];

function goster(id) {
  const [ad, deger, not] = IRK[id];
  document.getElementById("irk-ad").textContent = ad;
  document.getElementById("irk-not").textContent = not;
  resim.src = `a/${id}.webp`;
  resim.alt = ad;
  satir.forEach((s, i) => {
    s.style.setProperty("--d", deger[i] / 100);
    s.querySelector("b").textContent = deger[i];
  });
  for (const b of secim.children) b.setAttribute("aria-pressed", b.dataset.id === id);
}
for (const id in IRK) {
  const b = document.createElement("button");
  b.type = "button";
  b.dataset.id = id;
  b.textContent = IRK[id][0];
  b.onclick = () => goster(id);
  secim.append(b);
}
resim.onload = () => { resim.removeAttribute("width"); resim.removeAttribute("height"); };
goster("kangal");

// Filmler yalnız ekrandayken oynar; hareket istemeyende hiç oynamaz.
const dur = matchMedia("(prefers-reduced-motion: reduce)").matches;
const goz = new IntersectionObserver((l) => l.forEach((x) => (x.isIntersecting && !dur ? x.target.play().catch(() => {}) : x.target.pause())), { threshold: 0.2 });
for (const v of document.querySelectorAll("video")) {
  if (dur) v.removeAttribute("autoplay");
  goz.observe(v);
}
