const MODIFIER_ORDER = ["ctrl", "alt", "shift", "meta"];
const MODIFIER_DISPLAY = {
  ctrl: "Ctrl",
  control: "Ctrl",
  alt: "Alt",
  option: "Alt",
  shift: "Shift",
  meta: "Meta",
  win: "Meta",
  cmd: "Meta",
  command: "Meta",
};

export const COLOR_PRESETS = [
  { name: "Blender", color: "#ea7600", surface: "#1a120b" },
  { name: "CorelDRAW", color: "#1b9e4b", surface: "#0b1a12" },
  { name: "Illustrator", color: "#ff9a00", surface: "#261205" },
  { name: "Photoshop", color: "#31a8ff", surface: "#0a1929" },
  { name: "After Effects", color: "#9999ff", surface: "#12122b" },
  { name: "Figma", color: "#a259ff", surface: "#1a1029" },
  { name: "Premiere", color: "#ea77ff", surface: "#24102b" },
  { name: "VS Code", color: "#0098ff", surface: "#0a1826" },
  { name: "Crimson", color: "#ff4d6d", surface: "#240d14" },
];

export function normalize(value = "") {
  return String(value ?? "")
    .normalize("NFKC")
    .toLocaleLowerCase()
    .replace(/[＋]/g, "+")
    .replace(/\s+/g, " ")
    .trim();
}

export function extractKeyTokens(item = {}) {
  return (item.shortcut || [])
    .map((part) => {
      const raw = typeof part === "string" ? part : part?.key;
      return String(raw || "")
        .replace(/<img\b[^>]*\balt=["']([^"']*)["'][^>]*>/gi, "$1")
        .replace(/<[^>]*>/g, "")
        .trim();
    })
    .filter(Boolean);
}

const SEP_TOKENS = new Set(["+", "→", "->", "/", "|", ",", "or", "then", "–", "—"]);

export function extractRichTokens(item = {}) {
  const out = [];
  for (const part of item.shortcut || []) {
    const raw = String(typeof part === "string" ? part : part?.key || "").trim();
    if (!raw) continue;
    const imgMatch = raw.match(/<img\b[^>]*\bsrc=["']([^"']+)["'][^>]*>/i);
    if (imgMatch) {
      const altMatch = raw.match(/\balt=["']([^"']*)["']/i);
      const src = imgMatch[1].startsWith("assets/") ? new URL("../" + imgMatch[1], import.meta.url).href : imgMatch[1];
      out.push({ type: "icon", src, alt: (altMatch?.[1] || "Mouse").trim() });
      continue;
    }
    const text = raw.replace(/<[^>]*>/g, "").trim();
    if (!text) continue;
    const cls = String(part?.class || "");
    if (SEP_TOKENS.has(text.toLowerCase()) || (!cls && /^[+→/|,-]+$/.test(text))) {
      out.push({ type: "sep", label: text });
    } else {
      out.push({ type: "key", label: text });
    }
  }
  return out;
}

export function shortcutText(item = {}) {
  return extractKeyTokens(item)
    .join(" ")
    .replace(/\s*\+\s*/g, " + ")
    .replace(/\s*→\s*/g, " → ")
    .replace(/\s*\/\s*/g, " / ")
    .trim();
}

export function tokensToShortcutParts(tokens = []) {
  const parts = [];
  const clean = tokens.map((t) => String(t || "").trim()).filter((t) => t && t !== "+");
  clean.forEach((key, idx) => {
    if (idx > 0) parts.push({ key: "+", class: "" });
    parts.push({ key, class: "shortcut-key" });
  });
  return parts;
}

export function canonicalComboFromTokens(tokens = []) {
  const cleaned = tokens
    .map((token) => String(token || "").trim())
    .filter((token) => token && token !== "+");
  if (!cleaned.length) return "";

  const joined = cleaned.join(" ");
  if (/→/.test(joined) || /\s\/\s/.test(joined)) {
    return normalize(joined);
  }

  const mods = [];
  const keys = [];
  for (const raw of cleaned) {
    const low = normalize(raw);
    if (MODIFIER_DISPLAY[low]) {
      const canon = MODIFIER_DISPLAY[low].toLowerCase();
      if (!mods.includes(canon)) mods.push(canon);
    } else {
      keys.push(low);
    }
  }
  mods.sort((a, b) => MODIFIER_ORDER.indexOf(a) - MODIFIER_ORDER.indexOf(b));
  return [...mods, ...keys].join("+");
}

export function canonicalCombo(item = {}) {
  return canonicalComboFromTokens(extractKeyTokens(item));
}

export function validEntries(data = {}) {
  return Object.entries(data).flatMap(([category, items]) =>
    (items || [])
      .map((item, index) => ({ category, index, item, id: `${category}::${index}` }))
      .filter(
        (x) =>
          x.item &&
          !x.item.header &&
          x.item.description &&
          Array.isArray(x.item.shortcut)
      )
  );
}

export function countShortcuts(data = {}) {
  return validEntries(data).length;
}

export function getCategories(data = {}) {
  return Object.keys(data)
    .map((name) => ({
      name,
      count: validEntries({ [name]: data[name] }).length,
    }))
    .filter((cat) => cat.count > 0);
}

export function getStats(apps = [], datasets = {}) {
  return apps.map((app) => {
    const data = datasets[app.id] || {};
    const categories = getCategories(data);
    return {
      ...app,
      categoryCount: categories.length,
      shortcutCount: countShortcuts(data),
    };
  });
}

export function isPopularCategory(category = "") {
  return /popular/i.test(String(category || ""));
}

export function decorateWithConflicts(entries = []) {
  const bucket = new Map();
  const enriched = entries.map((entry) => {
    const displayKeys = shortcutText(entry.item);
    const chips = extractKeyTokens(entry.item).filter((t) => !SEP_TOKENS.has(t.toLowerCase()));
    const comboKey = canonicalCombo(entry.item);
    const record = {
      ...entry,
      displayKeys,
      chips,
      comboKey,
      isPopular: isPopularCategory(entry.category),
      conflicts: [],
      conflictCount: 0,
      conflictCategories: [],
    };
    // Exclude Popular Shortcuts cross-listings so curated duplicates are NOT flagged as conflicts.
    if (comboKey && !record.isPopular) {
      if (!bucket.has(comboKey)) bucket.set(comboKey, []);
      bucket.get(comboKey).push(record);
    }
    return record;
  });

  for (const group of bucket.values()) {
    if (group.length > 1) {
      for (const rec of group) {
        const others = group.filter((other) => other.id !== rec.id);
        const cats = [...new Set(others.map((other) => other.category))];
        rec.conflicts = others.map((other) => ({
          id: other.id,
          category: other.category,
          description: other.item.description,
          description_thai: other.item.description_thai || "",
          displayKeys: other.displayKeys,
        }));
        rec.conflictCategories = cats;
        rec.conflictCount = others.length;
      }
    }
  }
  return enriched;
}

export function filterEntries(decorated = [], { category = "", query = "", conflictsOnly = false } = {}) {
  const terms = normalize(query).split(" ").filter(Boolean);
  return decorated.filter((entry) => {
    if (category && entry.category !== category) return false;
    if (conflictsOnly && entry.conflictCount === 0) return false;
    if (!terms.length) return true;
    const haystack = normalize(
      [
        entry.category,
        entry.item.description,
        entry.item.description_thai,
        entry.item.note,
        entry.displayKeys,
        entry.comboKey,
      ]
        .filter(Boolean)
        .join(" ")
    );
    return terms.every((term) => haystack.includes(term));
  });
}

export function pickRandomEntry(decorated = [], excludeId = null, random = Math.random) {
  const pool = decorated.filter(
    (e) => e.id !== excludeId && e.comboKey && !/→|\s\/\s/.test(e.displayKeys)
  );
  const source = pool.length ? pool : decorated;
  if (!source.length) return null;
  return source[Math.min(source.length - 1, Math.floor(random() * source.length))];
}

export function formatRecordedEvent(event) {
  if (!event) return null;
  const rawKey = String(event.key || "");
  const code = String(event.code || "");
  const modOnly = ["Control", "Shift", "Alt", "Meta", "OS"];
  if (modOnly.includes(rawKey)) return null;

  const parts = [];
  if (event.ctrlKey) parts.push("Ctrl");
  if (event.altKey) parts.push("Alt");
  if (event.shiftKey) parts.push("Shift");
  if (event.metaKey) parts.push("Meta");

  let keyLabel = rawKey;
  if (code.startsWith("Numpad")) {
    keyLabel = code;
  } else if (rawKey === " ") {
    keyLabel = "Space";
  } else if (rawKey.length === 1) {
    keyLabel = rawKey.toUpperCase();
  } else if (rawKey === "Escape") {
    keyLabel = "Esc";
  } else if (rawKey.startsWith("Arrow")) {
    keyLabel = rawKey.replace("Arrow", "") + " Arrow";
  }
  parts.push(keyLabel);
  return parts;
}

export function hexToRgb(hex = "#ea7600") {
  const clean = String(hex || "").replace("#", "").trim();
  const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean;
  if (!/^[0-9a-fA-F]{6}$/.test(full)) return "234, 118, 0";
  const num = parseInt(full, 16);
  return `${(num >> 16) & 255}, ${(num >> 8) & 255}, ${num & 255}`;
}

export function createCustomAppId(name = "app") {
  const slug = normalize(name).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 24) || "custom";
  return `custom-${slug}-${Date.now().toString(36)}`;
}

export function buildCustomExportPayload(customApps = [], customDatasets = {}) {
  return {
    format: "keyhub-lab-custom-apps-v1",
    exportedAt: new Date().toISOString(),
    apps: customApps,
    datasets: customDatasets,
  };
}

export function validateCustomImportPayload(payload) {
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return { ok: false, error: "ไฟล์ JSON ไม่ถูกต้อง (ต้องเป็น object)" };
  }
  if (payload.format && payload.format !== "keyhub-lab-custom-apps-v1") {
    return { ok: false, error: `รูปแบบไฟล์ไม่รองรับ: ${payload.format}` };
  }
  if (!Array.isArray(payload.apps) || !payload.datasets || typeof payload.datasets !== "object") {
    return { ok: false, error: "ไม่พบข้อมูล apps หรือ datasets ในไฟล์" };
  }
  const apps = [];
  const datasets = {};
  for (const app of payload.apps) {
    if (!app || typeof app.id !== "string" || typeof app.name !== "string" || !app.name.trim()) continue;
    apps.push({
      id: app.id,
      name: app.name.trim(),
      label: String(app.label || "CUSTOM SHORTCUTS").trim(),
      color: /^#[0-9a-fA-F]{3,6}$/.test(app.color || "") ? app.color : "#31a8ff",
      surface: /^#[0-9a-fA-F]{3,6}$/.test(app.surface || "") ? app.surface : "#0f1924",
      image: typeof app.image === "string" ? app.image : "",
      isCustom: true,
    });
    const ds = payload.datasets[app.id];
    datasets[app.id] = ds && typeof ds === "object" && !Array.isArray(ds) ? ds : {};
  }
  if (!apps.length) {
    return { ok: false, error: "ไม่มีโปรแกรมที่ใช้ได้ในไฟล์นี้" };
  }
  return { ok: true, apps, datasets, count: apps.length };
}

async function readJson(url) {
  if (url.protocol === "file:") {
    const { readFile } = await import("node:fs/promises");
    return JSON.parse(await readFile(url, "utf8"));
  }
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Unable to load ${url.pathname}`);
  return response.json();
}

export async function loadLibrary() {
  const registry = await readJson(new URL("../assets/json/apps.json", import.meta.url));
  const apps = (registry.apps || []).map((app) => ({ ...app, isCustom: false }));
  const pairs = await Promise.all(
    apps.map(async (app) => [
      app.id,
      await readJson(new URL("../" + app.dataset, import.meta.url)),
    ])
  );
  return { apps, datasets: Object.fromEntries(pairs) };
}
