const STRINGS = {
  en: {},
  ar: {
    skip: "انتقل إلى المحتوى",
    brand: "نِداء",
    navLabel: "الأقسام",
    navColour: "الألوان",
    navType: "الخطوط",
    navComponents: "المكونات",
    title: "نظام تصميم نِداء",
    lead: "كل لون ومقاس وقاعدة يشترك فيها التطبيق والموقع.",
    time: "الوقت",
    day: "النهار",
    night: "الليل",
    sky: "السماء",
    plain: "صافية",
    dawn: "الفجر",
    asr: "العصر",
    maghrib: "المغرب",
    language: "اللغة",
    current: "المعروض الآن",
    colourTitle: "أدوار الألوان",
    colourText: "اسم كل دور يدل على وظيفته لا على لونه. تتغير القيم مع السمة، ويبقى الدور كما هو.",
    skyTitle: "السماء",
    skyText: "خلفية الصفحة سماء تتغير مع وقت الصلاة. تطفو الأسطح فوقها كالزجاج، ولا يغطيها شيء معتم.",
    typeTitle: "الخطوط",
    sampleTime: "٤:١٢",
    sampleCount: "بقيت ساعتان",
    sampleHeading: "مواقيت الصلاة",
    sampleHeadline: "الصلاة القادمة هي العصر",
    sampleBody: "يخبرك نِداء بمواقيت الصلاة أينما كنت، ويذكّرك بها بالطريقة التي تختارها.",
    sampleLabel: "حمّل نِداء",
    sampleHelper: "مواقيت مكة المكرمة",
    spaceTitle: "المسافات والمقاسات والزوايا",
    elevationTitle: "الارتفاع",
    elevationText: "استخدم الزجاج أولًا، واجعل الظل للعناصر الطافية فقط.",
    componentsTitle: "المكونات",
    buttons: "الزر",
    primary: "حمّل نِداء",
    outline: "اطّلع على الجديد",
    disabled: "غير متاح",
    large: "تابع",
    links: "الرابط",
    accentLink: "كيف تُحسب مواقيت الصلاة",
    quietLink: "عُد إلى الأعلى",
    proseBefore: "يظهر خط تحت الرابط داخل الجملة، مثل",
    proseLink: "سياسة الخصوصية",
    proseAfter: ".",
    inputs: "حقل الإدخال",
    cityLabel: "المدينة",
    header: "الشريط العلوي",
    headerText: "تراه في أعلى هذه الصفحة.",
    feature: "قسم الميزة",
    featureLabel: "مواقيت الصلاة",
    featureHeadline: "مواقيت الصلاة أينما كنت",
    featureExplanation: "يحسب نِداء مواقيت الصلوات الخمس لمدينتك، ويذكّرك بكل صلاة بالطريقة التي تختارها.",
    fact1: "٢٣ طريقة لحساب المواقيت",
    fact2: "أذان وتنبيه قبل الصلاة وتذكير بالإقامة",
    fact3: "يعمل دون اتصال بعد مزامنة المواقيت",
    fact4: "مجاني، بلا إعلانات ولا حساب",
    shotAlt: "مكان صورة شاشة مواقيت الصلاة",
  },
};

const root = document.documentElement;
const form = document.querySelector(".ref-controls");

// Keep the English copy as written in the page, so the page is its own source.
const remember = (selector, read) =>
  document.querySelectorAll(selector).forEach((el) => {
    const key = el.dataset.i18n ?? el.dataset.i18nAlt ?? el.dataset.i18nLabel;
    STRINGS.en[key] ??= read(el);
  });
remember("[data-i18n]", (el) => el.textContent);
remember("[data-i18n-alt]", (el) => el.alt);
remember("[data-i18n-label]", (el) => el.getAttribute("aria-label"));

const applyLanguage = (lang) => {
  const strings = STRINGS[lang];
  root.lang = lang;
  root.dir = lang === "ar" ? "rtl" : "ltr";
  document.title = strings.title ?? STRINGS.en.title;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = strings[el.dataset.i18n] ?? STRINGS.en[el.dataset.i18n];
  });
  document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
    el.alt = strings[el.dataset.i18nAlt];
  });
  document.querySelectorAll("[data-i18n-label]").forEach((el) => {
    el.setAttribute("aria-label", strings[el.dataset.i18nLabel]);
  });
};

const cache = new Map();
const themeJson = async (name) => {
  if (!cache.has(name)) cache.set(name, fetch(`../dist/theme/${name}.json`).then((r) => r.json()));
  return cache.get(name);
};

const el = (tag, props = {}, children = []) => {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
};

const code = (text) => el("code", { className: "ref-code", textContent: text });

const renderSwatches = (json) => {
  const roles = Object.entries(json.semantic).filter(([path]) => path.startsWith("color."));
  document.querySelector("#swatches").replaceChildren(
    ...roles.map(([path, value]) => {
      const role = path.slice("color.".length);
      const chip = el("span", { className: "ref-chip" });
      chip.style.setProperty("--chip", `var(--nedaa-color-${role})`);
      chip.setAttribute("aria-hidden", "true");
      return el("div", { className: "ref-swatch" }, [chip, code(role), el("code", { className: "ref-code ref-value", textContent: value })]);
    })
  );
};

const renderMeasures = (json) => {
  const rows = Object.entries(json.semantic).filter(
    ([path]) => path.startsWith("space.") || path.startsWith("size.")
  );
  document.querySelector("#spaces").replaceChildren(
    ...rows.map(([path, value]) => {
      const bar = el("span", { className: "ref-bar" });
      bar.style.inlineSize = `min(100%, var(--nedaa-${path.replace(".", "-")}))`;
      return el("div", { className: "ref-measure" }, [code(`${path.split(".")[1]} ${value}`), bar]);
    })
  );
  const radii = Object.entries(json.semantic).filter(([path]) => path.startsWith("radius."));
  document.querySelector("#radii").replaceChildren(
    ...radii.map(([path, value]) => {
      const box = el("div", { className: "ref-radius" }, [code(`${path.split(".")[1]} ${value}`)]);
      box.style.borderRadius = `var(--nedaa-${path.replace(".", "-")})`;
      return box;
    })
  );
};

const renderTypeSpecs = () => {
  document.querySelectorAll(".ref-type-row").forEach((row) => {
    const sample = row.querySelector(".ref-sample");
    const style = getComputedStyle(sample);
    const size = Number.parseFloat(style.fontSize);
    const line = Number.parseFloat(style.lineHeight);
    row.querySelector(".ref-code").dataset.spec = `${size}/${Math.round(line * 10) / 10} · ${style.fontWeight}`;
  });
};

const apply = async () => {
  const data = new FormData(form);
  const theme = data.get("brightness");
  root.dataset.theme = theme;
  if (data.get("phase") === "plain") delete root.dataset.phase;
  else root.dataset.phase = data.get("phase");
  applyLanguage(data.get("lang"));
  document.querySelector("#current-theme").textContent =
    `data-theme="${theme}" data-sky="wide"${root.dataset.phase ? ` data-phase="${root.dataset.phase}"` : ""} lang="${root.lang}"`;
  const params = new URLSearchParams(data);
  history.replaceState(null, "", `?${params}`);
  const json = await themeJson(theme);
  renderSwatches(json);
  renderMeasures(json);
  await document.fonts.ready;
  renderTypeSpecs();
};

new URLSearchParams(location.search).forEach((value, name) => {
  const input = form.querySelector(`input[name="${name}"][value="${value}"]`);
  if (input) input.checked = true;
});

form.addEventListener("change", apply);
apply();
