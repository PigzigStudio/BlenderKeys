import {
  loadLibrary,
  getStats,
  getCategories,
  validEntries,
  decorateWithConflicts,
  filterEntries,
  pickRandomEntry,
  formatRecordedEvent,
  tokensToShortcutParts,
  canonicalComboFromTokens,
  hexToRgb,
  COLOR_PRESETS,
  extractRichTokens,
  createCustomAppId,
  buildCustomExportPayload,
  validateCustomImportPayload,
} from "./core.mjs";
import { createSfxEngine } from "./sfx.mjs";

const STORAGE_CUSTOM_KEY = "keyhub-lab-custom-apps-v1";
const STORAGE_SFX_KEY = "keyhub-lab-sfx-v1";

// Resolve project files from this module so they keep working under the
// GitHub Pages project base (/BlenderKeys/) and from any in-app browser.
function resolveProjectAsset(value) {
  const raw = String(value || "").trim();
  if (!raw) return "";
  if (/^(data:|blob:|https?:)/i.test(raw)) return raw;
  const rel = raw.replace(/^\.\.\//, "").replace(/^\.\//, "").replace(/^\/+/, "");
  return new URL("../" + rel, import.meta.url).href;
}

const BUILTIN_META = {
  blender: {
    color: "#ea7600",
    surface: "#21160d",
    image: "",
    desc: "3D Viewport, Mesh Modeling, Shader, Geometry Nodes & Animation",
  },
  coreldraw: {
    color: "#1b9e4b",
    surface: "#0e2015",
    image: resolveProjectAsset("assets/images/coreldraw-hero.jpg"),
    desc: "Vector Drawing, Text, Align/Distribute, Fill & Outline (2020)",
  },
  illustrator: {
    color: "#ff9a00",
    surface: "#2a1205",
    image: resolveProjectAsset("assets/images/illustrator-hero.png"),
    desc: "Paths, Clipping Masks, Live Paint, Typography & Panels",
  },
  photoshop: {
    color: "#31a8ff",
    surface: "#001e36",
    image: "",
    desc: "Layers, Masks, Selections, Brushes, Adjustments & Filters",
  },
};

// Storage may be blocked in privacy-restricted in-app browsers.
function readPreference(key) {
  try { return window.localStorage.getItem(key); } catch { return null; }
}
function writePreference(key, value) {
  try { window.localStorage.setItem(key, value); return true; } catch { return false; }
}

// Default sound ON (thock) unless user explicitly changed it
const savedSfx = readPreference(STORAGE_SFX_KEY);
const initialSfx = savedSfx && ["thock", "click", "soft", "off"].includes(savedSfx) ? savedSfx : "thock";
const sfx = createSfxEngine(initialSfx);

const state = {
  builtinApps: [],
  builtinDatasets: {},
  customApps: [],
  customDatasets: {},
  view: "landing",
  appId: "blender",
  category: "",
  query: "",
  conflictsOnly: false,
  selectedId: null,
  recordingNewKey: false,
  newKeyTokens: [],
  decorated: [],
  pendingImageData: "",
};

const el = {
  body: document.body,
  root: document.documentElement,
  viewLanding: document.getElementById("view-landing"),
  viewLab: document.getElementById("view-lab"),
  brandHome: document.getElementById("brand-home"),
  breadcrumbCurrent: document.getElementById("breadcrumb-current"),
  enterLabBtn: document.getElementById("enter-lab-btn"),
  landingNewAppBtn: document.getElementById("landing-new-app-btn"),
  heroSoundBtn: document.getElementById("hero-sound-btn"),
  heroStage: document.getElementById("hero-stage"),
  keyRig: document.getElementById("key-rig"),
  landingAppCards: document.getElementById("landing-app-cards"),
  statApps: document.getElementById("stat-apps"),
  statCats: document.getElementById("stat-cats"),
  statTotal: document.getElementById("stat-total"),
  sfxSelect: document.getElementById("sfx-select"),
  sfxDot: document.getElementById("sfx-dot"),
  newAppBtn: document.getElementById("new-app-btn"),
  labAppSwitcher: document.getElementById("lab-app-switcher"),
  categoryList: document.getElementById("category-list"),
  clearCatBtn: document.getElementById("clear-cat-btn"),
  filterConflicts: document.getElementById("filter-conflicts"),
  conflictTotalBadge: document.getElementById("conflict-total-badge"),
  exportJsonBtn: document.getElementById("export-json-btn"),
  importJsonInput: document.getElementById("import-json-input"),
  appBannerMedia: document.getElementById("app-banner-media"),
  bannerBadge: document.getElementById("banner-badge"),
  bannerTitle: document.getElementById("banner-title"),
  bannerDesc: document.getElementById("banner-desc"),
  mouseLegend: document.getElementById("mouse-legend"),
  randomBtn: document.getElementById("random-btn"),
  openAddKeyBtn: document.getElementById("open-add-key-btn"),
  deleteAppBtn: document.getElementById("delete-app-btn"),
  labSearch: document.getElementById("lab-search"),
  searchClearBtn: document.getElementById("search-clear-btn"),
  resultCount: document.getElementById("result-count"),
  shortcutList: document.getElementById("shortcut-list"),
  detailDrawer: document.getElementById("detail-drawer"),
  closeDetailBtn: document.getElementById("close-detail-btn"),
  inspCat: document.getElementById("insp-cat"),
  inspTitle: document.getElementById("insp-title"),
  inspThai: document.getElementById("insp-thai"),
  inspNote: document.getElementById("insp-note"),
  inspCurrentChips: document.getElementById("insp-current-chips"),
  inspConflictsBlock: document.getElementById("insp-conflicts-block"),
  inspConflictsList: document.getElementById("insp-conflicts-list"),
  copyComboBtn: document.getElementById("copy-combo-btn"),
  deleteEntryBtn: document.getElementById("delete-entry-btn"),
  addKeyModal: document.getElementById("add-key-modal"),
  addKeyForm: document.getElementById("add-key-form"),
  closeAddKeyBtn: document.getElementById("close-add-key-btn"),
  cancelAddKeyBtn: document.getElementById("cancel-add-key-btn"),
  newKeyCat: document.getElementById("new-key-cat"),
  catDatalist: document.getElementById("cat-datalist"),
  newKeyEn: document.getElementById("new-key-en"),
  newKeyTh: document.getElementById("new-key-th"),
  newKeyNote: document.getElementById("new-key-note"),
  newKeyRecordBtn: document.getElementById("new-key-record-btn"),
  newKeyPreview: document.getElementById("new-key-preview"),
  appModal: document.getElementById("app-modal"),
  createAppForm: document.getElementById("create-app-form"),
  modalCloseBtn: document.getElementById("modal-close-btn"),
  modalCancelBtn: document.getElementById("modal-cancel-btn"),
  appNameInput: document.getElementById("app-name-input"),
  appDescInput: document.getElementById("app-desc-input"),
  appColorInput: document.getElementById("app-color-input"),
  colorPresets: document.getElementById("color-presets"),
  appImageUrl: document.getElementById("app-image-url"),
  appImageFile: document.getElementById("app-image-file"),
  comboChips: document.getElementById("combo-chips"),
  comboStatus: document.getElementById("combo-status"),
  comboClearBtn: document.getElementById("combo-clear-btn"),
  toast: document.getElementById("toast"),
};

let toastTimer = null;
function showToast(msg) {
  el.toast.textContent = msg;
  el.toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.toast.hidden = true; }, 2400);
}

async function copyText(value) {
  if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
    try { await navigator.clipboard.writeText(value); return true; } catch {}
  }
  const field = document.createElement("textarea");
  field.value = value;
  field.setAttribute("readonly", "");
  field.style.position = "fixed";
  field.style.opacity = "0";
  field.style.pointerEvents = "none";
  document.body.append(field);
  field.select();
  field.setSelectionRange(0, field.value.length);
  let copied = false;
  try { copied = Boolean(document.execCommand && document.execCommand("copy")); }
  catch { copied = false; }
  finally { field.remove(); }
  return copied;
}

function loadCustomStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_CUSTOM_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    const check = validateCustomImportPayload(parsed);
    if (check.ok) {
      state.customApps = check.apps;
      state.customDatasets = check.datasets;
    }
  } catch {
    state.customApps = [];
    state.customDatasets = {};
  }
}

function saveCustomStorage() {
  try {
    const payload = buildCustomExportPayload(state.customApps, state.customDatasets);
    localStorage.setItem(STORAGE_CUSTOM_KEY, JSON.stringify(payload));
  } catch {
    showToast("พื้นที่ localStorage เต็ม (ลองลดขนาดภาพปก)");
  }
}

function allApps() { return [...state.builtinApps, ...state.customApps]; }
function allDatasets() { return { ...state.builtinDatasets, ...state.customDatasets }; }

function getAppMeta(app) {
  if (!app) return BUILTIN_META.blender;
  if (BUILTIN_META[app.id]) return BUILTIN_META[app.id];
  return {
    color: app.color || "#31a8ff",
    surface: app.surface || "#0d1824",
    image: resolveProjectAsset(app.image || ""),
    desc: app.label || "Custom shortcut library",
  };
}

function activeApp() { return allApps().find((a) => a.id === state.appId) || allApps()[0]; }

function applyDefaultLandingTheme() {
  el.body.dataset.app = "home";
  el.root.style.setProperty("--accent", "#ea7600");
  el.root.style.setProperty("--accent-rgb", "234, 118, 0");
  el.root.style.setProperty("--zone-surface", "#21160d");
}

function applyAppTheme(app) {
  const meta = getAppMeta(app);
  el.body.dataset.app = app.isCustom ? "custom" : app.id;
  el.root.style.setProperty("--accent", meta.color);
  el.root.style.setProperty("--accent-rgb", hexToRgb(meta.color));
  el.root.style.setProperty("--zone-surface", meta.surface);
}

function updateSfxUi() {
  const prof = sfx.getProfile();
  el.sfxSelect.value = prof;
  el.sfxDot.classList.toggle("is-off", prof === "off");
  if (!el.comboStatus.classList.contains("is-ok") && !el.comboStatus.classList.contains("is-conflict")) {
    el.comboStatus.textContent = prof === "off" ? "เสียงปิดอยู่" : `เสียงเปิดอยู่ (${prof})`;
  }
}

function recomputeDecorated() {
  const ds = allDatasets()[state.appId] || {};
  state.decorated = decorateWithConflicts(validEntries(ds));
}

function renderChips(container, chips = []) {
  container.replaceChildren();
  if (!chips.length) {
    const span = document.createElement("span");
    span.className = "combo-placeholder";
    span.textContent = "กดปุ่มใด ๆ หรือคลิกคีย์ลัดเพื่อทดสอบเสียง";
    container.append(span);
    return;
  }
  for (const token of chips) {
    if (token && typeof token === "object" && token.type === "icon") {
      const wrap = document.createElement("span");
      wrap.className = "mouse-chip";
      wrap.title = token.alt || "Mouse";
      const img = document.createElement("img");
      img.src = token.src;
      img.alt = token.alt || "Mouse";
      wrap.append(img);
      container.append(wrap);
    } else if (token && typeof token === "object" && token.type === "sep") {
      const sep = document.createElement("span");
      sep.className = "key-sep";
      sep.textContent = token.label;
      container.append(sep);
    } else {
      const kbd = document.createElement("span");
      kbd.className = "kbd-chip";
      kbd.textContent = typeof token === "string" ? token : (token?.label || "");
      container.append(kbd);
    }
  }
}

function updateStickyCombo(chips = []) {
  renderChips(el.comboChips, chips);
  if (!chips.length) {
    el.comboStatus.className = "combo-status";
    const prof = sfx.getProfile();
    el.comboStatus.textContent = prof === "off" ? "เสียงปิดอยู่" : `เสียงเปิดอยู่ (${prof})`;
    return;
  }
  const canon = canonicalComboFromTokens(chips);
  const matches = state.decorated.filter((item) => item.comboKey === canon);
  if (matches.length > 1) {
    el.comboStatus.className = "combo-status is-conflict";
    el.comboStatus.textContent = `ใช้ร่วมกัน ${matches.length} คำสั่ง`;
  } else if (matches.length === 1) {
    el.comboStatus.className = "combo-status is-ok";
    el.comboStatus.textContent = `ตรงกับ: ${matches[0].item.description}`;
  } else {
    el.comboStatus.className = "combo-status";
    el.comboStatus.textContent = "ยังไม่ได้ใช้ในโปรแกรมนี้";
  }
}

function setView(view) {
  state.view = view === "lab" ? "lab" : "landing";
  el.body.dataset.view = state.view;
  el.viewLanding.hidden = state.view !== "landing";
  el.viewLab.hidden = state.view !== "lab";
  document.querySelectorAll("[data-view-btn]").forEach((btn) => {
    const active = btn.dataset.viewBtn === state.view;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", String(active));
  });
  const app = activeApp();
  el.breadcrumbCurrent.textContent = state.view === "lab" ? (app?.name || "LIBRARY").toUpperCase() : "ALL LIBRARIES";
  if (state.view === "lab") { if (app) applyAppTheme(app); renderLab(); }
  else {
    applyDefaultLandingTheme();
    renderAppSwitcher();
    renderCategories();
    applyDefaultLandingTheme();
    renderLanding();
  }
}

function setApp(appId, openLab = false) {
  const app = allApps().find((a) => a.id === appId);
  if (!app) return;
  state.appId = app.id;
  state.category = "";
  state.selectedId = null;
  closeDetailDrawer();
  applyAppTheme(app);
  recomputeDecorated();
  el.breadcrumbCurrent.textContent = (openLab || state.view === "lab") ? app.name.toUpperCase() : "ALL LIBRARIES";
  if (openLab) setView("lab");
  else if (state.view === "lab") renderLab();
  else { renderAppSwitcher(); renderCategories(); }
}

function getAppCardArtwork(id) {
  if (id === "blender") {
    return "<svg class='app-card-art' viewBox='0 0 360 150' preserveAspectRatio='xMidYMid slice' fill='none'><defs><radialGradient id='blg' cx='50%' cy='45%' r='60%'><stop offset='0' stop-color='#ea7600' stop-opacity='.38'/><stop offset='1' stop-color='#1a1410'/></radialGradient></defs><rect width='360' height='150' fill='url(#blg)'/><g stroke='#ffffff' stroke-opacity='.14' stroke-width='1'><path d='M0 112L360 112M0 128L360 128M0 144L360 144M30 96L-20 150M90 96L60 150M150 96L140 150M210 96L220 150M270 96L300 150M330 96L380 150'/></g><path d='M42 120L92 120' stroke='#ef4444' stroke-width='2.2' stroke-opacity='.85'/><path d='M42 120L66 96' stroke='#22c55e' stroke-width='2.2' stroke-opacity='.85'/><path d='M42 120L42 74' stroke='#3b82f6' stroke-width='2.2' stroke-opacity='.85'/><g stroke='#ff9d3b' stroke-opacity='.55' stroke-width='1.5' fill='#ea7600' fill-opacity='.12'><polygon points='288,36 322,52 288,68 254,52'/><polygon points='254,52 288,68 288,104 254,88'/><polygon points='322,52 288,68 288,104 322,88'/></g></svg>";
  }
  if (id === "coreldraw") {
    return "<svg class='app-card-art' viewBox='0 0 360 150' preserveAspectRatio='xMidYMid slice' fill='none'><defs><radialGradient id='cdg' cx='50%' cy='45%' r='62%'><stop offset='0' stop-color='#1b9e4b' stop-opacity='.4'/><stop offset='1' stop-color='#0c1a12'/></radialGradient></defs><rect width='360' height='150' fill='url(#cdg)'/><g stroke='#4ade80' stroke-opacity='.22' stroke-width='1'><path d='M0 18H360M18 0V150'/></g><path d='M24 122C90 120 112 34 184 42C246 49 278 122 336 74' stroke='#4ade80' stroke-width='2' stroke-opacity='.75' stroke-dasharray='5 4'/><line x1='110' y1='56' x2='184' y2='42' stroke='#bbf7d0' stroke-opacity='.55' stroke-width='1.4'/><line x1='184' y1='42' x2='256' y2='30' stroke='#bbf7d0' stroke-opacity='.55' stroke-width='1.4'/><rect x='179' y='37' width='10' height='10' fill='#1b9e4b' stroke='#fff' stroke-width='1.5'/><circle cx='110' cy='56' r='4' fill='#fff'/><circle cx='256' cy='30' r='4' fill='#fff'/><rect x='290' y='84' width='44' height='44' rx='6' stroke='#4ade80' stroke-opacity='.4' stroke-width='1.5'/><circle cx='312' cy='106' r='14' stroke='#bbf7d0' stroke-opacity='.4' stroke-width='1.5'/></svg>";
  }
  if (id === "illustrator") {
    return "<svg class='app-card-art' viewBox='0 0 360 150' preserveAspectRatio='xMidYMid slice' fill='none'><defs><radialGradient id='aig' cx='50%' cy='45%' r='62%'><stop offset='0' stop-color='#ff9a00' stop-opacity='.38'/><stop offset='1' stop-color='#240c04'/></radialGradient></defs><rect width='360' height='150' fill='url(#aig)'/><rect x='22' y='18' width='316' height='114' rx='6' stroke='#ff9a00' stroke-opacity='.26' stroke-dasharray='4 4' stroke-width='1.2'/><path d='M38 118Q120 26 196 92T322 44' stroke='#ff9a00' stroke-opacity='.8' stroke-width='2'/><line x1='108' y1='44' x2='196' y2='92' stroke='#fed7aa' stroke-opacity='.6' stroke-width='1.3'/><rect x='191' y='87' width='10' height='10' fill='#330000' stroke='#ff9a00' stroke-width='1.8'/><circle cx='108' cy='44' r='4' fill='#ff9a00'/><circle cx='38' cy='118' r='4.5' fill='#fff' stroke='#ff9a00' stroke-width='1.5'/><circle cx='322' cy='44' r='4.5' fill='#fff' stroke='#ff9a00' stroke-width='1.5'/></svg>";
  }
  if (id === "photoshop") {
    return "<svg class='app-card-art' viewBox='0 0 360 150' preserveAspectRatio='xMidYMid slice' fill='none'><defs><radialGradient id='psg' cx='50%' cy='45%' r='62%'><stop offset='0' stop-color='#31a8ff' stop-opacity='.38'/><stop offset='1' stop-color='#001e36'/></radialGradient></defs><rect width='360' height='150' fill='url(#psg)'/><rect x='36' y='26' width='112' height='84' rx='6' stroke='#31a8ff' stroke-opacity='.55' stroke-width='1.6' stroke-dasharray='6 4'/><g opacity='.42'><rect x='250' y='30' width='82' height='18' rx='4' fill='#31a8ff' fill-opacity='.22' stroke='#31a8ff' stroke-width='1.2'/><rect x='250' y='56' width='82' height='18' rx='4' fill='#31a8ff' fill-opacity='.14' stroke='#31a8ff' stroke-width='1.2'/><rect x='250' y='82' width='82' height='18' rx='4' fill='#31a8ff' fill-opacity='.08' stroke='#31a8ff' stroke-width='1.2'/></g><path d='M56 122Q146 68 232 104' stroke='#7dd3fc' stroke-opacity='.55' stroke-width='5' stroke-linecap='round'/></svg>";
  }
  return "";
}

function getAppCardBadge(app, meta) {
  const tag = app.id === "blender" ? "3D" : app.id === "coreldraw" ? "VECTOR" : app.id === "illustrator" ? "ADOBE" : app.id === "photoshop" ? "RASTER" : "CUSTOM";
  let inner = "";
  const iconFiles = {
    blender: "icon-blender.svg",
    coreldraw: "icon-coreldraw.svg",
    illustrator: "icon-illustrator.svg",
    photoshop: "icon-photoshop.svg",
  };
  if (iconFiles[app.id]) {
    const src = resolveProjectAsset("assets/images/" + iconFiles[app.id]);
    const alt = String(app.name || app.id).replace(/"/g, "&quot;");
    inner = `<img src="${src}" alt="${alt}" width="46" height="46">`;
  } else {
    const letters = String(app.name || "AP").trim().slice(0, 2).toUpperCase().replace(/[<>&]/g, "");
    inner = `<span class="app-card-monogram">${letters}</span>`;
  }
  return { tag, inner };
}

function renderLanding() {
  const stats = getStats(allApps(), allDatasets());
  el.statApps.textContent = String(stats.length);
  el.statCats.textContent = String(stats.reduce((s, a) => s + a.categoryCount, 0));
  el.statTotal.textContent = String(stats.reduce((s, a) => s + a.shortcutCount, 0));

  el.landingAppCards.replaceChildren();
  for (const app of stats) {
    const meta = getAppMeta(app);
    const rgb = hexToRgb(meta.color);
    const card = document.createElement("button");
    card.type = "button";
    card.className = "app-card";
    card.style.setProperty("--card-accent", meta.color);
    card.style.setProperty("--card-rgb", rgb);
    card.addEventListener("click", () => {
      sfx.playKeyDown(0.9);
      setApp(app.id, true);
    });

    const media = document.createElement("div");
    media.className = "app-card-media";
    media.style.backgroundImage = meta.image
      ? `url("${meta.image}")`
      : `radial-gradient(circle at 75% 30%, rgba(${rgb}, 0.55), ${meta.surface} 72%)`;

    const badge = getAppCardBadge(app, meta);
    const iconWrap = document.createElement("span");
    iconWrap.className = "app-card-icon-wrap";
    iconWrap.innerHTML = badge.inner;
    const tagEl = document.createElement("span");
    tagEl.className = "app-card-tag";
    tagEl.textContent = badge.tag;
    const art = getAppCardArtwork(app.id); if (art) media.insertAdjacentHTML("afterbegin", art); media.append(iconWrap, tagEl);

    const body = document.createElement("div");
    body.className = "app-card-body";
    const titleRow = document.createElement("div");
    titleRow.className = "app-card-title-row";
    const dot = document.createElement("span");
    dot.className = "brand-dot";
    dot.style.background = meta.color;
    const h3 = document.createElement("h3");
    h3.textContent = app.name;
    titleRow.append(dot, h3);
    const p = document.createElement("p");
    p.textContent = meta.desc;
    const metaRow = document.createElement("div");
    metaRow.className = "app-card-meta";
    metaRow.innerHTML = `<span>${app.categoryCount} หมวด</span><span>${app.shortcutCount} คีย์</span>${app.isCustom ? "<span>แท็บของฉัน</span>" : ""}`;
    body.append(titleRow, p, metaRow);
    card.append(media, body);
    el.landingAppCards.append(card);
  }

  const addCard = document.createElement("button");
  addCard.type = "button";
  addCard.className = "app-card app-card-add";
  addCard.innerHTML = `<span class="plus">+</span><strong>สร้างแท็บโปรแกรมของคุณ</strong><p>เลือกสี ใส่ภาพปก แล้วแอดคีย์เองได้เลย</p>`;
  addCard.addEventListener("click", openAppModal);
  el.landingAppCards.append(addCard);
}

function renderAppSwitcher() {
  const stats = getStats(allApps(), allDatasets());
  el.labAppSwitcher.replaceChildren();
  for (const app of stats) {
    const meta = getAppMeta(app);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "app-btn" + (app.id === state.appId && state.view === "lab" ? " is-active" : "");
    const left = document.createElement("span");
    left.className = "app-btn-left";
    const dot = document.createElement("span");
    dot.className = "brand-dot";
    dot.style.background = meta.color;
    const name = document.createElement("span");
    name.textContent = app.name;
    left.append(dot, name);
    const count = document.createElement("span");
    count.className = "count";
    count.textContent = String(app.shortcutCount);
    btn.append(left, count);
    btn.addEventListener("click", () => {
      sfx.playKeyDown(0.85);
      setApp(app.id, true);
    });
    el.labAppSwitcher.append(btn);
  }
}

function renderBanner() {
  const app = activeApp();
  if (!app) return;
  const meta = getAppMeta(app);
  const rgb = hexToRgb(meta.color);
  el.bannerTitle.textContent = app.name;
  el.bannerDesc.textContent = meta.desc;
  el.bannerBadge.textContent = app.isCustom ? "CUSTOM TAB" : (app.label || "DEFAULT KEYMAP");
  el.openAddKeyBtn.hidden = !app.isCustom;
  el.deleteAppBtn.hidden = !app.isCustom;
  el.mouseLegend.hidden = app.id !== "blender";
  el.appBannerMedia.style.backgroundImage = meta.image
    ? `url("${meta.image}")`
    : `radial-gradient(circle at 82% 45%, rgba(${rgb}, 0.65), transparent 62%)`;
}

function renderCategories() {
  const cats = getCategories(allDatasets()[state.appId] || {});
  el.categoryList.replaceChildren();
  el.catDatalist.replaceChildren();
  for (const cat of cats) {
    const opt = document.createElement("option");
    opt.value = cat.name;
    el.catDatalist.append(opt);

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "cat-btn" + (state.category === cat.name ? " is-active" : "");
    const label = document.createElement("span");
    label.textContent = cat.name;
    const cnt = document.createElement("span");
    cnt.textContent = String(cat.count);
    btn.append(label, cnt);
    btn.addEventListener("click", () => {
      sfx.playKeyDown(0.65);
      state.category = state.category === cat.name ? "" : cat.name;
      if (state.view !== "lab") setView("lab");
      else {
        renderCategories();
        renderShortcuts();
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    el.categoryList.append(btn);
  }
}

function renderShortcuts() {
  const app = activeApp();
  const conflictTotal = state.decorated.filter((x) => x.conflictCount > 0).length;
  el.conflictTotalBadge.textContent = String(conflictTotal);
  const items = filterEntries(state.decorated, {
    category: state.category,
    query: state.query,
    conflictsOnly: state.conflictsOnly,
  });

  el.resultCount.textContent = `${items.length} รายการ`;
  el.searchClearBtn.hidden = !state.query;
  el.shortcutList.replaceChildren();

  if (!items.length) {
    const empty = document.createElement("div");
    empty.className = "empty-card";
    empty.innerHTML = app?.isCustom && !state.decorated.length
      ? "<h3>แท็บนี้ยังไม่มีคีย์ลัด</h3><p>กดปุ่ม <strong>+ เพิ่มคีย์</strong> ด้านบนเพื่อเริ่มเพิ่มคีย์ลัดของคุณได้เลย</p>"
      : "<h3>ไม่พบรายการที่ตรงเงื่อนไข</h3><p>ลองล้างคำค้นหรือปิดตัวกรอง</p>";
    el.shortcutList.append(empty);
    return;
  }

  // Group by category for clean V1-style readability
  const groups = new Map();
  for (const item of items) {
    if (!groups.has(item.category)) groups.set(item.category, []);
    groups.get(item.category).push(item);
  }

  el.shortcutList.classList.toggle("is-single", groups.size === 1);
  const frag = document.createDocumentFragment();
  for (const [catName, rows] of groups.entries()) {
    const section = document.createElement("section");
    section.className = "cat-section";

    const head = document.createElement("div");
    head.className = "cat-section-head";
    const h2 = document.createElement("h2");
    h2.textContent = catName;
    const cnt = document.createElement("span");
    cnt.textContent = `${rows.length} คีย์`;
    head.append(h2, cnt);
    section.append(head);

    const body = document.createElement("div");
    body.className = "cat-section-body";
    for (const entry of rows) {
      const row = document.createElement("button");
      row.type = "button";
      row.className = "sc-row";

      const main = document.createElement("div");
      main.className = "sc-main";
      const titleRow = document.createElement("div");
      titleRow.className = "sc-title-row";
      const title = document.createElement("span");
      title.className = "sc-title";
      title.textContent = entry.item.description;
      titleRow.append(title);

      if (entry.conflictCount > 0) {
        const b = document.createElement("span");
        b.className = "badge-conflict";
        const distinctCats = entry.conflictCategories?.length || 0;
        b.textContent = distinctCats > 1 || (distinctCats === 1 && entry.conflictCategories[0] !== entry.category)
          ? `ร่วมกัน ${distinctCats + 1} หมวด`
          : `ร่วมกัน ${entry.conflictCount}`;
        b.title = `ใช้ร่วมกับหมวด: ${(entry.conflictCategories || []).join(", ")}`;
        titleRow.append(b);
      }

      const thai = document.createElement("div");
      thai.className = "sc-thai";
      thai.textContent = entry.item.description_thai || "";
      main.append(titleRow, thai);

      const chips = document.createElement("div");
      chips.className = "chip-row";
      renderChips(chips, extractRichTokens(entry.item));

      row.append(main, chips);
      row.addEventListener("click", () => {
        sfx.playKeyDown(0.75);
        openDetailDrawer(entry);
        updateStickyCombo(entry.chips);
      });
      body.append(row);
    }
    section.append(body);
    frag.append(section);
  }
  el.shortcutList.append(frag);
}

function openDetailDrawer(entry) {
  if (!entry) return;
  const app = activeApp();
  state.selectedId = entry.id;
  el.inspCat.textContent = entry.category;
  el.inspTitle.textContent = entry.item.description;
  el.inspThai.textContent = entry.item.description_thai || "";
  el.inspNote.hidden = !entry.item.note;
  el.inspNote.textContent = entry.item.note || "";
  const rich = extractRichTokens(entry.item);
  renderChips(el.inspCurrentChips, rich);
  const totalChars = rich.reduce((n, t) => n + (typeof t === "string" ? t.length : (t?.label?.length || 3)), 0);
  el.inspCurrentChips.classList.toggle("is-dense", totalChars > 26 || rich.length > 7);
  el.inspCurrentChips.classList.toggle("is-medium", totalChars > 14 && totalChars <= 26 && rich.length <= 7);
  el.deleteEntryBtn.hidden = !app?.isCustom;

  if (entry.conflicts.length > 0) {
    el.inspConflictsBlock.hidden = false;
    el.inspConflictsList.replaceChildren();
    for (const c of entry.conflicts) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "collision-item";
      btn.innerHTML = `<strong>${c.description}</strong><small>${c.category} · ${c.displayKeys}</small>`;
      btn.addEventListener("click", () => {
        const target = state.decorated.find((x) => x.id === c.id);
        if (target) openDetailDrawer(target);
      });
      el.inspConflictsList.append(btn);
    }
  } else {
    el.inspConflictsBlock.hidden = true;
  }
  el.detailDrawer.hidden = false;
}

function closeDetailDrawer() {
  el.detailDrawer.hidden = true;
}

function renderLab() {
  renderAppSwitcher();
  renderBanner();
  renderCategories();
  renderShortcuts();
}

function openAddKeyModal() {
  state.recordingNewKey = false;
  state.newKeyTokens = [];
  el.addKeyForm.reset();
  el.newKeyRecordBtn.classList.remove("is-recording");
  el.newKeyRecordBtn.textContent = "กดเพื่อบันทึกปุ่ม...";
  el.newKeyPreview.hidden = true;
  el.addKeyModal.hidden = false;
  el.newKeyCat.focus();
}

function closeAddKeyModal() {
  state.recordingNewKey = false;
  el.addKeyModal.hidden = true;
}

function openAppModal() {
  state.pendingImageData = "";
  el.createAppForm.reset();
  el.appColorInput.value = "#31a8ff";
  el.appModal.hidden = false;
  el.appNameInput.focus();
}

function closeAppModal() {
  el.appModal.hidden = true;
}

function renderColorPresets() {
  el.colorPresets.replaceChildren();
  for (const preset of COLOR_PRESETS) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "swatch";
    btn.title = preset.name;
    btn.style.background = preset.color;
    btn.addEventListener("click", () => { el.appColorInput.value = preset.color; });
    el.colorPresets.append(btn);
  }
}

function setupEvents() {
  renderColorPresets();
  updateSfxUi();

  el.sfxSelect.addEventListener("change", () => {
    const next = sfx.setProfile(el.sfxSelect.value);
    const saved = writePreference(STORAGE_SFX_KEY, next);
    updateSfxUi();
    if (next !== "off") sfx.playConfirm();
    showToast(saved
      ? (next === "off" ? "ปิดเสียง SFX แล้ว" : `เปลี่ยนเสียงเป็น ${next.toUpperCase()}`)
      : "เปลี่ยนเสียงแล้ว แต่เบราว์เซอร์ไม่อนุญาตให้บันทึกการตั้งค่า");
  });

  el.brandHome.addEventListener("click", (e) => {
    e.preventDefault();
    setView("landing");
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  document.querySelectorAll("[data-view-btn]").forEach((btn) => {
    btn.addEventListener("click", () => {
      sfx.playKeyDown(0.7);
      setView(btn.dataset.viewBtn);
    });
  });
  el.enterLabBtn.addEventListener("click", () => { sfx.playConfirm(); setView("lab"); });
  el.landingNewAppBtn.addEventListener("click", openAppModal);
  el.newAppBtn.addEventListener("click", openAppModal);
  el.modalCloseBtn.addEventListener("click", closeAppModal);
  el.modalCancelBtn.addEventListener("click", closeAppModal);
  el.appModal.addEventListener("click", (e) => { if (e.target === el.appModal) closeAppModal(); });

  el.closeDetailBtn.addEventListener("click", closeDetailDrawer);
  el.detailDrawer.addEventListener("click", (e) => { if (e.target === el.detailDrawer) closeDetailDrawer(); });

  el.openAddKeyBtn.addEventListener("click", openAddKeyModal);
  el.closeAddKeyBtn.addEventListener("click", closeAddKeyModal);
  el.cancelAddKeyBtn.addEventListener("click", closeAddKeyModal);
  el.addKeyModal.addEventListener("click", (e) => { if (e.target === el.addKeyModal) closeAddKeyModal(); });

  el.appImageFile.addEventListener("change", () => {
    const file = el.appImageFile.files?.[0];
    if (!file) return;
    if (file.size > 1.5 * 1024 * 1024) {
      showToast("ไฟล์ใหญ่เกิน 1.5MB กรุณาเลือกรูปที่เล็กลง");
      el.appImageFile.value = "";
      return;
    }
    const reader = new FileReader();
    reader.onload = () => { state.pendingImageData = String(reader.result || ""); };
    reader.readAsDataURL(file);
  });

  el.createAppForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = el.appNameInput.value.trim();
    if (!name) return;
    const color = el.appColorInput.value || "#31a8ff";
    const preset = COLOR_PRESETS.find((p) => p.color.toLowerCase() === color.toLowerCase());
    const image = state.pendingImageData || el.appImageUrl.value.trim();
    const newApp = {
      id: createCustomAppId(name),
      name,
      label: el.appDescInput.value.trim() || "Custom Shortcut Library",
      color,
      surface: preset?.surface || "#101622",
      image,
      isCustom: true,
    };
    state.customApps.push(newApp);
    state.customDatasets[newApp.id] = {};
    saveCustomStorage();
    closeAppModal();
    sfx.playConfirm();
    setApp(newApp.id, true);
    showToast(`สร้างแท็บ "${name}" เรียบร้อย`);
  });

  el.newKeyRecordBtn.addEventListener("click", () => {
    state.recordingNewKey = !state.recordingNewKey;
    el.newKeyRecordBtn.classList.toggle("is-recording", state.recordingNewKey);
    el.newKeyRecordBtn.textContent = state.recordingNewKey
      ? "กำลังฟัง... กดคีย์จริง (Esc ยกเลิก)"
      : "กดเพื่อบันทึกปุ่ม...";
    sfx.playKeyDown(0.8);
  });

  el.addKeyForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const app = activeApp();
    if (!app?.isCustom) return;
    if (!state.newKeyTokens.length) {
      sfx.playWrong();
      showToast("กรุณากดบันทึกปุ่มคีย์ลัดก่อน");
      return;
    }
    const cat = el.newKeyCat.value.trim() || "General";
    const desc = el.newKeyEn.value.trim();
    if (!desc) return;
    const ds = state.customDatasets[app.id] || {};
    if (!ds[cat]) ds[cat] = [];
    ds[cat].push({
      description: desc,
      description_thai: el.newKeyTh.value.trim(),
      note: el.newKeyNote.value.trim(),
      shortcut: tokensToShortcutParts(state.newKeyTokens),
    });
    state.customDatasets[app.id] = ds;
    saveCustomStorage();
    recomputeDecorated();
    closeAddKeyModal();
    sfx.playConfirm();
    renderLab();
    showToast(`เพิ่ม "${desc}" แล้ว`);
  });

  el.deleteEntryBtn.addEventListener("click", () => {
    const app = activeApp();
    if (!app?.isCustom || !state.selectedId) return;
    const entry = state.decorated.find((x) => x.id === state.selectedId);
    if (!entry) return;
    const list = state.customDatasets[app.id]?.[entry.category];
    if (Array.isArray(list)) {
      list.splice(entry.index, 1);
      if (!list.length) delete state.customDatasets[app.id][entry.category];
      saveCustomStorage();
      closeDetailDrawer();
      recomputeDecorated();
      renderLab();
      showToast("ลบคีย์ลัดแล้ว");
    }
  });

  el.deleteAppBtn.addEventListener("click", () => {
    const app = activeApp();
    if (!app?.isCustom) return;
    state.customApps = state.customApps.filter((a) => a.id !== app.id);
    delete state.customDatasets[app.id];
    saveCustomStorage();
    showToast(`ลบแท็บ "${app.name}" แล้ว`);
    setApp(state.builtinApps[0]?.id || "blender", true);
  });

  el.randomBtn.addEventListener("click", () => {
    const pick = pickRandomEntry(state.decorated, state.selectedId);
    if (!pick) { showToast("ยังไม่มีคีย์ลัดให้สุ่ม"); return; }
    sfx.playConfirm();
    openDetailDrawer(pick);
    updateStickyCombo(pick.chips);
  });

  el.copyComboBtn.addEventListener("click", async () => {
    const entry = state.decorated.find((x) => x.id === state.selectedId);
    if (!entry) return;
    const copied = await copyText(entry.displayKeys);
    if (copied) {
      sfx.playCopy();
      showToast(`คัดลอก "${entry.displayKeys}" แล้ว`);
    } else {
      showToast("คัดลอกไม่สำเร็จ กรุณาเลือกข้อความแล้วคัดลอกเอง");
    }
  });

  el.heroSoundBtn.addEventListener("click", () => {
    document.querySelectorAll("[data-demo-key]").forEach((btn, idx) => {
      setTimeout(() => {
        btn.classList.add("is-pressed");
        sfx.playKeyDown(0.95);
        updateStickyCombo([btn.dataset.demoKey]);
        setTimeout(() => btn.classList.remove("is-pressed"), 120);
      }, idx * 80);
    });
  });

  el.heroStage.addEventListener("pointermove", (e) => {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = el.heroStage.getBoundingClientRect();
    const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -16;
    const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 20;
    el.keyRig.style.transform = `rotateX(${10 + rx}deg) rotateY(${-10 + ry}deg)`;
  });
  el.heroStage.addEventListener("pointerleave", () => {
    el.keyRig.style.transform = "rotateX(11deg) rotateY(-10deg)";
  });

  document.querySelectorAll("[data-demo-key]").forEach((btn) => {
    btn.addEventListener("click", () => {
      btn.classList.add("is-pressed");
      sfx.playKeyDown(1);
      updateStickyCombo([btn.dataset.demoKey]);
      setTimeout(() => btn.classList.remove("is-pressed"), 120);
    });
  });

  el.clearCatBtn.addEventListener("click", () => {
    state.category = "";
    renderCategories();
    if (state.view === "lab") renderShortcuts();
  });
  el.filterConflicts.addEventListener("change", () => {
    state.conflictsOnly = el.filterConflicts.checked;
    renderShortcuts();
  });
  el.labSearch.addEventListener("input", () => {
    state.query = el.labSearch.value;
    renderShortcuts();
  });
  el.searchClearBtn.addEventListener("click", () => {
    state.query = "";
    el.labSearch.value = "";
    renderShortcuts();
    el.labSearch.focus();
  });

  el.exportJsonBtn.addEventListener("click", () => {
    if (!state.customApps.length) { showToast("ยังไม่มีแท็บโปรแกรมที่คุณสร้างเอง"); return; }
    const payload = buildCustomExportPayload(state.customApps, state.customDatasets);
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "keyhub-lab-custom-apps.json";
    a.click();
    URL.revokeObjectURL(url);
    sfx.playConfirm();
    showToast("Export แท็บโปรแกรมของคุณแล้ว");
  });

  el.importJsonInput.addEventListener("change", async () => {
    const file = el.importJsonInput.files?.[0];
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text());
      const res = validateCustomImportPayload(parsed);
      if (!res.ok) { sfx.playWrong(); showToast(res.error); return; }
      for (const app of res.apps) {
        const idx = state.customApps.findIndex((a) => a.id === app.id);
        if (idx >= 0) state.customApps[idx] = app;
        else state.customApps.push(app);
        state.customDatasets[app.id] = res.datasets[app.id];
      }
      saveCustomStorage();
      sfx.playConfirm();
      renderAppSwitcher();
      renderLanding();
      if (state.view === "lab") renderLab();
      showToast(`Import สำเร็จ ${res.count} โปรแกรม`);
    } catch {
      sfx.playWrong();
      showToast("อ่านไฟล์ JSON ไม่สำเร็จ");
    } finally {
      el.importJsonInput.value = "";
    }
  });

  el.comboClearBtn.addEventListener("click", () => updateStickyCombo([]));

  window.addEventListener("keydown", (e) => {
    const target = e.target;
    const isInput = target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.tagName === "SELECT" || target.isContentEditable);

    if (e.key === "Escape") {
      if (state.recordingNewKey) { state.recordingNewKey = false; el.newKeyRecordBtn.classList.remove("is-recording"); el.newKeyRecordBtn.textContent = "กดเพื่อบันทึกปุ่ม..."; return; }
      if (!el.addKeyModal.hidden) { closeAddKeyModal(); return; }
      if (!el.appModal.hidden) { closeAppModal(); return; }
      if (!el.detailDrawer.hidden) { closeDetailDrawer(); return; }
      if (state.view === "lab" && state.query) { state.query = ""; el.labSearch.value = ""; renderShortcuts(); return; }
    }

    if (state.recordingNewKey) {
      const combo = formatRecordedEvent(e);
      if (!combo) return;
      e.preventDefault();
      state.newKeyTokens = combo;
      state.recordingNewKey = false;
      el.newKeyRecordBtn.classList.remove("is-recording");
      el.newKeyRecordBtn.textContent = "กดเพื่อบันทึกใหม่...";
      const row = document.createElement("div");
      row.className = "chip-row";
      renderChips(row, combo);
      el.newKeyPreview.replaceChildren(row);
      el.newKeyPreview.hidden = false;
      sfx.playKeyDown(1);
      updateStickyCombo(combo);
      return;
    }

    if (state.view === "lab" && (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      el.labSearch.focus();
      el.labSearch.select();
      return;
    }
    if (state.view === "lab" && e.key === "/" && !isInput) {
      e.preventDefault();
      el.labSearch.focus();
      return;
    }

    if (!isInput && el.appModal.hidden && el.addKeyModal.hidden) {
      const live = formatRecordedEvent(e);
      if (live) {
        sfx.playKeyDown(0.85);
        updateStickyCombo(live);
      }
    }
  });

  window.addEventListener("keyup", (e) => {
    const target = e.target;
    const isInput = target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.tagName === "SELECT" || target.isContentEditable);
    if (!isInput) sfx.playKeyUp();
  });
}

async function init() {
  try {
    loadCustomStorage();
    const { apps, datasets } = await loadLibrary();
    state.builtinApps = apps;
    state.builtinDatasets = datasets;
    const first = allApps()[0];
    if (first) { state.appId = first.id; applyAppTheme(first); }
    recomputeDecorated();
    setupEvents();
    renderAppSwitcher();
    renderCategories();
    renderLanding();
  } catch (err) {
    el.landingAppCards.innerHTML = `<div class="empty-card"><h3>โหลดคลังข้อมูลไม่สำเร็จ</h3><p>${err.message}</p></div>`;
  }
}

init();

// === PigZig Zero-G Space Physics Buddy (Local Hover + Settle Where Thrown) ===
function initPigZigBuddy() {
  const buddy = document.getElementById("pigzig-buddy");
  const bubble = document.getElementById("pz-buddy-bubble");
  const sparksBox = buddy && buddy.querySelector(".pz-buddy-sparks");
  if (!buddy) return;
  const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const CALLOUTS = ["BOING!", "SOFT~", "FLOAT~", "THOCK!", "NICE!", "POOF!"];
  const st = { x: 0, y: 0, anchorX: 0, anchorY: 0, vx: 0, vy: 0, rot: 0, vrot: 0, sx: 1, sy: 1, vsx: 0, vsy: 0, dragging: false, moved: false, thrown: false, startX: 0, startY: 0, lastX: 0, lastY: 0, lastT: 0, mx: 0, my: 0, t: 0, trailTick: 0, bubbleTimer: null, exciteTimer: null };
  function clampRot(v) { return Math.max(-14, Math.min(14, v)); }
  function emitSparks(count, speed) {
    if (!sparksBox || reduceMotion) return;
    for (let i = 0; i < count; i++) {
      const d = document.createElement("span");
      d.className = "pz-spark-dot";
      const a = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const dist = speed * (0.7 + Math.random() * 0.55);
      d.style.setProperty("--dx", (Math.cos(a) * dist).toFixed(1) + "px");
      d.style.setProperty("--dy", (Math.sin(a) * dist).toFixed(1) + "px");
      if (i % 2 === 1) d.style.background = "#f5f7f9";
      sparksBox.append(d);
      setTimeout(() => d.remove(), 660);
    }
  }
  function emitWarp() {
    if (reduceMotion) return;
    const ring = document.createElement("span");
    ring.className = "pz-warp-ring";
    buddy.append(ring);
    setTimeout(() => ring.remove(), 540);
  }
  function emitTrail() {
    if (reduceMotion) return;
    const r = buddy.getBoundingClientRect();
    const dot = document.createElement("span");
    dot.className = "pz-trail-dot";
    dot.style.left = (r.left + r.width / 2 + (Math.random() - 0.5) * 12).toFixed(1) + "px";
    dot.style.top = (r.top + r.height / 2 + (Math.random() - 0.5) * 12).toFixed(1) + "px";
    if (Math.random() > 0.55) dot.style.background = "#f5f7f9";
    document.body.append(dot);
    setTimeout(() => dot.remove(), 540);
  }
  function showBubble(text) {
    if (!bubble || !text) return;
    bubble.textContent = text.length > 15 ? text.slice(0, 15) + "..." : text;
    bubble.classList.add("is-show");
    clearTimeout(st.bubbleTimer);
    st.bubbleTimer = setTimeout(() => bubble.classList.remove("is-show"), 1050);
  }
  function excite(ms) {
    buddy.classList.add("is-excited");
    clearTimeout(st.exciteTimer);
    st.exciteTimer = setTimeout(() => buddy.classList.remove("is-excited"), ms || 420);
  }
  function jellyBoing(amt) {
    st.sx = 1 + amt;
    st.sy = 1 - amt * 0.85;
    st.vsx = 0; st.vsy = 0;
  }
  function impulse(label, kind) {
    if (kind === "click") {
      st.vy -= 2.4;
      st.vx += (Math.random() - 0.5) * 1.4;
      st.vrot += (Math.random() - 0.5) * 3.0;
      jellyBoing(0.28);
      excite(520);
      emitSparks(8, 52); emitWarp();
    } else {
      st.vy -= kind === "combo" ? 1.8 : 1.1;
      st.vrot += (Math.random() - 0.5) * 2.0;
      jellyBoing(kind === "combo" ? 0.2 : 0.14);
      excite(300);
      if (kind === "combo") emitSparks(4, 34);
    }
    if (label) showBubble(label);
  }
  function getBounds() {
    const r = buddy.getBoundingClientRect();
    const rightBase = window.innerWidth <= 640 ? 14 : 22;
    const bottomBase = window.innerWidth <= 640 ? 92 : 84;
    const w = r.width || 96;
    const h = r.height || 96;
    return { minX: -(window.innerWidth - w - rightBase - 8), maxX: rightBase - 8, minY: -(window.innerHeight - h - bottomBase - 8), maxY: bottomBase - 10 };
  }
  function bounceBounds(b) {
    if (st.x < b.minX) { st.x = b.minX; st.vx = Math.abs(st.vx) * 0.55; jellyBoing(-0.2); st.anchorX = st.x; }
    if (st.x > b.maxX) { st.x = b.maxX; st.vx = -Math.abs(st.vx) * 0.55; jellyBoing(-0.2); st.anchorX = st.x; }
    if (st.y < b.minY) { st.y = b.minY; st.vy = Math.abs(st.vy) * 0.55; jellyBoing(0.2); st.anchorY = st.y; }
    if (st.y > b.maxY) { st.y = b.maxY; st.vy = -Math.abs(st.vy) * 0.55; jellyBoing(0.2); st.anchorY = st.y; }
  }
  buddy.addEventListener("pointerdown", (e) => {
    st.dragging = true;
    st.moved = false;
    st.thrown = false;
    st.startX = e.clientX;
    st.startY = e.clientY;
    st.lastX = e.clientX;
    st.lastY = e.clientY;
    st.lastT = performance.now();
    st.vx = 0; st.vy = 0;
    jellyBoing(0.18);
    buddy.setPointerCapture(e.pointerId);
    excite(560);
  });
  buddy.addEventListener("pointermove", (e) => {
    if (!st.dragging) return;
    const dx = e.clientX - st.lastX;
    const dy = e.clientY - st.lastY;
    const dt = Math.max(8, performance.now() - st.lastT);
    if (Math.hypot(e.clientX - st.startX, e.clientY - st.startY) > 6) st.moved = true;
    st.x += dx; st.y += dy;
    st.anchorX = st.x; st.anchorY = st.y;
    st.vx = Math.max(-16, Math.min(16, (dx / dt) * 13));
    st.vy = Math.max(-16, Math.min(16, (dy / dt) * 13));
    st.rot = clampRot(st.rot * 0.7 + st.vx * 0.5);
    st.trailTick++; if (st.trailTick % 3 === 0) emitTrail();
    st.lastX = e.clientX; st.lastY = e.clientY; st.lastT = performance.now();
  });
  function endDrag() {
    if (!st.dragging) return;
    st.dragging = false;
    if (!st.moved) {
      sfx.playConfirm();
      impulse(CALLOUTS[Math.floor(Math.random() * CALLOUTS.length)], "click");
    } else {
      st.thrown = true;
      jellyBoing(0.24);
      if (Math.hypot(st.vx, st.vy) > 4) { showBubble("WHEEE!"); emitSparks(5, 36); }
    }
  }
  buddy.addEventListener("pointerup", endDrag);
  buddy.addEventListener("pointercancel", endDrag);
  buddy.addEventListener("dblclick", () => {
    st.thrown = false; st.anchorX = 0; st.anchorY = 0; st.vx = 0; st.vy = 0; st.vrot = 2;
    jellyBoing(0.28);
    sfx.playKeyDown(0.95);
    showBubble("HOME!");
    emitWarp(); emitSparks(8, 50);
  });
  window.addEventListener("pointermove", (e) => { st.mx = e.clientX; st.my = e.clientY; });
  window.addEventListener("keydown", (e) => {
    const t = e.target;
    if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable)) return;
    const combo = formatRecordedEvent(e);
    if (combo && combo.length) impulse(combo.join(" + "), combo.length > 1 ? "combo" : "key");
  });
  document.querySelectorAll("[data-demo-key]").forEach((btn) => {
    btn.addEventListener("click", () => impulse(btn.dataset.demoKey, "combo"));
  });
  function tick() {
    st.t += 0.02;
    if (!st.dragging) {
      const b = getBounds();
      if (st.thrown) {
        st.vx *= 0.945;
        st.vy *= 0.945;
        st.x += st.vx;
        st.y += st.vy;
        bounceBounds(b);
        st.anchorX = st.x;
        st.anchorY = st.y;
        if (Math.hypot(st.vx, st.vy) > 2.6) { st.trailTick++; if (st.trailTick % 3 === 0) emitTrail(); }
        if (Math.hypot(st.vx, st.vy) < 0.12) { st.thrown = false; st.vx = 0; st.vy = 0; }
      } else {
        st.vx = (st.vx + (st.anchorX - st.x) * 0.08) * 0.82;
        st.vy = (st.vy + (st.anchorY - st.y) * 0.08) * 0.82;
        st.x += st.vx;
        st.y += st.vy;
      }
      const targetRot = clampRot(st.vx * 2.0);
      st.vrot = (st.vrot + (targetRot - st.rot) * 0.12) * 0.8;
      st.rot = clampRot(st.rot + st.vrot);
      st.vsx = (st.vsx + (1 - st.sx) * 0.22) * 0.72;
      st.vsy = (st.vsy + (1 - st.sy) * 0.22) * 0.72;
      st.sx += st.vsx;
      st.sy += st.vsy;
    }
    const hoverX = reduceMotion || st.dragging ? 0 : Math.cos(st.t * 0.55) * 14 + Math.sin(st.t * 0.29) * 5;
    const hoverY = reduceMotion || st.dragging ? 0 : Math.sin(st.t * 0.72) * 12 + Math.cos(st.t * 0.34) * 5;
    const breathe = reduceMotion || st.dragging ? 0 : Math.sin(st.t * 1.15) * 0.022;
    let lean = 0;
    if (!st.dragging && !reduceMotion && st.mx) {
      const r = buddy.getBoundingClientRect();
      const dx = st.mx - (r.left + r.width / 2);
      const dy = st.my - (r.top + r.height / 2);
      if (Math.hypot(dx, dy) < 240) lean = Math.max(-5, Math.min(5, dx * 0.02));
    }
    const drawRot = clampRot(st.rot + lean);
    buddy.style.transform = "translate3d(" + (st.x + hoverX).toFixed(2) + "px," + (st.y + hoverY).toFixed(2) + "px,0) rotate(" + drawRot.toFixed(2) + "deg) scale(" + (st.sx + breathe).toFixed(3) + "," + (st.sy - breathe).toFixed(3) + ")";
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}
initPigZigBuddy();

// === Mobile Sidebar Drawer Controller ===
function initMobileNav() {
  const btn = document.getElementById("mobile-menu-btn");
  const backdrop = document.getElementById("sidebar-backdrop");
  const sidebar = document.querySelector(".sidebar");
  if (!btn || !backdrop || !sidebar) return;
  function setOpen(open) {
    document.body.classList.toggle("is-nav-open", open);
    backdrop.hidden = !open;
    btn.setAttribute("aria-expanded", String(open));
  }
  btn.addEventListener("click", () => setOpen(!document.body.classList.contains("is-nav-open")));
  backdrop.addEventListener("click", () => setOpen(false));
  sidebar.addEventListener("click", (e) => {
    if (e.target.closest(".app-btn, .cat-btn, .brand, .fanpage-card")) setOpen(false);
  });
  window.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });
  window.addEventListener("resize", () => { if (window.innerWidth > 980) setOpen(false); });
}
initMobileNav();

// === Application Brand Icons ===
// The root page has a /BlenderKeys/ base URL, so resolve file assets from this module.
function syncApplicationBrandIcons() {
  const apps = allApps();
  const iconSource = (app) => {
    if (!app?.icon) return "";
    if (app.icon.startsWith("http") || app.icon.startsWith("data:")) return app.icon;
    return resolveProjectAsset(app.icon);
  };
  for (const [index, button] of [...el.labAppSwitcher.querySelectorAll(".app-btn")].entries()) {
    const app = apps[index];
    const dot = button.querySelector(".app-btn-left .brand-dot");
    const src = iconSource(app);
    if (!dot || !src) continue;
    const icon = document.createElement("img");
    icon.className = "app-brand-icon";
    icon.src = src;
    icon.alt = "";
    icon.setAttribute("aria-hidden", "true");
    dot.replaceWith(icon);
  }
  for (const [index, card] of [...el.landingAppCards.querySelectorAll(".app-card:not(.app-card-add)")].entries()) {
    const app = apps[index];
    const wrap = card.querySelector(".app-card-icon-wrap");
    const tag = card.querySelector(".app-card-tag");
    const src = iconSource(app);
    if (tag && app?.categoryLabel && tag.textContent !== app.categoryLabel) tag.textContent = app.categoryLabel;
    if (!wrap || !src) continue;
    const currentIcon = wrap.querySelector("img.app-brand-icon");
    if (currentIcon?.getAttribute("src") === src) continue;
    const icon = document.createElement("img");
    icon.className = "app-brand-icon";
    icon.src = src;
    icon.alt = app.name;
    wrap.replaceChildren(icon);
  }
}
const appIconObserver = new MutationObserver(syncApplicationBrandIcons);
appIconObserver.observe(el.labAppSwitcher, { childList: true });
appIconObserver.observe(el.landingAppCards, { childList: true });
syncApplicationBrandIcons();
