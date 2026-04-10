/* == DECLARATION DES VARIABLES */

const slides = [
  {
    eyebrow: {
      text: "Bienvenue à l'INSITEC",
      cls: "eyebrow-green",
      dot: "dot-green",
    },
    title: "Formez-vous<br> pour<em>l'Afrique<br> de demain</em>",
    desc: "L'Institut supérieur de l'Innovation et de Technologie forme les techniciens et ingénieurs de demain à Yaoundé depuis 2020. Une pédagogie tournée vers le métier, une insertion garantie.",
    btn1: { label: "Me préinscrire", color: "#1a5c2a", text: "#fff" },
    btn2: { label: "Découvrir nos formations", icon: true },
    card: {
      icon: "🏛️",
      iconBg: "rgba(45,138,78,.22)",
      title: "INSITEC · Yaoundé",
      sub: "Institut supérieur agréé MINESUP",
      rows: [
        { key: "Fondé en", val: "2020" },
        { key: "Cycles", val: "BTS · Licence · Master" },
        { key: "Campus", val: "Nkomo, Ekounou" },
        { key: "Agrément", val: "N° 20-00386/MINESUP" },
      ],
      badge: {
        label: "Établissement officiel",
        bg: "rgba(45,138,78,.20)",
        color: "#a8e6ba",
        border: "rgba(45,138,78,.30)",
      },
    },
  },
  {
    eyebrow: {
      text: "Génie Informatique · BTS & Licence",
      cls: "eyebrow-blue",
      dot: "dot-blue",
    },
    title: "Le code, <em>votre</br> Passeport</em> vers </br>le futur",
    desc: "Programmation, développement web et mobile, cybersécurité, réseaux — maîtrisez les outils du numérique en 2 ans de formation intensive avec 40% de travaux pratiques.",
    btn1: { label: "Voir la formation", color: "#1d4ed8", text: "#fff" },
    btn2: { label: "Déposer ma candidature", icon: true },
    card: {
      icon: "💻",
      iconBg: "rgba(37,99,235,.22)",
      title: "BTS Génie Informatique",
      sub: "Formation · 2 ans · Bac+2",
      rows: [
        { key: "Durée", val: "4 semestres" },
        { key: "TP & Projets", val: "40% des heures" },
        { key: "Stage", val: "100% garanti" },
        { key: "Débouchés", val: "Dev, Réseaux, Sécu" },
      ],
      badge: {
        label: "Inscriptions ouvertes",
        bg: "rgba(37,99,235,.18)",
        color: "#93c5fd",
        border: "rgba(37,99,235,.28)",
      },
    },
  },
  {
    eyebrow: {
      text: "Génie Électrique & Thermique",
      cls: "eyebrow-gold",
      dot: "dot-gold",
    },
    title: "<em>Électrifiez</em> </br>votre avenir",
    desc: "Électrotechnique, installations photovoltaïques, automatisme industriel — l'INSITEC vous prépare aux métiers de l'énergie et de l'électricité en pleine croissance en Afrique.",
    btn1: { label: "Voir la formation", color: "#c8922a", text: "#fff" },
    btn2: { label: "Formation gratuite disponible", icon: false },
    card: {
      icon: "☀️",
      iconBg: "rgba(200,146,42,.22)",
      title: "BTS Génie Électrique",
      sub: "Formation · 2 ans · Bac+2",
      rows: [
        { key: "Spécialité", val: "Photovoltaïque & Auto." },
        { key: "Ateliers", val: "Matériel professionnel" },
        { key: "Stage", val: "En entreprise partenaire" },
        { key: "Poursuite", val: "Licence Pro. disponible" },
      ],
      badge: {
        label: "Formation solaire gratuite",
        bg: "rgba(200,146,42,.18)",
        color: "#e8b84b",
        border: "rgba(200,146,42,.28)",
      },
    },
  },
  {
    eyebrow: {
      text: "Mobilité Internationale · Bourse disponible",
      cls: "eyebrow-white",
      dot: "dot-white",
    },
    title: "<em>Votre diplôme</em><br> ouvre des portes<br> <em>partout</em>",
    desc: "Les meilleurs diplômés de l'INSITEC bénéficient d'une bourse pour poursuivre leurs études à l'École Supérieure Polytechnique de Sfax en Tunisie. Votre excellence mérite une reconnaissance internationale.",
    btn1: { label: "En savoir plus", color: "#1a5c2a", text: "#fff" },
    btn2: { label: "Voir les conditions", icon: true },
    card: {
      icon: "🌍",
      iconBg: "rgba(255,255,255,.14)",
      title: "Bourse Internationale",
      sub: "ESP Sfax · Tunisie",
      rows: [
        { key: "Partenaire", val: "École Sup. Polytechnique" },
        { key: "Pays", val: "Sfax, Tunisie 🇹🇳" },
        { key: "Niveau", val: "Post-BTS → Licence" },
        { key: "Condition", val: "Mérite académique" },
      ],
      badge: {
        label: "Mobilité internationale",
        bg: "rgba(255,255,255,.12)",
        color: "rgba(255,255,255,.85)",
        border: "rgba(255,255,255,.20)",
      },
    },
  },
];

const DURATION = 6000; // ms par slide

let current = 0;
let playing = true;
let timer = null;
let progTimer = null;

const totalSlides = slides.length;

/* == REFFERENCES DANS LE DOM == */
//
const slidesEl = document.getElementById("slides");
const eyebrowEl = document.getElementById("eyebrow");
const eyebrowDot = document.getElementById("eyebrow-dot");
const eyebrowText = document.getElementById("eyebrow-text");
const titleEl = document.getElementById("slide-title");
const descEl = document.getElementById("slide-desc");
const btnsEl = document.getElementById("slide-btns");
const infoCard = document.getElementById("info-card");
const cardIcon = document.getElementById("card-icon");
const cardTitle = document.getElementById("card-title");
const cardSub = document.getElementById("card-sub");
const cardRows = document.getElementById("card-rows");
const cardBadge = document.getElementById("card-badge");
const counterCur = document.getElementById("counter-current");
const dotsNav = document.getElementById("dotsNav");
const progressBar = document.getElementById("slideProgress");
const btnPrev = document.getElementById("btn-prev");
const btnNext = document.getElementById("btn-next");
const btnPause = document.getElementById("btn-pause");

// Build progress segments + dots
for (let i = 0; i < totalSlides; i++) {
  const seg = document.createElement("div");
  seg.className = "progress-seg";
  const fill = document.createElement("div");
  fill.className = "progress-seg-fill";
  seg.appendChild(fill);
  progressBar.appendChild(seg);

  const dot = document.createElement("div");
  dot.className = "dot-nav" + (i === 0 ? " active" : "");
  dot.addEventListener("click", () => goTo(i));
  dotsNav.appendChild(dot);
}

function getSegs() {
  return progressBar.querySelectorAll(".progress-seg-fill");
}
function getDots() {
  return dotsNav.querySelectorAll(".dot-nav");
}
function getSlideEls() {
  return slidesEl.querySelectorAll(".slide");
}

function hideContent() {
  eyebrowEl.classList.remove("show");
  titleEl.classList.remove("show");
  descEl.classList.remove("show");
  btnsEl.classList.remove("show");
  infoCard.classList.remove("show");
}

function showContent() {
  // slight delay to let DOM settle
  setTimeout(() => eyebrowEl.classList.add("show"), 20);
  setTimeout(() => titleEl.classList.add("show"), 40);
  setTimeout(() => descEl.classList.add("show"), 60);
  setTimeout(() => btnsEl.classList.add("show"), 80);
  setTimeout(() => infoCard.classList.add("show"), 100);
}

function renderSlide(idx) {
  const s = slides[idx];

  // Eyebrow
  eyebrowEl.className = "slide-eyebrow " + s.eyebrow.cls;
  eyebrowDot.className = "slide-eyebrow-dot " + s.eyebrow.dot;
  eyebrowText.textContent = s.eyebrow.text;

  // Title
  titleEl.innerHTML = s.title;

  // Desc
  descEl.textContent = s.desc;

  // Buttons
  btnsEl.innerHTML = "";
  const b1 = document.createElement("button");
  b1.className = "btn-primary-hero";
  b1.style.background = s.btn1.color;
  b1.style.color = s.btn1.text;
  b1.innerHTML =
    s.btn1.label +
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>`;
  btnsEl.appendChild(b1);

  const b2 = document.createElement("button");
  b2.className = "btn-secondary-hero";
  b2.innerHTML =
    s.btn2.label +
    (s.btn2.icon
      ? `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>`
      : "");
  btnsEl.appendChild(b2);

  // Card
  cardIcon.textContent = s.card.icon;
  cardIcon.style.background = s.card.iconBg;
  cardTitle.textContent = s.card.title;
  cardSub.textContent = s.card.sub;
  cardRows.innerHTML = s.card.rows
    .map(
      (r) => `
    <div class="info-row">
      <span class="info-row-key">${r.key}</span>
      <span class="info-row-val">${r.val}</span>
    </div>`,
    )
    .join("");
  cardBadge.textContent = s.card.badge.label;
  cardBadge.style.background = s.card.badge.bg;
  cardBadge.style.color = s.card.badge.color;
  cardBadge.style.border = "1px solid " + s.card.badge.border;
}

function updateDots(idx) {
  getDots().forEach((d, i) => d.classList.toggle("active", i === idx));
}

function updateSlides(idx) {
  getSlideEls().forEach((s, i) => s.classList.toggle("active", i === idx));
}

function startProgress(idx) {
  const segs = getSegs();
  // Fill previous
  segs.forEach((s, i) => {
    if (i < idx) {
      s.style.transitionDuration = "0ms";
      s.style.width = "100%";
    } else if (i > idx) {
      s.style.transitionDuration = "0ms";
      s.style.width = "0%";
    } else {
      // Active
      s.style.transitionDuration = "0ms";
      s.style.width = "0%";
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          s.style.transitionDuration = DURATION + "ms";
          s.style.width = "100%";
        });
      });
    }
  });
}

function goTo(idx, userAction = false) {
  hideContent();
  clearTimeout(timer);
  clearTimeout(progTimer);

  // Wait for hide anim
  setTimeout(
    () => {
      current = (idx + totalSlides) % totalSlides;
      updateSlides(current);
      updateDots(current);
      renderSlide(current);
      counterCur.textContent = String(current + 1).padStart(2, "0");
      showContent();
      startProgress(current);
      if (playing) {
        timer = setTimeout(() => goTo(current + 1), DURATION);
      }
    },
    userAction ? 80 : 80,
  );
}

function next() {
  goTo(current + 1, true);
}
function prev() {
  goTo(current - 1, true);
}

function togglePause() {
  playing = !playing;
  btnPause.textContent = playing ? "⏸" : "▶";
  if (playing) {
    goTo(current);
  } else {
    clearTimeout(timer);
    // Freeze progress bar
    const segs = getSegs();
    const fill = segs[current];
    const w =
      (fill.getBoundingClientRect().width /
        fill.parentElement.getBoundingClientRect().width) *
      100;
    fill.style.transitionDuration = "0ms";
    fill.style.width = w + "%";
  }
}

btnNext.addEventListener("click", next);
btnPrev.addEventListener("click", prev);
btnPause.addEventListener("click", togglePause);

// Keyboard
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") next();
  if (e.key === "ArrowLeft") prev();
  if (e.key === " ") togglePause();
});

// Touch/swipe
let touchStartX = 0;
document.querySelector(".hero").addEventListener("touchstart", (e) => {
  touchStartX = e.touches[0].clientX;
});
document.querySelector(".hero").addEventListener("touchend", (e) => {
  const dx = e.changedTouches[0].clientX - touchStartX;
  if (Math.abs(dx) > 50) dx < 0 ? next() : prev();
});

// Init
renderSlide(0);
showContent();
startProgress(0);
timer = setTimeout(() => goTo(1), DURATION);

document.getElementById("counter-total").textContent = String(
  totalSlides,
).padStart(2, "0");
