// Oyun mağazada açılınca adresini buraya yaz; bütün düğmeler kendiliğinden bağlanır.
const MAGAZA = "";

if (MAGAZA) for (const a of document.querySelectorAll(".magaza")) {
  a.href = MAGAZA;
  a.textContent = "Google Play'den indir";
}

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
