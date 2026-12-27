const CATEGORY_THAI = { "Popular Shortcuts":"คีย์ลัดยอดนิยม", "Mesh Modeling":"การสร้างและแก้ไขเมช", Selection:"การเลือก", Transform:"การแปลงวัตถุ", Modeling:"การสร้างและแก้ไขโมเดล", Cutting:"การตัดโมเดล", Navigation:"การนำทางในมุมมอง", General:"คำสั่งทั่วไป", Relations:"ความสัมพันธ์ของวัตถุ", Camera:"กล้อง", Rendering:"การเรนเดอร์", UI:"ส่วนติดต่อผู้ใช้", "Bool-Tool":"เครื่องมือ Boolean", Nodes:"ระบบโหนด", "Node Wrangler":"เครื่องมือ Node Wrangler", Compositing:"การประกอบภาพ", "UV Editor":"ตัวแก้ไข UV", "Animation General":"แอนิเมชันทั่วไป", "Animation Timeline":"ไทม์ไลน์แอนิเมชัน", "Graph Editor":"ตัวแก้ไขกราฟ", Drivers:"ไดรเวอร์", Nonlinear:"แอนิเมชันแบบ Nonlinear", Properties:"แผงคุณสมบัติ", "Text Editing":"การแก้ไขข้อความ", "Python Scripting":"การเขียนสคริปต์ Python", Sculpt:"การปั้นโมเดล", "Image Editor":"ตัวแก้ไขภาพ", "Video Sequencer":"ตัดต่อวิดีโอ", Modifiers:"ตัวปรับแต่งโมเดล", Curves:"เส้นโค้ง", "Grease Pencil":"วาดภาพและเส้นด้วย Grease Pencil", "Weight Paint":"ระบายค่าน้ำหนัก", "Armature & Pose":"กระดูกและท่าทาง", Outliner:"จัดการรายการวัตถุ", "Texture Paint":"ระบายพื้นผิว", "Vertex Paint":"ระบายสีจุดยอด", "File Browser":"จัดการไฟล์และโฟลเดอร์", "Shader Editor":"แก้ไขวัสดุและ Shader Nodes", "Geometry Nodes":"สร้างและปรับแต่งเรขาคณิตด้วยโหนด", "Spreadsheet":"ตรวจสอบข้อมูลเรขาคณิต", "Asset Browser":"จัดการและเรียกใช้ Asset" };

const CATEGORY_ICONS = { "Popular Shortcuts":"settings", "Mesh Modeling":"box",
  Selection: "pointer", Transform: "move", Modeling: "box", Cutting: "scissors", Navigation: "compass",
  General: "settings", Relations: "link", Camera: "camera", Rendering: "image", UI: "layout",
  "Bool-Tool": "combine", Nodes: "nodes", "Node Wrangler": "workflow", Compositing: "layers",
  "UV Editor": "scan", "Animation General": "play", "Animation Timeline": "timeline",
  "Modifiers": "sliders", "Curves": "chart", "Grease Pencil": "film", "Weight Paint": "pointer", "Armature & Pose": "workflow",
  "Outliner": "layout", "Texture Paint": "image", "Vertex Paint": "pointer",
  "File Browser": "layout", "Shader Editor": "nodes", "Geometry Nodes": "workflow", "Spreadsheet": "timeline", "Asset Browser": "box",
  "Graph Editor": "chart", Drivers: "sliders", Nonlinear: "film",
  Properties: "sliders", "Text Editing": "layout", "Python Scripting": "nodes",
  Sculpt: "pointer", "Image Editor": "image", "Video Sequencer": "film"
};

const ICON_PATHS = {
  pointer: '<path d="m5 3 14 10-6 1.5L10 21 5 3Z"/>',
  move: '<path d="M12 2v20M2 12h20M12 2l-3 3m3-3 3 3m-3 17-3-3m3 3 3-3M2 12l3-3m-3 3 3 3m17-3-3-3m3 3-3 3"/>',
  box: '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 8 9 5 9-5M3 8v9l9 5 9-5V8M12 13v9"/>',
  scissors: '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="m8.2 8.2 12 12M14 10l6-6M8.2 15.8 12 12"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z"/>',
  settings: '<path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z"/><path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.6a8 8 0 0 1-1.7 1l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.7-1l-1.7.6-1.4-2.4 1.4-1.1a8 8 0 0 1 0-2l-1.4-1.1 1.4-2.4 1.7.6a8 8 0 0 1 1.7-1l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.7 1l1.7-.6 1.4 2.4-1.4 1.1a8 8 0 0 1 0 2Z"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.1 0l3-3A5 5 0 0 0 13 2.9l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.1 0l-3 3a5 5 0 0 0 7.1 7.1l1.7-1.7"/>',
  camera: '<path d="M4 7h3l2-3h6l2 3h3a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Z"/><circle cx="12" cy="13" r="4"/>',
  image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>',
  layout: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18M9 9h12"/>',
  combine: '<circle cx="9" cy="12" r="6"/><circle cx="15" cy="12" r="6"/>',
  nodes: '<circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="19" r="2.5"/><circle cx="19" cy="19" r="2.5"/><path d="m11 7-5 10m7-10 5 10M7.5 19h9"/>',
  workflow: '<rect x="3" y="3" width="7" height="6" rx="1"/><rect x="14" y="15" width="7" height="6" rx="1"/><path d="M10 6h3a2 2 0 0 1 2 2v7M14 18h-3a2 2 0 0 1-2-2v-3"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/>',
  scan: '<path d="M4 8V4h4m8 0h4v4m0 8v4h-4m-8 0H4v-4"/><path d="M7 12h10M12 7v10"/>',
  play: '<path d="m8 5 12 7-12 7V5Z"/>',
  timeline: '<path d="M3 6h18M3 12h18M3 18h18"/><path d="M7 3v6m5 0v6m5-6v6m-8 0v6"/>',
  chart: '<path d="M3 3v18h18"/><path d="m7 14 4-4 4 3 6-7"/>',
  sliders: '<path d="M4 21v-7m0-4V3m8 18v-9m0-4V3m8 18v-5m0-4V3"/><path d="M2 14h4m4-6h4m4 6h4"/>',
  film: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 3v18m10-18v18M3 8h4m-4 8h4m10-8h4m-4 8h4"/>'
};


const CORELDRAW_THAI = {
  "Popular Shortcuts": "คีย์ลัดยอดนิยม",
  "File & Document": "จัดการไฟล์และเอกสาร",
  "Edit": "แก้ไขและจัดการคำสั่ง",
  "Object & Arrange": "จัดเรียงและจัดการวัตถุ",
  "Drawing Tools": "เครื่องมือวาดและแก้ไข",
  "View & Zoom": "มุมมองและการซูม", "Effects & Adjustments": "เอฟเฟกต์และการปรับภาพ",
  "Text & Typography": "ข้อความและตัวอักษร", "Tools & Workspace": "เครื่องมือและพื้นที่ทำงาน",
  "Object Alignment": "การจัดแนววัตถุ", "Nudge & Navigation": "การขยับวัตถุและเลื่อนมุมมอง",
  "Fill & Outline": "สีพื้นและเส้นขอบ", "Object Manager & Selection": "จัดการและเลือกวัตถุ", "Pages & Navigation": "หน้ากระดาษและการนำทาง"
};
const CORELDRAW_ICONS = {
  "Popular Shortcuts": "settings",
  "File & Document": "layout", "Edit": "settings", "Object & Arrange": "layers", "Drawing Tools": "pointer",
  "View & Zoom": "compass", "Effects & Adjustments": "image", "Text & Typography": "layout", "Tools & Workspace": "settings",
  "Object Alignment": "move", "Nudge & Navigation": "move", "Fill & Outline": "image", "Object Manager & Selection": "layers", "Pages & Navigation": "layout"
};
const ILLUSTRATOR_THAI = {
  "Popular Shortcuts": "คีย์ลัดที่ใช้บ่อย", "File & Document": "จัดการไฟล์และเอกสาร",
  "Tools — Selection & Artboard": "เครื่องมือเลือกและ Artboard", "Tools — Drawing & Paths": "เครื่องมือวาดและเส้น Path",
  "Tools — Transform & Effects": "เครื่องมือแปลงรูปทรงและเอฟเฟกต์", "View & Zoom": "มุมมองและการซูม",
  "Selection & Object Management": "การเลือกและจัดการวัตถุ", "Drawing & Shape Construction": "การวาดและสร้างรูปทรง",
  "Path & Anchor Editing": "แก้ไข Path และ Anchor", "Transform & Arrange": "แปลงรูปทรงและจัดเรียง",
  "Fill, Stroke & Color": "สีพื้น เส้นขอบ และสี", "Typography & Text": "ตัวอักษรและข้อความ",
  "Live Paint & Width Profiles": "Live Paint และความหนาเส้น",
  "Function Keys & Panels": "ปุ่มฟังก์ชันและแผงควบคุม"
};
const ILLUSTRATOR_ICONS = {
  "Popular Shortcuts": "settings", "File & Document": "layout", "Tools — Selection & Artboard": "pointer",
  "Tools — Drawing & Paths": "pen-tool", "Tools — Transform & Effects": "move", "View & Zoom": "compass",
  "Selection & Object Management": "layers", "Drawing & Shape Construction": "box", "Path & Anchor Editing": "workflow",
  "Transform & Arrange": "move", "Fill, Stroke & Color": "image", "Typography & Text": "layout",
  "Live Paint & Width Profiles": "sliders", "Function Keys & Panels": "settings"
};

function iconMarkup(name) {
  return '<svg class="category-svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
    (ICON_PATHS[name] || ICON_PATHS.box) + '</svg>';
}

let shortcutData = {};
let categoryList = [];
let totalShortcutCount = 0;
let appRegistry = [];
let activeApp = null;

const byId = (id) => document.getElementById(id);
const slugify = (value) => value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const normalize = (value) => String(value || "").toLocaleLowerCase().normalize("NFKC").replace(/\s+/g, " ").trim();

function countShortcuts(items) {
  return items.filter((item) => !item.header).length;
}

const APP_ART = {
  blender: "assets/images/hero-abstract-orange.jpg",
  coreldraw: "assets/images/coreldraw-hero.jpg",
  illustrator: "assets/images/illustrator-hero.png"
};

function setAppNavActive(appId) {
  document.querySelectorAll("[data-app-target]").forEach((button) => {
    const active = button.dataset.appTarget === (appId || "");
    button.classList.toggle("active", active);
    if (active) button.setAttribute("aria-current", "page");
    else button.removeAttribute("aria-current");
  });
}

function showHub() {
  document.body.dataset.view = "hub";
  setAppNavActive("");
  document.body.removeAttribute("data-app");
  byId("appSelector").value = "";
  byId("breadcrumbCurrent").textContent = "HUB";
  byId("versionTag").href = "#hub";
  byId("versionTag").textContent = "EXPLORE LIBRARIES";
  byId("hubHomeLink").hidden = true;
  document.title = "KeyHub — Shortcut Library";
  byId("hub").hidden = false;
}

async function renderHub() {
  const grid = byId("appLibraryGrid");
  try {
    if (!appRegistry.length) {
      const response = await fetch("assets/json/apps.json");
      if (!response.ok) throw new Error("Could not load app registry");
      appRegistry = (await response.json()).apps || [];
    }
    let grandTotal = 0;
    const summaries = await Promise.all(appRegistry.map(async (app) => {
      const response = await fetch(app.dataset);
      if (!response.ok) throw new Error("Could not load " + app.dataset);
      const data = await response.json();
      const categories = Object.keys(data);
      const shortcuts = categories.reduce((sum, category) => sum + countShortcuts(data[category]), 0);
      grandTotal += shortcuts;
      return { app, categories: categories.length, shortcuts };
    }));
    grid.replaceChildren();
    summaries.forEach(({ app, categories, shortcuts }, index) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "app-library-card app-" + app.id;
      card.style.setProperty("--card-order", String(index));
      const art = document.createElement("span");
      art.className = "app-card-art";
      const image = document.createElement("img");
      image.src = APP_ART[app.id] || "";
      image.alt = "";
      image.loading = "lazy";
      art.appendChild(image);
      const body = document.createElement("span");
      body.className = "app-card-body";
      const eyebrow = document.createElement("small");
      eyebrow.className = "app-card-eyebrow";
      eyebrow.textContent = app.cardLabel || app.name.toUpperCase();
      const title = document.createElement("strong");
      title.textContent = app.name;
      const description = document.createElement("span");
      description.className = "app-card-description";
      description.textContent = app.id === "blender" ? "3D · Modeling · Animation" : app.id === "coreldraw" ? "Vector · Layout · Illustration" : "Vector · Drawing · Typography";
      const stats = document.createElement("span");
      stats.className = "app-card-stats";
      stats.textContent = categories + " หมวดหมู่  ·  " + shortcuts + " คีย์ลัด";
      const action = document.createElement("span");
      action.className = "app-card-action";
      action.innerHTML = 'OPEN LIBRARY <b aria-hidden="true">↗</b>';
      body.append(eyebrow, title, description, stats, action);
      card.append(art, body);
      card.addEventListener("click", () => loadShortcuts(app.id));
      grid.appendChild(card);
    });
    byId("hubShortcutTotal").textContent = grandTotal.toLocaleString("en-US");
  } catch (error) {
    console.error("Error preparing KeyHub:", error);
    grid.innerHTML = '<div class="loading-state">ไม่สามารถโหลดคลังได้ กรุณาตรวจสอบไฟล์ข้อมูล</div>';
  }
}

async function loadShortcuts(appId) {
  document.body.dataset.view = "library";
  byId("hubHomeLink").hidden = false;
  byId("hub").hidden = true;
  const grid = byId("shortcutGrid");
  try {
    if (!appRegistry.length) {
      const registryResponse = await fetch("assets/json/apps.json");
      if (!registryResponse.ok) throw new Error("Could not load apps.json");
      const registry = await registryResponse.json();
      appRegistry = registry.apps || [];
    }
    activeApp = appRegistry.find((app) => app.id === appId) || appRegistry[0];
    setAppNavActive(activeApp.id);
    document.body.dataset.app = activeApp.id;
    byId("breadcrumbCurrent").textContent = activeApp.name.toUpperCase();
    const heroImage = document.querySelector(".hero-photo img");
    if (heroImage) heroImage.src = activeApp.id === "coreldraw" ? "assets/images/coreldraw-hero.jpg" : activeApp.id === "illustrator" ? "assets/images/illustrator-hero.png" : "assets/images/hero-abstract-orange.jpg";
    const heroNote = document.querySelector(".hero-art-note");
    if (heroNote) heroNote.textContent = activeApp.id === "coreldraw" ? "VECTOR ARTWORK · COREL DRAW" : activeApp.id === "illustrator" ? "VECTOR DESIGN · ADOBE ILLUSTRATOR" : "3D CREATION · MADE SIMPLE";
    if (!activeApp) throw new Error("No applications are configured");
    const response = await fetch(activeApp.dataset);
    if (!response.ok) throw new Error("Could not load " + activeApp.dataset);
    shortcutData = await response.json();
    categoryList = Object.keys(shortcutData);
    totalShortcutCount = categoryList.reduce((sum, name) => sum + countShortcuts(shortcutData[name]), 0);
    const selector = byId("appSelector");
    if (selector) selector.value = activeApp.id;
    const versionTag = byId("versionTag");
    versionTag.href = activeApp.docs;
    versionTag.textContent = activeApp.label + " \u2197";
    versionTag.title = "Open " + activeApp.name + " shortcut reference";
    document.title = "KeyHub — " + activeApp.name + " Shortcuts";
    byId("heroCategoryCount").textContent = String(categoryList.length);
    byId("heroShortcutCount").textContent = String(totalShortcutCount);
    byId("mouseLegend").hidden = activeApp.id !== "blender";
    const heroCredit = byId("heroCredit");
    if (heroCredit && heroCredit.parentElement) heroCredit.parentElement.hidden = activeApp.id !== "blender";
    byId("heroEyebrow").textContent = activeApp.id === "blender" ? "YOUR BLENDER WORKFLOW COMPANION" : activeApp.id === "coreldraw" ? "YOUR CORELDRAW WORKFLOW COMPANION" : "YOUR ADOBE ILLUSTRATOR WORKFLOW COMPANION";
    byId("heroTitle").innerHTML = activeApp.id === "blender" ? "Blender<br><em>Shortcut Atlas</em>" : activeApp.id === "coreldraw" ? "CorelDRAW<br><em>Shortcut Atlas</em>" : "Adobe Illustrator<br><em>Shortcut Atlas</em>";
    byId("heroDescription").textContent = activeApp.id === "blender"
      ? "Search Blender shortcuts with clear Thai explanations and visual key guides."
      : activeApp.id === "coreldraw"
        ? "Browse CorelDRAW 2020 shortcuts with Thai explanations, organized by command category."
        : "รวมคีย์ลัด Adobe Illustrator สำหรับ Windows พร้อมคำอธิบายภาษาไทย แยกหมวดเครื่องมือ วาดเวกเตอร์ จัดการวัตถุ และตัวอักษร";
    byId("heroKeyG").innerHTML = activeApp.id === "blender" ? "G <small>MOVE</small>" : activeApp.id === "coreldraw" ? "F10 <small>SHAPE</small>" : "P <small>PEN</small>";
    byId("heroKeyR").innerHTML = activeApp.id === "blender" ? "R <small>ROTATE</small>" : activeApp.id === "coreldraw" ? "F8 <small>TEXT</small>" : "V <small>SELECT</small>";
    byId("heroKeyS").innerHTML = activeApp.id === "blender" ? "S <small>SCALE</small>" : activeApp.id === "coreldraw" ? "Ctrl <small>SHORTCUT</small>" : "G <small>GRADIENT</small>";
    renderNavigation();
    grid.replaceChildren();
    categoryList.forEach((category) => grid.appendChild(createCategoryCard(category, shortcutData[category])));
    byId("categoryCount").textContent = String(categoryList.length).padStart(2, "0");
    byId("searchInput").placeholder = activeApp.id === "blender"
      ? "Search Blender commands, descriptions, or key combinations..."
      : activeApp.id === "coreldraw"
        ? "Search CorelDRAW commands, descriptions, or key combinations..."
        : "ค้นหาคำสั่ง Illustrator, คำอธิบาย หรือคีย์ลัด...";
    byId("searchInput").value = "";
    searchTable();
  } catch (error) {
    console.error("Error loading shortcuts:", error);
    grid.innerHTML = '<div class="loading-state">Unable to load this shortcut library. Check the JSON file and reload.</div>';
    byId("resultCount").textContent = "Library unavailable";
  }
}
function renderNavigation() {
  const nav = byId("categoryNav");
  nav.replaceChildren();
  categoryList.forEach((category, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "nav-item" + (index === 0 ? " active" : "");
    button.dataset.target = "category-" + slugify(category);
    button.innerHTML = '<span class="nav-icon"></span><span class="nav-name"></span><span class="nav-count"></span>';
    button.querySelector(".nav-icon").innerHTML = iconMarkup((activeApp && activeApp.id === "coreldraw" ? CORELDRAW_ICONS : activeApp && activeApp.id === "illustrator" ? ILLUSTRATOR_ICONS : CATEGORY_ICONS)[category]);
    button.querySelector(".nav-name").textContent = category;
    button.querySelector(".nav-count").textContent = countShortcuts(shortcutData[category]);
    button.addEventListener("click", () => {
      let target = byId(button.dataset.target);
      if (target && target.hidden) {
        byId("searchInput").value = "";
        searchTable();
        target = byId(button.dataset.target);
      }
      if (target) target.scrollIntoView({ behavior: "instant", block: "start" });
      nav.querySelectorAll(".nav-item").forEach((item) => item.classList.toggle("active", item === button));
    });
    nav.appendChild(button);
  });
}

function createCategoryCard(category, items) {
  const card = document.createElement("article");
  const id = "category-" + slugify(category);
  const listId = "list-" + slugify(category);
  card.className = "shortcut-card";
  card.id = id;
  card.dataset.category = category;
  card.innerHTML = '<header class="card-head"><span class="card-icon"></span><div class="card-title"><h3></h3><small></small></div><span class="card-count"></span><button class="card-toggle" type="button" aria-label="Collapse category" aria-expanded="true">−</button></header><div class="shortcut-list"></div>';
  card.querySelector(".card-icon").innerHTML = iconMarkup((activeApp && activeApp.id === "coreldraw" ? CORELDRAW_ICONS : activeApp && activeApp.id === "illustrator" ? ILLUSTRATOR_ICONS : CATEGORY_ICONS)[category]);
  card.querySelector(".card-title h3").textContent = category;
  card.querySelector(".card-title small").textContent = (activeApp && activeApp.id === "coreldraw" ? CORELDRAW_THAI : activeApp && activeApp.id === "illustrator" ? ILLUSTRATOR_THAI : CATEGORY_THAI)[category] || "Category";
  card.querySelector(".card-count").textContent = String(countShortcuts(items)).padStart(2, "0");
  const list = card.querySelector(".shortcut-list");
  list.id = listId;
  fillTable(items, list, category);
  card.querySelector(".card-toggle").addEventListener("click", () => toggleTable(listId));
  return card;
}

function fillTable(data, tableBody, category) {
  data.forEach((item) => {
    if (item.header) {
      const heading = document.createElement("div");
      heading.className = "section-row " + (item.header_class || "");
      heading.textContent = item.header;
      tableBody.appendChild(heading);
      return;
    }
    const row = document.createElement("div");
    row.className = "shortcut-row";
    const description = document.createElement("div");
    description.className = "shortcut-description";
    const title = document.createElement("strong");
    title.textContent = item.description || "-";
    description.appendChild(title);
    if (item.description_thai) {
      const thai = document.createElement("small");
      thai.textContent = item.description_thai;
      description.appendChild(thai);
    }
    if (item.note) {
      const note = document.createElement("small");
      note.className = "shortcut-note";
      note.textContent = "หมายเหตุ: " + item.note;
      description.appendChild(note);
    }
    const keys = document.createElement("div");
    keys.className = "key-group";
    const shortcut = Array.isArray(item.shortcut) ? item.shortcut : [];
    shortcut.forEach((entry) => {
      const key = String(entry.key || "");
      const imageMatch = key.match(/<img\s+src=['"]([^'"]+\.svg)['"][^>]*alt=['"]([^'"]*)['"][^>]*>/i);
      if (imageMatch && imageMatch[1].startsWith("assets/icon/")) {
        const image = document.createElement("img");
        image.src = imageMatch[1];
        image.alt = imageMatch[2] || "Mouse action";
        image.className = "mouse-icon";
        image.loading = "lazy";
        image.draggable = false;
        image.style.pointerEvents = "auto";
        keys.appendChild(image);
      } else {
        const cap = document.createElement("span");
        cap.className = "keycap" + (entry.class ? " " + entry.class : "");
        cap.textContent = key.replace(/<[^>]*>/g, "");
        if (cap.textContent.trim() === "+") {
          cap.className = "key-combine";
          cap.textContent = "+";
          cap.setAttribute("aria-label", "กดปุ่มพร้อมกัน");
          cap.title = "กดปุ่มพร้อมกัน";
        } else if (cap.textContent.trim() === "→") {
          cap.className = "key-sequence";
          cap.textContent = "→";
          cap.setAttribute("aria-label", "กดปุ่มถัดไปตามลำดับ");
          cap.title = "กดปุ่มถัดไปตามลำดับ";
        } else if (cap.textContent.trim() === "/") {
          cap.className = "key-alternative";
          cap.textContent = "/";
          cap.setAttribute("aria-label", "เลือกกดปุ่มใดปุ่มหนึ่ง");
          cap.title = "เลือกกดปุ่มใดปุ่มหนึ่ง";
        }
        keys.appendChild(cap);
      }
    });
    row.append(description, keys);
    const searchText = [item.description, item.description_thai, ...shortcut.map((entry) => entry.key)].join(" ");
    row.dataset.search = normalize(searchText);
    tableBody.appendChild(row);
  });
}

function searchTable() {
  const query = normalize(byId("searchInput").value);
  const terms = query ? query.split(" ") : [];
  let visibleCategories = 0;
  let visibleShortcuts = 0;

  document.querySelectorAll(".shortcut-card").forEach((card) => {
    const categoryText = normalize(card.dataset.category);
    let categoryMatches = terms.length > 0 && terms.every((term) => categoryText.includes(term));
    let cardMatches = false;
    card.querySelectorAll(".shortcut-row").forEach((row) => {
      const matches = !terms.length || categoryMatches || terms.every((term) => row.dataset.search.includes(term));
      row.hidden = !matches;
      if (matches) { visibleShortcuts += 1; cardMatches = true; }
    });
    card.querySelectorAll(".section-row").forEach((heading) => {
      heading.hidden = Boolean(terms.length) && !cardMatches;
    });
    card.hidden = !cardMatches;
    if (cardMatches) visibleCategories += 1;
    if (terms.length && cardMatches) {
      const list = card.querySelector(".shortcut-list");
      const toggle = card.querySelector(".card-toggle");
      list.classList.remove("is-collapsed");
      toggle.textContent = "−";
      toggle.setAttribute("aria-expanded", "true");
    }
  });

  byId("resultCount").textContent = query
    ? visibleShortcuts + " MATCHES IN " + visibleCategories + " CATEGORIES"
    : totalShortcutCount + " SHORTCUTS · " + categoryList.length + " CATEGORIES";
  byId("clearSearch").hidden = !query;
  byId("emptyState").hidden = visibleCategories !== 0;
  byId("shortcutGrid").hidden = visibleCategories === 0;
  byId("toggleAll").innerHTML = allListsCollapsed() ? 'EXPAND ALL <span>+</span>' : 'COLLAPSE ALL <span>−</span>';
}

function toggleTable(tableId) {
  const legacyCategory = String(tableId).replace(/-body$/, "");
  const list = byId(tableId) || byId("list-" + slugify(legacyCategory));
  if (!list) return;
  const collapsed = list.classList.toggle("is-collapsed");
  const button = list.closest(".shortcut-card").querySelector(".card-toggle");
  button.textContent = collapsed ? "+" : "−";
  button.setAttribute("aria-expanded", String(!collapsed));
  byId("toggleAll").innerHTML = allListsCollapsed() ? 'EXPAND ALL <span>+</span>' : 'COLLAPSE ALL <span>−</span>';
}

function allListsCollapsed() {
  const lists = [...document.querySelectorAll(".shortcut-list")];
  return lists.length > 0 && lists.every((list) => list.classList.contains("is-collapsed"));
}

function toggleAllTables() {
  const lists = [...document.querySelectorAll(".shortcut-list")];
  const shouldCollapse = lists.some((list) => !list.classList.contains("is-collapsed"));
  lists.forEach((list) => {
    list.classList.toggle("is-collapsed", shouldCollapse);
    const button = list.closest(".shortcut-card").querySelector(".card-toggle");
    button.textContent = shouldCollapse ? "+" : "−";
    button.setAttribute("aria-expanded", String(!shouldCollapse));
  });
  byId("toggleAll").innerHTML = shouldCollapse ? 'EXPAND ALL <span>+</span>' : 'COLLAPSE ALL <span>−</span>';
}

function clearSearch() {
  byId("searchInput").value = "";
  searchTable();
  byId("searchInput").focus();
}

document.addEventListener("DOMContentLoaded", () => {
  renderHub();
  showHub();
  document.querySelector(".brand").addEventListener("click", (event) => { event.preventDefault(); showHub(); window.scrollTo({ top: 0, behavior: "instant" }); });
  byId("hubHomeLink").addEventListener("click", (event) => {
    event.preventDefault();
    showHub();
    window.scrollTo({ top: 0, behavior: "instant" });
  });
  byId("appSelector").addEventListener("change", (event) => event.target.value ? loadShortcuts(event.target.value) : showHub());
  byId("appNav").addEventListener("click", (event) => {
    const button = event.target.closest("[data-app-target]");
    if (!button) return;
    button.dataset.appTarget ? loadShortcuts(button.dataset.appTarget) : showHub();
  });
  byId("searchInput").addEventListener("input", searchTable);
  byId("clearSearch").addEventListener("click", clearSearch);
  byId("resetSearch").addEventListener("click", clearSearch);
  byId("toggleAll").addEventListener("click", toggleAllTables);
  const backToTop = byId("backToTop");
  backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "instant" }));
  const updateBackToTop = () => backToTop.classList.toggle("is-visible", window.scrollY > 420);
  window.addEventListener("scroll", updateBackToTop, { passive: true });
  updateBackToTop();
  document.addEventListener("keydown", (event) => {
    const target = event.target;
    const tag = target && target.tagName;
    const isEditable = target && (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(tag));
    if (event.key === "/" && !event.ctrlKey && !event.metaKey && !event.altKey &&
        document.body.dataset.view === "library" && !isEditable) {
      event.preventDefault();
      byId("searchInput").focus();
    }
    if (event.key === "Escape" && document.activeElement === byId("searchInput")) clearSearch();
  });
});
