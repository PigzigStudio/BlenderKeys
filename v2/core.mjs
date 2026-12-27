export function shortcutText(item = {}) {
  return (item.shortcut || []).map((part) => String(part.key || "")
    .replace(/<img\b[^>]*\balt=["']([^"']*)["'][^>]*>/gi, "$1")
    .replace(/<[^>]*>/g, "").trim()).filter(Boolean).join(" ")
    .replace(/\s*\+\s*/g, " + ").replace(/\s*→\s*/g, " → ")
    .replace(/\s*\/\s*/g, " / ").trim();
}

export function normalizeQuery(value = "") {
  return String(value).normalize("NFKC").toLocaleLowerCase()
    .replace(/[＋]/g, "+").replace(/\s+/g, " ").trim();
}

export function countShortcuts(items = []) {
  return items.filter((item) => item && !item.header && item.description).length;
}

export function getAppStats(apps = [], datasets = {}) {
  return apps.map((app) => {
    const data = datasets[app.id] || {};
    const categories = Object.keys(data);
    return {
      ...app,
      id: app.id,
      categories: categories.length,
      shortcuts: categories.reduce((sum, category) => sum + countShortcuts(data[category]), 0)
    };
  });
}
export function searchShortcuts(apps = [], datasets = {}, query = "", appId = "") {
  const terms = normalizeQuery(query).split(" ").filter(Boolean);
  if (!terms.length) return [];
  const results = [];
  for (const app of apps) {
    if (appId && app.id !== appId) continue;
    const data = datasets[app.id] || {};
    for (const [category, items] of Object.entries(data)) {
      for (const item of items || []) {
        if (!item || item.header || !item.description) continue;
        const keys = (item.shortcut || []).map((part) => part.key || "").join(" ");
        const haystack = normalizeQuery([
          app.name, category, item.description, item.description_thai, item.note, keys
        ].filter(Boolean).join(" "));
        if (terms.every((term) => haystack.includes(term))) {
          results.push({ app, category, item });
        }
      }
    }
  }
  return results;
}
