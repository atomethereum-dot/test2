/* Sectora DEX · motor de idiomas.
   Copia propia del DEX de i18n.js (que comparten otras paginas y no se toca), con los 14 idiomas
   del selector de sectoraorg.com y el mismo boton con banderas. Misma API: SECTORA_T,
   SECTORA_APPLY_LANG, SECTORA_LANGS y el evento "sectora:langchange". */
(() => {
  const STORAGE_KEY = "sectora_lang";

  const LANGS = [
    { code: "en", name: "English" },
    { code: "es", name: "Español" },
    { code: "zh", name: "中文" },
    { code: "hi", name: "हिन्दी" },
    { code: "ar", name: "العربية" },
    { code: "pt", name: "Português" },
    { code: "fr", name: "Français" },
    { code: "ru", name: "Русский" },
    { code: "de", name: "Deutsch" },
    { code: "ja", name: "日本語" },
    { code: "ko", name: "한국어" },
    { code: "it", name: "Italiano" },
    { code: "tr", name: "Türkçe" },
    { code: "vi", name: "Tiếng Việt" },
  ];
  /* las mismas banderas del selector de la pagina principal */
  const FLAGS = {"en":"<rect width=\"24\" height=\"16\" fill=\"#b22234\"/><path d=\"M0 2h24M0 4.6h24M0 7.2h24M0 9.8h24M0 12.4h24M0 15h24\" stroke=\"#fff\" stroke-width=\"1.2\"/><rect width=\"10\" height=\"8.6\" fill=\"#3c3b6e\"/><circle cx=\"0.9\" cy=\"1\" r=\".45\" fill=\"#fff\"/><circle cx=\"2.6\" cy=\"1\" r=\".45\" fill=\"#fff\"/><circle cx=\"4.3\" cy=\"1\" r=\".45\" fill=\"#fff\"/><circle cx=\"6\" cy=\"1\" r=\".45\" fill=\"#fff\"/><circle cx=\"7.7\" cy=\"1\" r=\".45\" fill=\"#fff\"/><circle cx=\"9.1\" cy=\"1\" r=\".45\" fill=\"#fff\"/><circle cx=\"1.75\" cy=\"2.8\" r=\".45\" fill=\"#fff\"/><circle cx=\"3.45\" cy=\"2.8\" r=\".45\" fill=\"#fff\"/><circle cx=\"5.15\" cy=\"2.8\" r=\".45\" fill=\"#fff\"/><circle cx=\"6.85\" cy=\"2.8\" r=\".45\" fill=\"#fff\"/><circle cx=\"8.5\" cy=\"2.8\" r=\".45\" fill=\"#fff\"/><circle cx=\"0.9\" cy=\"4.6\" r=\".45\" fill=\"#fff\"/><circle cx=\"2.6\" cy=\"4.6\" r=\".45\" fill=\"#fff\"/><circle cx=\"4.3\" cy=\"4.6\" r=\".45\" fill=\"#fff\"/><circle cx=\"6\" cy=\"4.6\" r=\".45\" fill=\"#fff\"/><circle cx=\"7.7\" cy=\"4.6\" r=\".45\" fill=\"#fff\"/><circle cx=\"9.1\" cy=\"4.6\" r=\".45\" fill=\"#fff\"/><circle cx=\"1.75\" cy=\"6.4\" r=\".45\" fill=\"#fff\"/><circle cx=\"3.45\" cy=\"6.4\" r=\".45\" fill=\"#fff\"/><circle cx=\"5.15\" cy=\"6.4\" r=\".45\" fill=\"#fff\"/><circle cx=\"6.85\" cy=\"6.4\" r=\".45\" fill=\"#fff\"/><circle cx=\"8.5\" cy=\"6.4\" r=\".45\" fill=\"#fff\"/><circle cx=\"0.9\" cy=\"8\" r=\".45\" fill=\"#fff\"/><circle cx=\"2.6\" cy=\"8\" r=\".45\" fill=\"#fff\"/><circle cx=\"4.3\" cy=\"8\" r=\".45\" fill=\"#fff\"/><circle cx=\"6\" cy=\"8\" r=\".45\" fill=\"#fff\"/><circle cx=\"7.7\" cy=\"8\" r=\".45\" fill=\"#fff\"/><circle cx=\"9.1\" cy=\"8\" r=\".45\" fill=\"#fff\"/>","es":"<rect width=\"24\" height=\"16\" fill=\"#c60b1e\"/><rect y=\"4\" width=\"24\" height=\"8\" fill=\"#ffc400\"/>","zh":"<rect width=\"24\" height=\"16\" fill=\"#de2910\"/><circle cx=\"5\" cy=\"4.4\" r=\"2.1\" fill=\"#ffde00\"/><circle cx=\"9.4\" cy=\"2.2\" r=\".8\" fill=\"#ffde00\"/><circle cx=\"11\" cy=\"4.6\" r=\".8\" fill=\"#ffde00\"/><circle cx=\"10.6\" cy=\"7.6\" r=\".8\" fill=\"#ffde00\"/><circle cx=\"8.4\" cy=\"9.4\" r=\".8\" fill=\"#ffde00\"/>","hi":"<rect width=\"24\" height=\"16\" fill=\"#ff9933\"/><rect y=\"5.33\" width=\"24\" height=\"5.34\" fill=\"#fff\"/><rect y=\"10.67\" width=\"24\" height=\"5.33\" fill=\"#138808\"/><circle cx=\"12\" cy=\"8\" r=\"2\" fill=\"none\" stroke=\"#000080\" stroke-width=\"1\"/>","ar":"<rect width=\"24\" height=\"16\" fill=\"#165d31\"/><rect x=\"4\" y=\"6.6\" width=\"16\" height=\"1.5\" fill=\"#fff\"/><rect x=\"4\" y=\"9.4\" width=\"11\" height=\"1.2\" fill=\"#fff\"/>","pt":"<rect width=\"24\" height=\"16\" fill=\"#009c3b\"/><path d=\"M12 2.2 22 8l-10 5.8L2 8z\" fill=\"#ffdf00\"/><circle cx=\"12\" cy=\"8\" r=\"3.1\" fill=\"#002776\"/>","fr":"<rect width=\"24\" height=\"16\" fill=\"#fff\"/><rect width=\"8\" height=\"16\" fill=\"#002395\"/><rect x=\"16\" width=\"8\" height=\"16\" fill=\"#ed2939\"/>","ru":"<rect width=\"24\" height=\"16\" fill=\"#fff\"/><rect y=\"5.33\" width=\"24\" height=\"5.34\" fill=\"#0039a6\"/><rect y=\"10.67\" width=\"24\" height=\"5.33\" fill=\"#d52b1e\"/>","de":"<rect width=\"24\" height=\"16\" fill=\"#000\"/><rect y=\"5.33\" width=\"24\" height=\"5.34\" fill=\"#dd0000\"/><rect y=\"10.67\" width=\"24\" height=\"5.33\" fill=\"#ffce00\"/>","ja":"<rect width=\"24\" height=\"16\" fill=\"#fff\"/><circle cx=\"12\" cy=\"8\" r=\"4.6\" fill=\"#bc002d\"/>","ko":"<rect width=\"24\" height=\"16\" fill=\"#fff\"/><path d=\"M12 3.6a4.4 4.4 0 0 1 0 8.8 2.2 2.2 0 0 0 0-4.4 2.2 2.2 0 0 1 0-4.4z\" fill=\"#cd2e3a\"/><path d=\"M12 3.6a2.2 2.2 0 0 1 0 4.4 2.2 2.2 0 0 0 0 4.4 4.4 4.4 0 0 1 0-8.8z\" fill=\"#0047a0\"/>","it":"<rect width=\"24\" height=\"16\" fill=\"#fff\"/><rect width=\"8\" height=\"16\" fill=\"#009246\"/><rect x=\"16\" width=\"8\" height=\"16\" fill=\"#ce2b37\"/>","tr":"<rect width=\"24\" height=\"16\" fill=\"#e30a17\"/><circle cx=\"9.4\" cy=\"8\" r=\"4\" fill=\"#fff\"/><circle cx=\"10.4\" cy=\"8\" r=\"3.2\" fill=\"#e30a17\"/><polygon points=\"16.35 8.00 15.17 8.41 15.14 9.66 14.38 8.67 13.18 9.03 13.90 8.00 13.18 6.97 14.38 7.33 15.14 6.34 15.17 7.59\" fill=\"#fff\"/>","vi":"<rect width=\"24\" height=\"16\" fill=\"#da251d\"/><polygon points=\"12.00 3.70 13.06 6.84 16.37 6.88 13.71 8.86 14.70 12.02 12.00 10.10 9.30 12.02 10.29 8.86 7.63 6.88 10.94 6.84\" fill=\"#ff0\"/>"};
  const RTL_LANGS = new Set(["ar"]);
  const SUPPORTED = new Set(LANGS.map((l) => l.code));
  // Spanish-speaking visitors default to English unless they pick Spanish
  // themselves from the switcher — browser-language auto-detection skips it.
  const AUTO_DETECT_EXCLUDE = new Set(["es"]);

  function dict() {
    const base = window.SECTORA_I18N || {};
    const extra = window.SECTORA_I18N_EXTRA;
    if (!extra) return base;
    const merged = {};
    const langs = new Set([...Object.keys(base), ...Object.keys(extra)]);
    langs.forEach((l) => {
      merged[l] = Object.assign({}, base[l], extra[l]);
    });
    return merged;
  }

  function detectInitialLang() {
    try {
      const q = (new URLSearchParams(location.search).get("lang") || "").toLowerCase();
      if (SUPPORTED.has(q)) return q;
    } catch (e) { /* URL sin parametros */ }
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored && SUPPORTED.has(stored)) return stored;
    } catch (e) {
      /* localStorage unavailable — fall through to detection */
    }
    const candidates = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language]) || [];
    for (const raw of candidates) {
      if (!raw) continue;
      const code = raw.toLowerCase().split("-")[0];
      if (AUTO_DETECT_EXCLUDE.has(code)) continue;
      if (SUPPORTED.has(code)) return code;
    }
    return "en";
  }

  function resolveForLang(key, lang) {
    const table = dict();
    const fromLang = table[lang] && table[lang][key];
    if (typeof fromLang === "string") return fromLang;
    const fromEn = table.en && table.en[key];
    if (typeof fromEn === "string") return fromEn;
    return key;
  }

  function t(key) {
    return resolveForLang(key, window.SECTORA_CURRENT_LANG || "en");
  }

  function applyToNode(el, lang) {
    const key = el.getAttribute("data-i18n");
    if (key) {
      // the dictionaries are our own static copy (only <strong>/<br> and named entities)
      el.innerHTML = resolveForLang(key, lang);
    }
    const attrSpec = el.getAttribute("data-i18n-attr");
    if (attrSpec) {
      attrSpec.split(";").forEach((pair) => {
        const idx = pair.indexOf(":");
        if (idx === -1) return;
        const attrName = pair.slice(0, idx).trim();
        const attrKey = pair.slice(idx + 1).trim();
        if (!attrName || !attrKey) return;
        el.setAttribute(attrName, resolveForLang(attrKey, lang));
      });
    }
  }

  /* ---------- selector con banderas (igual que el de sectoraorg.com) ---------- */
  const flag = (c) => '<svg class="fl" viewBox="0 0 24 16" aria-hidden="true">' + (FLAGS[c] || "") + "</svg>";
  const CHEV = '<svg class="cv" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9.5l6 6 6-6"/></svg>';
  const pickers = [];

  function buildPicker(box) {
    if (!box || box.dataset.built) return;
    box.dataset.built = "1";
    box.classList.add("dxl");
    const bt = document.createElement("button");
    bt.type = "button";
    bt.className = "dxl-b";
    bt.setAttribute("aria-haspopup", "listbox");
    bt.setAttribute("aria-expanded", "false");
    bt.setAttribute("data-i18n-attr", "aria-label:nav.langLabel");
    bt.setAttribute("aria-label", "Language");
    const ul = document.createElement("ul");
    ul.className = "dxl-l";
    ul.setAttribute("role", "listbox");
    ul.setAttribute("aria-label", "Language");
    ul.innerHTML = LANGS.map((l) => '<li role="option" tabindex="-1" data-c="' + l.code + '" lang="' + l.code + '" aria-selected="false">' + flag(l.code) + "<span>" + l.name + "</span></li>").join("");
    box.appendChild(bt);
    box.appendChild(ul);
    const open = (v) => {
      pickers.forEach((p) => { if (p.box !== box) { p.box.classList.remove("on"); p.bt.setAttribute("aria-expanded", "false"); } });
      box.classList.toggle("on", v);
      bt.setAttribute("aria-expanded", v ? "true" : "false");
      if (v) { const s = ul.querySelector('[aria-selected="true"]'); if (s) { s.focus({ preventScroll: true }); s.scrollIntoView({ block: "nearest" }); } }
    };
    const pick = (li) => { if (!li) return; open(false); applyLanguage(li.getAttribute("data-c")); bt.focus(); };
    bt.addEventListener("click", (e) => { e.stopPropagation(); open(!box.classList.contains("on")); });
    ul.addEventListener("click", (e) => { e.stopPropagation(); pick(e.target.closest("li")); });
    ul.addEventListener("keydown", (e) => {
      const it = [...ul.querySelectorAll("li")], i = it.indexOf(e.target.closest("li"));
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(it[i]); }
      else if (e.key === "ArrowDown") { e.preventDefault(); (it[i + 1] || it[i]).focus(); }
      else if (e.key === "ArrowUp") { e.preventDefault(); (it[i - 1] || it[i]).focus(); }
      else if (e.key === "Tab") open(false);
    });
    pickers.push({ box, bt, ul, open });
  }

  function paintPickers(lang) {
    const it = LANGS.find((l) => l.code === lang) || LANGS[0];
    pickers.forEach((p) => {
      p.bt.innerHTML = flag(it.code) + "<span>" + it.name + "</span>" + CHEV;
      p.ul.querySelectorAll("li").forEach((li) => li.setAttribute("aria-selected", li.getAttribute("data-c") === lang ? "true" : "false"));
    });
    document.querySelectorAll("select.lang-switch").forEach((sel) => { if (sel.value !== lang) sel.value = lang; });
  }

  document.addEventListener("click", () => pickers.forEach((p) => { if (p.box.classList.contains("on")) p.open(false); }));
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    pickers.forEach((p) => { if (p.box.classList.contains("on")) { p.open(false); p.bt.focus(); } });
  });

  function applyLanguage(lang, opts) {
    if (!SUPPORTED.has(lang)) lang = "en";
    window.SECTORA_CURRENT_LANG = lang;

    document.documentElement.setAttribute("lang", lang);
    document.documentElement.setAttribute("dir", RTL_LANGS.has(lang) ? "rtl" : "ltr");

    document.querySelectorAll("[data-i18n], [data-i18n-attr]").forEach((el) => applyToNode(el, lang));

    paintPickers(lang);

    if (!opts || !opts.keepStore) {
      try {
        window.localStorage.setItem(STORAGE_KEY, lang);
      } catch (e) {
        /* ignore persistence failures (private browsing, storage disabled) */
      }
    }

    if (!opts || !opts.silent) {
      document.dispatchEvent(new CustomEvent("sectora:langchange", { detail: { lang: lang } }));
    }
  }

  function buildSelect(select) {
    if (!select || select.dataset.i18nBuilt) return;
    select.dataset.i18nBuilt = "1";
    LANGS.forEach((l) => {
      const opt = document.createElement("option");
      opt.value = l.code;
      opt.textContent = l.name;
      select.appendChild(opt);
    });
    select.addEventListener("change", () => applyLanguage(select.value));
  }

  window.SECTORA_T = t;
  window.SECTORA_APPLY_LANG = applyLanguage;
  window.SECTORA_LANGS = LANGS;

  document.querySelectorAll("[data-dxl]").forEach(buildPicker);
  document.querySelectorAll("select.lang-switch").forEach(buildSelect);

  // el terminal en vivo de la portada es esta misma pagina en un iframe: sigue el idioma elegido arriba
  window.addEventListener("storage", (e) => {
    if (e.key === STORAGE_KEY && e.newValue && SUPPORTED.has(e.newValue) && e.newValue !== window.SECTORA_CURRENT_LANG) {
      applyLanguage(e.newValue, { keepStore: true });
    }
  });

  const initialLang = detectInitialLang();
  applyLanguage(initialLang, { silent: true, keepStore: true });
})();
