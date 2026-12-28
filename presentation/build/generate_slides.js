const path = require("path");
const PptxGenJS = require("pptxgenjs");

const pptx = new PptxGenJS();
pptx.layout = "LAYOUT_WIDE"; // 13.333 x 7.5 in
pptx.author = "Vishal, Trishank, Shiva Manikanta";
pptx.company = "Aurora Higher Education and Research Academy";
pptx.title = "Smart Emergency Rescue and Disaster Response Management System";
pptx.subject = "CS207 and Advanced Data Structures - 20 Module C++ Project";

// Theme Palette — Dark Tactical Emergency Command Center
const C = {
  bg:      "070B14",
  bgSoft:  "0C1322",
  card:    "0F172A",
  cardAlt: "131F37",
  border:  "1E293B",
  cyan:    "00E5FF",
  crimson: "FF3B5C",
  amber:   "FFB020",
  emerald: "10B981",
  violet:  "A78BFA",
  blue:    "38BDF8",
  white:   "F8FAFC",
  light:   "CBD5E1",
  muted:   "94A3B8",
  dim:     "64748B",
};

const ASSETS = "C:\\Users\\Shiva Manikanta\\.gemini\\antigravity\\brain\\b5d7c324-e8c2-42c3-ac54-858b215c5065";
const BG_HERO = path.join(ASSETS, "smart_city_command_bg_1798461980828.jpg");
const BG_ARCH = path.join(ASSETS, "architecture_slide_bg_1798461978391.jpg");
const BG_END  = path.join(ASSETS, "closing_slide_radar_horizon_1798462062550.jpg");
const OUT_PPTX = path.resolve(__dirname, "..", "Smart_Emergency_Rescue_12_Slides.pptx");

const FONT = "Segoe UI";
const MONO = "Consolas";

// Helper builders
function baseSlide(bgPath = null, overlayAlpha = 72) {
  const s = pptx.addSlide();
  s.background = { color: C.bg };
  if (bgPath) {
    s.addImage({ path: bgPath, x: 0, y: 0, w: 13.333, h: 7.5 });
    s.addShape(pptx.ShapeType.rect, {
      x: 0, y: 0, w: 13.333, h: 7.5,
      fill: { color: C.bg, transparency: 100 - overlayAlpha },
      line: { type: "none" },
    });
  }
  return s;
}

function addTopChrome(s, slideNum, eyebrow, title, accent = C.cyan) {
  // Subtle top accent hairline
  s.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 13.333, h: 0.055, fill: { color: accent }, line: { type: "none" } });
  // Eyebrow pill
  s.addShape(pptx.ShapeType.roundRect, {
    x: 0.65, y: 0.34, w: Math.max(1.85, eyebrow.length * 0.115 + 0.45), h: 0.3,
    rectRadius: 0.15, fill: { color: accent, transparency: 85 }, line: { color: accent, pt: 0.9 },
  });
  s.addText(eyebrow.toUpperCase(), {
    x: 0.72, y: 0.34, w: Math.max(1.75, eyebrow.length * 0.115 + 0.32), h: 0.3,
    fontFace: FONT, fontSize: 9, bold: true, color: accent, valign: "middle", align: "center",
  });
  // Slide Title
  s.addText(title, {
    x: 0.65, y: 0.7, w: 11.4, h: 0.62,
    fontFace: FONT, fontSize: 28, bold: true, color: C.white, valign: "middle",
  });
  // Subtle divider
  s.addShape(pptx.ShapeType.rect, { x: 0.65, y: 1.38, w: 12.03, h: 0.015, fill: { color: C.border }, line: { type: "none" } });
  // Footer
  s.addShape(pptx.ShapeType.rect, { x: 0.65, y: 7.02, w: 12.03, h: 0.012, fill: { color: C.border }, line: { type: "none" } });
  s.addText("SMART EMERGENCY RESCUE & DISASTER RESPONSE SYSTEM   |   AURORA HIGHER EDUCATION & RESEARCH ACADEMY", {
    x: 0.65, y: 7.06, w: 9.8, h: 0.3, fontFace: FONT, fontSize: 8.5, color: C.dim, valign: "middle",
  });
  s.addText(`${String(slideNum).padStart(2, "0")} / 12`, {
    x: 11.4, y: 7.06, w: 1.28, h: 0.3, fontFace: MONO, fontSize: 9.5, bold: true, color: accent, align: "right", valign: "middle",
  });
}

function addCard(s, x, y, w, h, opts = {}) {
  const { fill = C.card, border = C.border, topAccent = null, radius = 0.08, fillTrans = 0 } = opts;
  s.addShape(pptx.ShapeType.roundRect, {
    x, y, w, h, rectRadius: radius,
    fill: { color: fill, transparency: fillTrans },
    line: { color: border, pt: 1 },
  });
  if (topAccent) {
    s.addShape(pptx.ShapeType.rect, {
      x: x + 0.06, y: y, w: w - 0.12, h: 0.055,
      fill: { color: topAccent }, line: { type: "none" },
    });
  }
}

function addBadge(s, x, y, w, h, text, color) {
  s.addShape(pptx.ShapeType.roundRect, {
    x, y, w, h, rectRadius: 0.12,
    fill: { color, transparency: 82 }, line: { color, pt: 0.9 },
  });
  s.addText(text, {
    x, y, w, h, fontFace: MONO, fontSize: 9, bold: true, color, align: "center", valign: "middle",
  });
}

function addNodeCircle(s, x, y, d, label, fill, borderColor = C.white, fontSize = 10.5) {
  s.addShape(pptx.ShapeType.ellipse, {
    x, y, w: d, h: d, fill: { color: fill }, line: { color: borderColor, pt: 1.5 },
  });
  s.addText(label, {
    x, y, w: d, h: d, fontFace: FONT, fontSize, bold: true, color: C.white, align: "center", valign: "middle",
  });
}

// =========================================================================
// SLIDE 1 — WELCOME & PROJECT TITLE + TEAM NAMES
// =========================================================================
{
  const s = baseSlide(BG_HERO, 58);
  // Left dark gradient scrim for ultra-crisp legibility
  s.addShape(pptx.ShapeType.rect, {
    x: 0, y: 0, w: 8.6, h: 7.5, fill: { color: C.bg, transparency: 24 }, line: { type: "none" },
  });
  // Left vertical glowing accent bar
  s.addShape(pptx.ShapeType.rect, { x: 0.0, y: 0, w: 0.12, h: 7.5, fill: { color: C.cyan }, line: { type: "none" } });
  s.addShape(pptx.ShapeType.rect, { x: 0.12, y: 0, w: 0.04, h: 7.5, fill: { color: C.crimson }, line: { type: "none" } });

  // WELCOME pill
  s.addShape(pptx.ShapeType.roundRect, {
    x: 0.85, y: 0.85, w: 3.3, h: 0.44, rectRadius: 0.22,
    fill: { color: C.crimson, transparency: 78 }, line: { color: C.crimson, pt: 1.3 },
  });
  s.addText("●  WELCOME  |  LIVE PROJECT DEMO", {
    x: 0.9, y: 0.85, w: 3.2, h: 0.44, fontFace: FONT, fontSize: 10.5, bold: true, color: C.white, align: "center", valign: "middle",
  });

  // Main Title
  s.addText("Smart Emergency Rescue\n& Disaster Response\nManagement System", {
    x: 0.85, y: 1.55, w: 8.6, h: 2.55,
    fontFace: FONT, fontSize: 42, bold: true, color: C.white, lineSpacingMultiple: 1.08,
  });

  // Glowing cyan underline
  s.addShape(pptx.ShapeType.rect, { x: 0.85, y: 4.22, w: 3.2, h: 0.075, fill: { color: C.cyan }, line: { type: "none" } });
  s.addShape(pptx.ShapeType.rect, { x: 4.12, y: 4.22, w: 0.75, h: 0.075, fill: { color: C.amber }, line: { type: "none" } });

  // Subtitle
  s.addText("A Unified C++17 Command Center Covering All 20 Syllabus Modules\nCS207: Data Structures Using C++  •  Advanced Data Structures", {
    x: 0.85, y: 4.46, w: 8.2, h: 0.72,
    fontFace: FONT, fontSize: 14, color: C.light, lineSpacingMultiple: 1.25,
  });

  // Team Section Label
  s.addText("PRESENTED BY  —  PROJECT TEAM", {
    x: 0.85, y: 5.42, w: 6.0, h: 0.3, fontFace: MONO, fontSize: 10.5, bold: true, color: C.cyan,
  });

  const team = [
    { num: "01", name: "Vishal",           role: "Systems & Core DS",        col: C.cyan },
    { num: "02", name: "Trishank",         role: "Algorithms & Lists",       col: C.amber },
    { num: "03", name: "Shiva Manikanta",  role: "Trees, Heaps & Analytics", col: C.crimson },
  ];
  team.forEach((m, i) => {
    const tx = 0.85 + i * 2.95;
    addCard(s, tx, 5.78, 2.75, 1.05, { fill: C.card, fillTrans: 12, border: m.col, topAccent: m.col });
    s.addText(m.num, { x: tx + 0.16, y: 5.93, w: 0.65, h: 0.7, fontFace: MONO, fontSize: 22, bold: true, color: m.col, valign: "middle" });
    s.addText(m.name, { x: tx + 0.76, y: 5.95, w: 1.88, h: 0.36, fontFace: FONT, fontSize: 15, bold: true, color: C.white, valign: "middle" });
    s.addText(m.role, { x: tx + 0.76, y: 6.32, w: 1.88, h: 0.3, fontFace: FONT, fontSize: 10, color: C.muted, valign: "middle" });
  });

  // Institution & Tech Tag (bottom right)
  addCard(s, 9.85, 5.78, 2.85, 1.05, { fill: C.card, fillTrans: 18, border: C.border });
  s.addText("AURORA UNIVERSITY", { x: 10.0, y: 5.95, w: 2.55, h: 0.3, fontFace: FONT, fontSize: 11, bold: true, color: C.white, align: "center" });
  s.addText("Hyderabad • Bhongir\nB.Tech CSE  |  C++17  |  20 Modules", {
    x: 10.0, y: 6.26, w: 2.55, h: 0.48, fontFace: FONT, fontSize: 9.5, color: C.muted, align: "center", lineSpacingMultiple: 1.2,
  });

  // Right floating status card
  addCard(s, 9.85, 0.85, 2.85, 1.55, { fill: C.card, fillTrans: 18, border: C.cyan, topAccent: C.cyan });
  s.addText("COMMAND STATUS", { x: 10.05, y: 1.05, w: 2.45, h: 0.28, fontFace: MONO, fontSize: 9.5, bold: true, color: C.cyan });
  s.addText("●  SYSTEM ONLINE\n●  20 / 20 MODULES\n●  ZERO WARNINGS\n●  GCC C++17 STATIC", {
    x: 10.05, y: 1.38, w: 2.45, h: 0.9, fontFace: MONO, fontSize: 10, color: C.emerald, lineSpacingMultiple: 1.28,
  });

  s.addNotes("Welcome everyone! Today Vishal, Trishank, and Shiva Manikanta present the Smart Emergency Rescue & Disaster Response Management System built in C++17, integrating all 20 syllabus modules from CS207 and Advanced Data Structures at Aurora Higher Education & Research Academy.");
}

// =========================================================================
// SLIDE 2 — CRISIS & PROBLEM STATEMENT
// =========================================================================
{
  const s = baseSlide();
  addTopChrome(s, 2, "01 • Problem & Vision", "Why Disasters Demand Algorithmic Speed", C.crimson);

  // Left: Challenges
  addCard(s, 0.65, 1.68, 5.75, 3.72, { topAccent: C.crimson, border: C.border });
  s.addText("CONVENTIONAL RESPONSE CHALLENGES", { x: 0.95, y: 1.9, w: 5.1, h: 0.34, fontFace: MONO, fontSize: 11, bold: true, color: C.crimson });
  const probs = [
    ["Delayed Triage", "Manual spreadsheets fail to rank high-severity emergencies in real time."],
    ["Slow Incident Lookup", "Linear scanning across thousands of SOS logs wastes critical golden-hour minutes."],
    ["Unstructured Distress Text", "Keywords like FLOOD, FIRE, TRAPPED get buried inside raw radio transcripts."],
    ["Unbalanced Routing Trees", "Skewed zone registries degrade search performance from O(log n) to O(n)."],
  ];
  probs.forEach(([h, b], i) => {
    const py = 2.4 + i * 0.72;
    s.addShape(pptx.ShapeType.ellipse, { x: 0.95, y: py + 0.08, w: 0.24, h: 0.24, fill: { color: C.crimson }, line: { type: "none" } });
    s.addText("!", { x: 0.95, y: py + 0.08, w: 0.24, h: 0.24, fontFace: FONT, fontSize: 10, bold: true, color: C.white, align: "center", valign: "middle" });
    s.addText(h, { x: 1.32, y: py, w: 4.8, h: 0.26, fontFace: FONT, fontSize: 13, bold: true, color: C.white });
    s.addText(b, { x: 1.32, y: py + 0.26, w: 4.8, h: 0.36, fontFace: FONT, fontSize: 10.5, color: C.muted });
  });

  // Center VS arrow
  s.addShape(pptx.ShapeType.ellipse, { x: 6.42, y: 3.2, w: 0.5, h: 0.5, fill: { color: C.bg }, line: { color: C.cyan, pt: 1.8 } });
  s.addText("→", { x: 6.42, y: 3.18, w: 0.5, h: 0.5, fontFace: FONT, fontSize: 18, bold: true, color: C.cyan, align: "center", valign: "middle" });

  // Right: Smart Solution
  addCard(s, 6.95, 1.68, 5.73, 3.72, { topAccent: C.cyan, border: C.border });
  s.addText("OUR SMART ALGORITHMIC COMMAND ENGINE", { x: 7.25, y: 1.9, w: 5.1, h: 0.34, fontFace: MONO, fontSize: 11, bold: true, color: C.cyan });
  const sols = [
    ["Priority Heap Dispatch", "Max-priority queue ranks incidents by severity × affected count in O(log n)."],
    ["O(1) Hash Incident Index", "Separate chaining & linear probing retrieve any emergency ID instantaneously."],
    ["Live SOS Pattern Engine", "Tokenization, char frequency & pattern matching auto-flag threat levels."],
    ["Self-Balancing Shelters", "AVL & Red-Black Trees guarantee strict O(log n) worst-case shelter lookup."],
  ];
  sols.forEach(([h, b], i) => {
    const py = 2.4 + i * 0.72;
    s.addShape(pptx.ShapeType.ellipse, { x: 7.25, y: py + 0.08, w: 0.24, h: 0.24, fill: { color: C.emerald }, line: { type: "none" } });
    s.addText("✓", { x: 7.25, y: py + 0.08, w: 0.24, h: 0.24, fontFace: FONT, fontSize: 10, bold: true, color: C.white, align: "center", valign: "middle" });
    s.addText(h, { x: 7.62, y: py, w: 4.8, h: 0.26, fontFace: FONT, fontSize: 13, bold: true, color: C.white });
    s.addText(b, { x: 7.62, y: py + 0.26, w: 4.8, h: 0.36, fontFace: FONT, fontSize: 10.5, color: C.muted });
  });

  // Bottom KPI Strip
  const kpis = [
    ["20 / 20", "SYLLABUS MODULES", "CS207 + ADS Complete", C.cyan],
    ["O(1)", "INCIDENT LOOKUP", "Hash Table Chaining", C.emerald],
    ["O(log n)", "GUARANTEED TREE OPS", "AVL & Red-Black Balanced", C.amber],
    ["1,402", "CLEAN C++17 LINES", "Single-File, 0 Warnings", C.crimson],
  ];
  kpis.forEach(([big, lbl, sub, col], i) => {
    const kx = 0.65 + i * 3.07;
    addCard(s, kx, 5.65, 2.82, 1.15, { fill: C.cardAlt, border: col, topAccent: col });
    s.addText(big, { x: kx + 0.12, y: 5.8, w: 2.58, h: 0.45, fontFace: MONO, fontSize: 25, bold: true, color: col, align: "center" });
    s.addText(lbl, { x: kx + 0.12, y: 6.26, w: 2.58, h: 0.22, fontFace: FONT, fontSize: 9, bold: true, color: C.white, align: "center" });
    s.addText(sub, { x: kx + 0.12, y: 6.48, w: 2.58, h: 0.22, fontFace: FONT, fontSize: 9.5, color: C.muted, align: "center" });
  });

  s.addNotes("In real disasters like floods and fires around Hyderabad and Bhongir, every second counts. This slide contrasts manual bottlenecks against our data-structure-driven command center delivering O(1) lookup, O(log n) dispatch, and complete 20-module coverage.");
}

// =========================================================================
// SLIDE 3 — SYSTEM ARCHITECTURE
// =========================================================================
{
  const s = baseSlide(BG_ARCH, 66);
  addTopChrome(s, 3, "02 • Architecture", "5-Layer Tactical Data Flow Architecture", C.cyan);

  const layers = [
    ["L5  COMMAND CLI", "Interactive 15-Module Dashboard  •  Live Metrics Header  •  Validated Input Streams", C.cyan, "I/O Layer"],
    ["L4  TREES & HEAPS", "Binary Hierarchy  •  BST (Views & Validation)  •  AVL & RB Trees  •  Min/Max Heaps & PQ", C.violet, "O(log n)"],
    ["L3  ANALYTICS & HASH", "Hash Table (Chain + Linear Probe)  •  Sliding Windows  •  Two-Pointer  •  Kadane's Surge", C.amber, "O(1) / O(n)"],
    ["L2  LINEAR & ADAPTERS", "SLL / DLL / CLL  •  Floyd Cycle & Merge  •  Array/Linked Stacks  •  Circular & Monotonic Q", C.crimson, "O(n)"],
    ["L1  DATA & CORE ENGINE", "1D Severity Arrays  •  2D Flood/Fire Risk Matrix  •  SOS Strings  •  Nested Incident Structs", C.emerald, "CS207 Base"],
  ];

  layers.forEach(([tag, desc, col, badge], i) => {
    const ly = 1.68 + i * 1.03;
    addCard(s, 0.65, ly, 9.6, 0.82, { fill: C.card, fillTrans: 12, border: col });
    s.addShape(pptx.ShapeType.rect, { x: 0.65, y: ly, w: 0.14, h: 0.82, fill: { color: col }, line: { type: "none" } });
    s.addText(tag, { x: 0.95, y: ly + 0.12, w: 3.1, h: 0.28, fontFace: MONO, fontSize: 11.5, bold: true, color: col });
    s.addText(desc, { x: 0.95, y: ly + 0.42, w: 7.4, h: 0.28, fontFace: FONT, fontSize: 11, color: C.light });
    addBadge(s, 8.75, ly + 0.23, 1.25, 0.34, badge, col);
    if (i < layers.length - 1) {
      s.addText("▼", { x: 5.2, y: ly + 0.79, w: 0.4, h: 0.26, fontFace: FONT, fontSize: 11, color: C.muted, align: "center", valign: "middle" });
    }
  });

  // Right rail: Preloaded Regional Scenario + Build Specs
  addCard(s, 10.55, 1.68, 2.13, 2.6, { fill: C.card, fillTrans: 12, border: C.cyan, topAccent: C.cyan });
  s.addText("PRELOADED ZONES", { x: 10.7, y: 1.85, w: 1.85, h: 0.28, fontFace: MONO, fontSize: 9.5, bold: true, color: C.cyan });
  s.addText("#101 Uppal Flood\n#102 Bhongir Fire\n#103 Ghatkesar Slide\n#104 LB Nagar Med\n#105 Secbad Power\n#106 Medchal Flood", {
    x: 10.7, y: 2.2, w: 1.85, h: 1.9, fontFace: MONO, fontSize: 9.2, color: C.light, lineSpacingMultiple: 1.48,
  });

  addCard(s, 10.55, 4.48, 2.13, 2.15, { fill: C.card, fillTrans: 12, border: C.amber, topAccent: C.amber });
  s.addText("BUILD SPEC", { x: 10.7, y: 4.65, w: 1.85, h: 0.28, fontFace: MONO, fontSize: 9.5, bold: true, color: C.amber });
  s.addText("Std  : C++17\nComp : MinGW GCC\nHdr  : bits/stdc++.h\nMode : Static Binary\nIDE  : VS Code Tasks\nWarn : 0 Errors/Warn", {
    x: 10.7, y: 4.98, w: 1.85, h: 1.48, fontFace: MONO, fontSize: 9.2, color: C.light, lineSpacingMultiple: 1.38,
  });

  s.addNotes("The architecture cleanly separates five tactical layers—from foundational CS207 structs and matrices up to self-balancing trees, priority queues, hash analytics, and the unified CLI command center.");
}

// =========================================================================
// SLIDE 4 — COMPLETE 20-MODULE SYLLABUS MATRIX
// =========================================================================
{
  const s = baseSlide();
  addTopChrome(s, 4, "03 • Full Coverage", "All 20 Syllabus Modules Mapped to Live Code", C.amber);

  const cs207 = [
    ["M1", "Intro to C++", "Constants, types, I/O, static_cast avg"],
    ["M2", "Control Statements", "Menu switch, validation loops, helpers"],
    ["M3", "Arrays – 1D", "Severity search, sort, insert, delete, stats"],
    ["M4", "Arrays – 2D", "Flood/Fire add, sub, multiply, transpose"],
    ["M5", "String Arrays", "SOS reverse, char freq, tokens, pattern"],
    ["M6", "Structures", "Nested GeoLocation in Incident registry"],
    ["M7", "Perf. Analysis", "O / Ω / Θ table + live chrono benchmark"],
    ["M8", "Stacks (Array)", "ArrayStack dispatch undo history"],
    ["M9", "Queues (Array)", "CircularQueue ambulance bay rotation"],
    ["M10", "STL Containers", "vector, pair, deque, set, map, stack, queue"],
  ];

  const ads = [
    ["A1", "Hash & Windows", "Chaining, open addr, sliding, 2-ptr, Kadane"],
    ["A2", "Linked List Basics", "Singly, Doubly & Circular linked lists"],
    ["A3", "LL Algorithms", "Reverse, Floyd cycle, merge, add, flatten"],
    ["A4", "Linked Stacks", "Infix→Postfix/Prefix, eval, MinStack"],
    ["A5", "Monotonic & Q", "NGE/NSE, LinkedQ, Q-via-2S, S-via-Q"],
    ["A6", "Binary Trees", "In/Pre/Post/Level traversals, height, leaves"],
    ["A7", "Binary Search Tree", "Insert, search, delete, Top/Right, validate"],
    ["A8", "AVL & Red-Black", "LL/RR/LR/RL, RB fixup & comparison"],
    ["A9", "Heaps", "Min-Heap, Max-Heap, Min→Max convert"],
    ["A10", "Priority Queues", "Multi-factor dispatch PQ + Heap Sort"],
  ];

  const renderPanel = (x, title, items, col) => {
    addCard(s, x, 1.62, 5.88, 5.15, { topAccent: col });
    s.addText(title, { x: x + 0.25, y: 1.77, w: 5.3, h: 0.32, fontFace: MONO, fontSize: 11, bold: true, color: col });
    items.forEach(([id, mod, feat], i) => {
      const ry = 2.18 + i * 0.445;
      if (i % 2 === 0) {
        s.addShape(pptx.ShapeType.roundRect, { x: x + 0.2, y: ry - 0.03, w: 5.48, h: 0.39, rectRadius: 0.06, fill: { color: C.cardAlt }, line: { type: "none" } });
      }
      addBadge(s, x + 0.28, ry + 0.03, 0.52, 0.27, id, col);
      s.addText(mod, { x: x + 0.92, y: ry, w: 1.75, h: 0.33, fontFace: FONT, fontSize: 10.5, bold: true, color: C.white, valign: "middle" });
      s.addText(feat, { x: x + 2.66, y: ry, w: 3.0, h: 0.33, fontFace: FONT, fontSize: 9.8, color: C.muted, valign: "middle" });
    });
  };

  renderPanel(0.65, "CS207  •  DATA STRUCTURES USING C++ (10 MODULES)", cs207, C.cyan);
  renderPanel(6.8,  "ADS    •  ADVANCED DATA STRUCTURES (10 MODULES)",     ads,   C.amber);

  s.addNotes("Every single topic listed across both PDF syllabi—10 modules in CS207 and 10 modules in Advanced Data Structures—is genuinely implemented as an interactive command inside main.cpp with zero dummy placeholders.");
}

// =========================================================================
// SLIDE 5 — FOUNDATION ENGINE (CS207 I–VI)
// =========================================================================
{
  const s = baseSlide();
  addTopChrome(s, 5, "04 • CS207 Modules I–VI", "Foundation Engine: Matrices, SOS Text & Structs", C.emerald);

  // Left: 2D Combined Risk Heatmap (Flood + Fire)
  addCard(s, 0.65, 1.65, 5.75, 4.15, { topAccent: C.cyan });
  s.addText("2D COMBINED RISK MATRIX  (FLOOD + FIRE)", { x: 0.9, y: 1.85, w: 5.2, h: 0.3, fontFace: MONO, fontSize: 10.5, bold: true, color: C.cyan });
  const combined = [
    [3, 5, 4, 2],
    [6, 9, 7, 2],
    [1, 9, 9, 8],
    [3, 3, 4, 3],
  ];
  combined.forEach((row, r) => {
    row.forEach((val, c) => {
      const cx = 1.05 + c * 1.24, cy = 2.3 + r * 0.72;
      const fill = val >= 8 ? C.crimson : val >= 5 ? C.amber : val >= 3 ? "0E7490" : C.emerald;
      s.addShape(pptx.ShapeType.roundRect, { x: cx, y: cy, w: 1.12, h: 0.62, rectRadius: 0.08, fill: { color: fill, transparency: 15 }, line: { color: C.bg, pt: 1.5 } });
      s.addText(String(val), { x: cx, y: cy + 0.05, w: 1.12, h: 0.36, fontFace: MONO, fontSize: 18, bold: true, color: C.white, align: "center", valign: "middle" });
      s.addText(`(${r},${c})`, { x: cx, y: cy + 0.39, w: 1.12, h: 0.18, fontFace: MONO, fontSize: 7.5, color: C.white, align: "center" });
    });
  });
  // Legend
  const leg = [["Low (≤2)", C.emerald], ["Mod (3–4)", "0E7490"], ["High (5–7)", C.amber], ["Critical (8+)", C.crimson]];
  leg.forEach(([txt, col], i) => {
    const lx = 0.98 + i * 1.3;
    s.addShape(pptx.ShapeType.rect, { x: lx, y: 5.34, w: 0.18, h: 0.18, fill: { color: col }, line: { type: "none" } });
    s.addText(txt, { x: lx + 0.23, y: 5.31, w: 1.02, h: 0.24, fontFace: FONT, fontSize: 9, color: C.light, valign: "middle" });
  });

  // Right Top: SOS String Analyzer Pipeline
  addCard(s, 6.68, 1.65, 6.0, 2.38, { topAccent: C.crimson });
  s.addText("SOS STRING PATTERN ANALYZER  (MOD V)", { x: 6.95, y: 1.84, w: 5.4, h: 0.28, fontFace: MONO, fontSize: 10.5, bold: true, color: C.crimson });
  s.addShape(pptx.ShapeType.roundRect, { x: 6.95, y: 2.22, w: 5.45, h: 0.42, rectRadius: 0.06, fill: { color: C.bg }, line: { color: C.border, pt: 1 } });
  s.addText("\"SOS URGENT FLOOD TRAPPED NEAR UPPAL BRIDGE NEED MEDICAL\"", { x: 7.05, y: 2.22, w: 5.25, h: 0.42, fontFace: MONO, fontSize: 8.8, color: C.amber, valign: "middle", align: "center" });
  const sosTags = ["SOS", "URGENT", "FLOOD", "TRAPPED", "MEDICAL"];
  sosTags.forEach((t, i) => addBadge(s, 6.95 + i * 1.1, 2.8, 1.0, 0.3, t, C.crimson));
  s.addText("✓  Reversal   •   Char Frequency Map   •   Tokenization   •   Naive Pattern Match\n⚠  Threat Auto-Classification:   5 Keywords Matched  →  CRITICAL", {
    x: 6.95, y: 3.24, w: 5.45, h: 0.62, fontFace: FONT, fontSize: 10.2, color: C.light, lineSpacingMultiple: 1.38,
  });

  // Right Bottom: Nested Struct Diagram
  addCard(s, 6.68, 4.2, 6.0, 2.55, { topAccent: C.emerald });
  s.addText("NESTED STRUCTURES  (MOD VI)  &  1D ARRAYS  (MOD III)", { x: 6.95, y: 4.38, w: 5.45, h: 0.28, fontFace: MONO, fontSize: 10.2, bold: true, color: C.emerald });
  addCard(s, 6.95, 4.78, 2.6, 1.75, { fill: C.bg, border: C.emerald });
  s.addText("struct Incident {\n  int id, severity;\n  int affected;\n  string type, status;\n  GeoLocation loc; // nested\n};", {
    x: 7.08, y: 4.86, w: 2.38, h: 1.55, fontFace: MONO, fontSize: 8.9, color: C.light, lineSpacingMultiple: 1.28, valign: "middle",
  });
  s.addText("→", { x: 9.57, y: 5.45, w: 0.3, h: 0.35, fontFace: FONT, fontSize: 16, bold: true, color: C.emerald, align: "center" });
  addCard(s, 9.9, 4.78, 2.5, 1.15, { fill: C.bg, border: C.cyan });
  s.addText("struct GeoLocation {\n  int x, y;\n  string sector;\n};", {
    x: 10.03, y: 4.86, w: 2.25, h: 0.98, fontFace: MONO, fontSize: 8.9, color: C.cyan, lineSpacingMultiple: 1.28, valign: "middle",
  });
  s.addText("1D Ops: Search • Sort • Insert • Delete • Stats", { x: 9.8, y: 6.07, w: 2.68, h: 0.38, fontFace: FONT, fontSize: 8.1, color: C.muted, align: "center" });

  // Bottom Left strip
  addCard(s, 0.65, 5.95, 5.75, 0.8, { fill: C.cardAlt, border: C.border });
  s.addText("Row 2 identified as Highest-Risk Corridor (Score 27)  •  Matrix Multiply, Subtract & Transpose included for multi-layer disaster forecasting.", {
    x: 0.9, y: 6.05, w: 5.25, h: 0.6, fontFace: FONT, fontSize: 10.2, color: C.light, valign: "middle",
  });

  s.addNotes("CS207 Modules I to VI power the data foundation: 1D severity arrays with type-cast averages, 2D risk matrix algebra highlighting Row 2 as the hottest corridor, SOS keyword detection, and nested GeoLocation inside Incident structs.");
}

// =========================================================================
// SLIDE 6 — HASHING, SLIDING WINDOW, TWO-POINTER & KADANE
// =========================================================================
{
  const s = baseSlide();
  addTopChrome(s, 6, "05 • ADS Mod 1 & CS207 Mod X", "O(1) Hashing & Real-Time Surge Analytics", C.amber);

  // Left: Separate Chaining Hash Table Visual
  addCard(s, 0.65, 1.65, 5.95, 3.25, { topAccent: C.cyan });
  s.addText("SEPARATE CHAINING HASH TABLE   h(id) = id % 11", { x: 0.92, y: 1.84, w: 5.4, h: 0.28, fontFace: MONO, fontSize: 10.5, bold: true, color: C.cyan });
  const buckets = [
    ["[2]", "#101 Uppal  →  NULL", C.cyan],
    ["[3]", "#102 Bhongir  →  NULL", C.crimson],
    ["[4]", "#103 Ghatkesar  →  NULL", C.amber],
    ["[5]", "#104 LB_Nagar  →  NULL", C.emerald],
    ["[6]", "#105 Secbad  →  NULL", C.violet],
    ["[7]", "#106 Medchal  →  NULL", C.blue],
  ];
  buckets.forEach(([b, chain, col], i) => {
    const by = 2.26 + i * 0.41;
    s.addShape(pptx.ShapeType.roundRect, { x: 0.92, y: by, w: 0.62, h: 0.31, rectRadius: 0.05, fill: { color: col, transparency: 78 }, line: { color: col, pt: 1 } });
    s.addText(b, { x: 0.92, y: by, w: 0.62, h: 0.31, fontFace: MONO, fontSize: 9.5, bold: true, color: col, align: "center", valign: "middle" });
    s.addText("──►", { x: 1.56, y: by, w: 0.48, h: 0.31, fontFace: MONO, fontSize: 9, color: C.dim, align: "center", valign: "middle" });
    s.addShape(pptx.ShapeType.roundRect, { x: 2.06, y: by, w: 4.25, h: 0.31, rectRadius: 0.05, fill: { color: C.bg }, line: { color: C.border, pt: 0.8 } });
    s.addText(chain, { x: 2.2, y: by, w: 4.0, h: 0.31, fontFace: MONO, fontSize: 9.5, color: C.white, valign: "middle" });
  });

  // Left Bottom: Sliding Window + Two-Pointer + STL badges
  addCard(s, 0.65, 5.08, 5.95, 1.7, { topAccent: C.amber });
  s.addText("O(n) ALGORITHMIC ANALYTICS + STL CONTAINERS", { x: 0.92, y: 5.26, w: 5.4, h: 0.26, fontFace: MONO, fontSize: 10, bold: true, color: C.amber });
  const cards = [
    ["Fixed Window", "Peak 3-hr casualties\nin O(n) single pass", C.cyan],
    ["Variable Window", "Shortest span reaching\ntarget threshold", C.emerald],
    ["Two-Pointer", "Exact truck capacity\npair match (sorted)", C.crimson],
  ];
  cards.forEach(([t, d, col], i) => {
    const cx = 0.92 + i * 1.84;
    addCard(s, cx, 5.6, 1.72, 1.0, { fill: C.bg, border: col });
    s.addText(t, { x: cx + 0.08, y: 5.68, w: 1.56, h: 0.26, fontFace: FONT, fontSize: 10.2, bold: true, color: col, align: "center" });
    s.addText(d, { x: cx + 0.08, y: 5.95, w: 1.56, h: 0.56, fontFace: FONT, fontSize: 8.8, color: C.light, align: "center", lineSpacingMultiple: 1.2 });
  });

  // Right: Native Chart — Kadane's Hourly Distress Surge Delta
  addCard(s, 6.85, 1.65, 5.83, 5.13, { topAccent: C.crimson });
  s.addText("KADANE'S ALGORITHM: HOURLY DISTRESS SURGE", { x: 7.12, y: 1.84, w: 5.3, h: 0.28, fontFace: MONO, fontSize: 10.5, bold: true, color: C.crimson });
  s.addChart(pptx.ChartType.bar, [
    { name: "Net Surge Delta", labels: ["H0","H1","H2","H3","H4","H5","H6","H7","H8","H9"], values: [4, -2, 7, 15, -6, 10, 12, -3, 8, -5] },
  ], {
    x: 7.05, y: 2.22, w: 5.42, h: 3.45,
    chartColors: [C.cyan],
    showLegend: false,
    showTitle: false,
    catAxisLabelColor: C.muted, catAxisLabelFontSize: 9.5,
    valAxisLabelColor: C.muted, valAxisLabelFontSize: 9,
    valGridLine: { color: C.border, pt: 0.6 },
    plotArea: { fill: { color: C.card } },
    chartArea: { fill: { color: C.card } },
    showValue: true, dataLabelColor: C.white, dataLabelFontSize: 8.5,
  });
  addCard(s, 7.12, 5.82, 5.28, 0.78, { fill: C.bg, border: C.emerald });
  s.addText("MAX CONTIGUOUS SURGE  =  +45  (Hours H0 → H8)\nOpen Addressing (Linear Probing)  •  STL Map / Set / Deque Ticker", {
    x: 7.25, y: 5.9, w: 5.02, h: 0.62, fontFace: MONO, fontSize: 9.5, color: C.emerald, align: "center", valign: "middle", lineSpacingMultiple: 1.35,
  });

  s.addNotes("Notice how Hashing cuts lookup time from O(n) to O(1) average. On the right, Kadane's Algorithm instantly identifies Hours 0 through 8 as the peak contiguous distress surge (+45) so HQ can surge reserve teams proactively.");
}

// =========================================================================
// SLIDE 7 — LINKED LISTS & POINTER ALGORITHMS (ADS MOD 2–3)
// =========================================================================
{
  const s = baseSlide();
  addTopChrome(s, 7, "06 • ADS Modules 2 & 3", "Linked Lists & Advanced Pointer Algorithms", C.cyan);

  // Top Visual Node Chains Card
  addCard(s, 0.65, 1.65, 12.03, 2.75, { topAccent: C.cyan });
  s.addText("THREE LINKED LIST ARCHITECTURES IN ACTION", { x: 0.92, y: 1.82, w: 8.0, h: 0.28, fontFace: MONO, fontSize: 10.5, bold: true, color: C.cyan });

  const drawChain = (y, label, nodes, arrow, tail, col) => {
    s.addText(label, { x: 0.92, y, w: 2.35, h: 0.48, fontFace: FONT, fontSize: 11, bold: true, color: col, valign: "middle" });
    nodes.forEach((n, i) => {
      const nx = 3.35 + i * 1.95;
      s.addShape(pptx.ShapeType.roundRect, { x: nx, y: y + 0.04, w: 1.4, h: 0.42, rectRadius: 0.07, fill: { color: C.bg }, line: { color: col, pt: 1.3 } });
      s.addText(n, { x: nx, y: y + 0.04, w: 1.4, h: 0.42, fontFace: MONO, fontSize: 10, bold: true, color: C.white, align: "center", valign: "middle" });
      if (i < nodes.length - 1) {
        s.addText(arrow, { x: nx + 1.42, y: y + 0.04, w: 0.51, h: 0.42, fontFace: FONT, fontSize: 12, bold: true, color: col, align: "center", valign: "middle" });
      }
    });
    s.addText(tail, { x: 11.12, y: y + 0.04, w: 1.3, h: 0.42, fontFace: MONO, fontSize: 9.5, color: C.muted, valign: "middle" });
  };

  drawChain(2.22, "Singly Linked (Log)",   ["#101", "#102", "#103", "#104"], "→", "→ NULL", C.cyan);
  drawChain(2.92, "Doubly Linked (Route)", ["HQ", "Bridge", "Camp", "Med"], "⇄", "⇄ NULL", C.emerald);
  drawChain(3.62, "Circular (Patrol)",     ["Alpha", "Bravo", "Charlie", "Delta"], "→", "↺ Alpha", C.amber);

  // Bottom 2x3 Grid of Algorithms (ADS Mod 3)
  const algos = [
    ["1. Iterative Reversal",     "3-pointer in-place reversal of active incident dispatch logs.", "O(n) | O(1)", C.cyan],
    ["2. Floyd's Cycle Finder",   "Slow & fast pointers detect loops & compute exact cycle length.", "O(n) | O(1)", C.crimson],
    ["3. Merge Sorted Lists",     "Combines North & South sector severity lists seamlessly.", "O(n+m) | O(1)", C.emerald],
    ["4. Add Two Numbers",        "Sums reverse-digit casualty counts with carry propagation.", "O(max(n,m))", C.amber],
    ["5. Intersection Junction",  "Two-pointer reset finds shared checkpoint across two routes.", "O(n+m) | O(1)", C.violet],
    ["6. Flatten Alert Tree",     "Unrolls multi-level child distress alerts into one timeline.", "O(n) | O(d)", C.blue],
  ];
  algos.forEach(([title, desc, cpx, col], i) => {
    const colIdx = i % 3, rowIdx = Math.floor(i / 3);
    const ax = 0.65 + colIdx * 4.1, ay = 4.64 + rowIdx * 1.12;
    addCard(s, ax, ay, 3.83, 0.96, { border: C.border, topAccent: col });
    s.addText(title, { x: ax + 0.18, y: ay + 0.12, w: 2.35, h: 0.28, fontFace: FONT, fontSize: 11.5, bold: true, color: C.white });
    addBadge(s, ax + 2.52, ay + 0.13, 1.16, 0.24, cpx, col);
    s.addText(desc, { x: ax + 0.18, y: ay + 0.44, w: 3.48, h: 0.44, fontFace: FONT, fontSize: 9.6, color: C.muted, lineSpacingMultiple: 1.18 });
  });

  s.addNotes("All three linked list structures—Singly, Doubly, and Circular—model real operations: incident chains, two-way evacuation routes, and round-robin patrol cycles. Below are all six ADS Module 3 pointer algorithms.");
}

// =========================================================================
// SLIDE 8 — STACKS, QUEUES & MONOTONIC ENGINE
// =========================================================================
{
  const s = baseSlide();
  addTopChrome(s, 8, "07 • CS207 VIII–IX & ADS 4–5", "Stacks, Queues & Monotonic Spike Detection", C.crimson);

  // Left Top: Infix -> Postfix -> Eval Pipeline
  addCard(s, 0.65, 1.65, 6.0, 2.32, { topAccent: C.cyan });
  s.addText("EXPRESSION CONVERTER & MIN STACK  (ADS MOD 4)", { x: 0.9, y: 1.82, w: 5.5, h: 0.28, fontFace: MONO, fontSize: 10.2, bold: true, color: C.cyan });
  const steps = [["INFIX", "(5+3)*2", C.cyan], ["POSTFIX", "53+2*", C.amber], ["PREFIX", "*+532", C.violet], ["RESULT", "16", C.emerald]];
  steps.forEach(([lbl, val, col], i) => {
    const sx = 0.9 + i * 1.42;
    addCard(s, sx, 2.24, 1.24, 0.85, { fill: C.bg, border: col });
    s.addText(lbl, { x: sx, y: 2.33, w: 1.24, h: 0.22, fontFace: MONO, fontSize: 8.5, color: col, align: "center" });
    s.addText(val, { x: sx, y: 2.57, w: 1.24, h: 0.4, fontFace: MONO, fontSize: 15, bold: true, color: C.white, align: "center", valign: "middle" });
    if (i < 3) s.addText("→", { x: sx + 1.24, y: 2.52, w: 0.18, h: 0.3, fontFace: FONT, fontSize: 12, bold: true, color: C.muted, align: "center" });
  });
  s.addText("✓  Balanced Parentheses Checker   •   O(1) MinStack Fastest ETA Tracker ([14,9,22,6,11] → 6 mins)", {
    x: 0.9, y: 3.28, w: 5.5, h: 0.5, fontFace: FONT, fontSize: 9.8, color: C.light, valign: "middle",
  });

  // Left Bottom: Stack / Circular Queue / Adapters
  addCard(s, 0.65, 4.18, 6.0, 2.6, { topAccent: C.amber });
  s.addText("LINEAR STRUCTURES & ADAPTERS", { x: 0.9, y: 4.35, w: 5.5, h: 0.28, fontFace: MONO, fontSize: 10.2, bold: true, color: C.amber });
  const adp = [
    ["ArrayStack (LIFO)", "Dispatch Undo Log\nPush / Pop / Peek O(1)", C.cyan],
    ["CircularQueue (FIFO)", "Ambulance Bay Wrap\n(rear+1) % Q_CAP", C.emerald],
    ["Queue via 2 Stacks", "Amortized O(1) FIFO\nwith Linked Adapters", C.crimson],
    ["Stack via Queue", "Single-queue rotation\nLIFO simulation", C.violet],
  ];
  adp.forEach(([t, d, col], i) => {
    const ax = 0.9 + (i % 2) * 2.8, ay = 4.78 + Math.floor(i / 2) * 0.96;
    addCard(s, ax, ay, 2.62, 0.82, { fill: C.bg, border: col });
    s.addText(t, { x: ax + 0.14, y: ay + 0.08, w: 2.34, h: 0.26, fontFace: FONT, fontSize: 10.8, bold: true, color: col });
    s.addText(d, { x: ax + 0.14, y: ay + 0.34, w: 2.34, h: 0.42, fontFace: FONT, fontSize: 9, color: C.light, lineSpacingMultiple: 1.15 });
  });

  // Right: Monotonic Stack NGE/NSE Chart
  addCard(s, 6.88, 1.65, 5.8, 5.13, { topAccent: C.crimson });
  s.addText("MONOTONIC STACK: NEXT GREATER SEVERITY (NGE)", { x: 7.14, y: 1.82, w: 5.3, h: 0.28, fontFace: MONO, fontSize: 10, bold: true, color: C.crimson });
  s.addChart(pptx.ChartType.bar, [
    { name: "Current Reading", labels: ["T0","T1","T2","T3","T4","T5","T6"], values: [5, 3, 8, 6, 9, 4, 7] },
    { name: "Next Greater (NGE)", labels: ["T0","T1","T2","T3","T4","T5","T6"], values: [8, 8, 9, 9, 0, 7, 0] },
  ], {
    x: 7.06, y: 2.22, w: 5.42, h: 3.55,
    barGrouping: "clustered",
    chartColors: [C.cyan, C.crimson],
    showLegend: true, legendPos: "b", legendColor: C.light, legendFontSize: 9.5,
    catAxisLabelColor: C.muted, catAxisLabelFontSize: 9.5,
    valAxisLabelColor: C.muted, valAxisLabelFontSize: 9,
    valGridLine: { color: C.border, pt: 0.6 },
    plotArea: { fill: { color: C.card } },
    chartArea: { fill: { color: C.card } },
    showValue: true, dataLabelColor: C.white, dataLabelFontSize: 8,
  });
  addCard(s, 7.14, 5.9, 5.26, 0.68, { fill: C.bg, border: C.crimson });
  s.addText("Detects every upcoming disaster spike in O(n) single pass\n(T4 & T6 have no greater future reading → NGE = -1)", {
    x: 7.26, y: 5.96, w: 5.02, h: 0.54, fontFace: FONT, fontSize: 9.5, color: C.light, align: "center", valign: "middle", lineSpacingMultiple: 1.25,
  });

  s.addNotes("Stacks and Queues form the control backbone: undo logs, circular ambulance bays, expression conversion and evaluation, O(1) Min Stack, and Monotonic Stack forecasting upcoming severity spikes in O(n).");
}

// =========================================================================
// SLIDE 9 — TREES, BST, AVL & RED-BLACK (ADS MOD 6–8)
// =========================================================================
{
  const s = baseSlide();
  addTopChrome(s, 9, "08 • ADS Modules 6, 7 & 8", "Hierarchical Intelligence: Trees, AVL & Red-Black", C.violet);

  // Left: Vector Command Hierarchy Binary Tree
  addCard(s, 0.65, 1.65, 5.75, 3.62, { topAccent: C.violet });
  s.addText("COMMAND HIERARCHY BINARY TREE  (MOD 6)", { x: 0.9, y: 1.82, w: 5.2, h: 0.28, fontFace: MONO, fontSize: 10.2, bold: true, color: C.violet });
  const edges = [
    [3.52, 2.52, 2.22, 3.22], [3.52, 2.52, 4.82, 3.22],
    [2.22, 3.22, 1.55, 4.02], [2.22, 3.22, 2.9, 4.02],
    [4.82, 3.22, 4.15, 4.02], [4.82, 3.22, 5.5, 4.02],
  ];
  edges.forEach(([x1,y1,x2,y2]) => {
    const x = Math.min(x1,x2), y = Math.min(y1,y2), w = Math.abs(x2-x1), h = Math.abs(y2-y1);
    s.addShape(pptx.ShapeType.line, { x, y, w: w || 0.01, h: h || 0.01, flipH: x2 < x1, line: { color: C.violet, pt: 1.5 } });
  });
  addNodeCircle(s, 3.17, 2.18, 0.7, "HQ", C.crimson, C.white, 11);
  addNodeCircle(s, 1.84, 2.92, 0.76, "North", C.cyan, C.white, 9.5);
  addNodeCircle(s, 4.44, 2.92, 0.76, "South", C.cyan, C.white, 9.5);
  addNodeCircle(s, 1.24, 3.74, 0.62, "Alpha", C.cardAlt, C.emerald, 8.5);
  addNodeCircle(s, 2.59, 3.74, 0.62, "Bravo", C.cardAlt, C.emerald, 8.5);
  addNodeCircle(s, 3.81, 3.71, 0.68, "Charlie", C.cardAlt, C.emerald, 7.6);
  addNodeCircle(s, 5.19, 3.74, 0.62, "Delta", C.cardAlt, C.emerald, 8.5);
  s.addText("Traversals:  Inorder  •  Preorder  •  Postorder  •  Level-Order (BFS)\nBST Views:  Top View (HD Map)  •  Right View  •  min/max Validation", {
    x: 0.9, y: 4.56, w: 5.25, h: 0.54, fontFace: FONT, fontSize: 9.8, color: C.light, align: "center", lineSpacingMultiple: 1.32,
  });

  // Left Bottom: AVL Rotations strip
  addCard(s, 0.65, 5.42, 5.75, 1.35, { topAccent: C.cyan });
  s.addText("AVL SELF-BALANCING ROTATIONS  (|BF| ≤ 1)", { x: 0.9, y: 5.58, w: 5.2, h: 0.25, fontFace: MONO, fontSize: 9.8, bold: true, color: C.cyan });
  [["LL", "Right Rotate", C.cyan], ["RR", "Left Rotate", C.amber], ["LR", "Left + Right", C.crimson], ["RL", "Right + Left", C.emerald]].forEach(([t, d, col], i) => {
    const rx = 0.9 + i * 1.33;
    addCard(s, rx, 5.9, 1.2, 0.72, { fill: C.bg, border: col });
    s.addText(t, { x: rx, y: 5.96, w: 1.2, h: 0.3, fontFace: MONO, fontSize: 13, bold: true, color: col, align: "center" });
    s.addText(d, { x: rx, y: 6.28, w: 1.2, h: 0.26, fontFace: FONT, fontSize: 8.5, color: C.light, align: "center" });
  });

  // Right: Styled Comparison Table — AVL vs Red-Black
  addCard(s, 6.65, 1.65, 6.03, 5.12, { topAccent: C.amber });
  s.addText("AVL TREE  vs.  RED-BLACK TREE COMPARISON", { x: 6.92, y: 1.82, w: 5.5, h: 0.28, fontFace: MONO, fontSize: 10.2, bold: true, color: C.amber });

  const tblRows = [
    [
      { text: "Property", options: { bold: true, color: C.white, fill: { color: "1E293B" } } },
      { text: "AVL Tree", options: { bold: true, color: C.cyan, fill: { color: "1E293B" } } },
      { text: "Red-Black Tree", options: { bold: true, color: C.crimson, fill: { color: "1E293B" } } },
    ],
    ["Balance Rule", "Strict: |BF| ≤ 1", "Equal black-height"],
    ["Max Height", "~1.44 log₂(n)", "≤ 2 log₂(n + 1)"],
    ["Search Speed", "Slightly faster", "Fast O(log n)"],
    ["Insert Rotations", "Up to 2 rotations", "At most 2 rotations"],
    ["Delete Rotations", "Up to O(log n)", "At most 3 rotations"],
    ["Color Metadata", "Height integer", "1-bit RED/BLACK"],
    ["Rescue Use Case", "Lookup-heavy indexes", "Frequent inserts/dels"],
  ];
  s.addTable(tblRows, {
    x: 6.9, y: 2.25, w: 5.52, h: 3.45,
    fontFace: FONT, fontSize: 10.2, color: C.light,
    border: { type: "solid", pt: 0.7, color: C.border },
    fill: { color: C.bg },
    valign: "middle", align: "left",
    colW: [1.62, 1.95, 1.95],
  });

  // Mini Red-Black Badge Demo
  s.addText("Live RB Tree Output:   10[B]  20[B]  25[R]  30[B]  40[R]  50[B]", {
    x: 6.9, y: 5.95, w: 5.52, h: 0.42, fontFace: MONO, fontSize: 10, bold: true, color: C.emerald, align: "center", valign: "middle",
    fill: { color: C.bg },
  });
  s.addText("Both guarantee O(log n) worst-case shelter ID indexing.", {
    x: 6.9, y: 6.4, w: 5.52, h: 0.25, fontFace: FONT, fontSize: 9.5, color: C.muted, align: "center",
  });

  s.addNotes("Module 6 models our HQ-to-Squad Binary Tree, Module 7 implements full BST CRUD with Top/Right Views and Validation, and Module 8 contrasts strict AVL balancing against Red-Black Trees.");
}

// =========================================================================
// SLIDE 10 — HEAPS, PRIORITY DISPATCH & HEAP SORT (ADS MOD 9–10)
// =========================================================================
{
  const s = baseSlide();
  addTopChrome(s, 10, "09 • ADS Modules 9 & 10", "Heaps, Priority Dispatch & Heap Sort", C.emerald);

  // Left: Visual Min-Heap Tree + Array Mapping
  addCard(s, 0.65, 1.65, 5.75, 5.12, { topAccent: C.cyan });
  s.addText("MIN-HEAP: FASTEST AMBULANCE ETA (MINUTES)", { x: 0.9, y: 1.84, w: 5.2, h: 0.28, fontFace: MONO, fontSize: 10.2, bold: true, color: C.cyan });
  const he = [
    [3.52, 2.58, 2.32, 3.32], [3.52, 2.58, 4.72, 3.32],
    [2.32, 3.32, 1.68, 4.18], [2.32, 3.32, 2.98, 4.18],
    [4.72, 3.32, 4.08, 4.18],
  ];
  he.forEach(([x1,y1,x2,y2]) => {
    s.addShape(pptx.ShapeType.line, { x: Math.min(x1,x2), y: Math.min(y1,y2), w: Math.abs(x2-x1), h: Math.abs(y2-y1), flipH: x2 < x1, line: { color: C.cyan, pt: 1.6 } });
  });
  addNodeCircle(s, 3.17, 2.24, 0.7, "4m", C.emerald, C.white, 13);
  addNodeCircle(s, 1.98, 3.0, 0.68, "7m", C.cardAlt, C.cyan, 12);
  addNodeCircle(s, 4.38, 3.0, 0.68, "9m", C.cardAlt, C.cyan, 12);
  addNodeCircle(s, 1.36, 3.88, 0.64, "18m", C.bg, C.muted, 11);
  addNodeCircle(s, 2.66, 3.88, 0.64, "12m", C.bg, C.muted, 11);
  addNodeCircle(s, 3.76, 3.88, 0.64, "25m", C.bg, C.muted, 11);

  s.addText("HEAP ARRAY REPRESENTATION   (Parent = (i−1)/2, Children = 2i+1, 2i+2)", {
    x: 0.9, y: 4.82, w: 5.25, h: 0.28, fontFace: MONO, fontSize: 8.6, color: C.muted, align: "center",
  });
  [4, 7, 9, 18, 12, 25].forEach((v, i) => {
    const bx = 1.0 + i * 0.85;
    s.addShape(pptx.ShapeType.roundRect, { x: bx, y: 5.18, w: 0.74, h: 0.52, rectRadius: 0.06, fill: { color: i === 0 ? C.emerald : C.bg }, line: { color: i === 0 ? C.white : C.cyan, pt: 1 } });
    s.addText(String(v), { x: bx, y: 5.18, w: 0.74, h: 0.52, fontFace: MONO, fontSize: 13, bold: true, color: C.white, align: "center", valign: "middle" });
    s.addText(`[${i}]`, { x: bx, y: 5.72, w: 0.74, h: 0.22, fontFace: MONO, fontSize: 8, color: C.muted, align: "center" });
  });
  s.addText("✓  O(n) Min→Max Convert   •   Heap Sort: O(n log n)", {
    x: 0.9, y: 6.18, w: 5.25, h: 0.36, fontFace: FONT, fontSize: 9.6, color: C.emerald, align: "center", bold: true,
  });

  // Right: Native Horizontal Bar Chart — Priority Dispatch Ranking
  addCard(s, 6.65, 1.65, 6.03, 5.12, { topAccent: C.amber });
  s.addText("LIVE PRIORITY QUEUE DISPATCH SCORE", { x: 6.92, y: 1.84, w: 5.5, h: 0.28, fontFace: MONO, fontSize: 10.2, bold: true, color: C.amber });
  s.addText("Score = (Severity × 10) + min(People Affected, 100)", { x: 6.92, y: 2.12, w: 5.5, h: 0.22, fontFace: MONO, fontSize: 8.8, color: C.muted });

  s.addChart(pptx.ChartType.bar, [
    {
      name: "Priority Score",
      labels: ["#104 LB Nagar", "#103 Ghatkesar", "#102 Bhongir", "#106 Medchal", "#101 Uppal"],
      values: [92, 128, 165, 175, 190],
    },
  ], {
    x: 6.85, y: 2.42, w: 5.6, h: 3.4,
    barDir: "bar",
    chartColors: [C.crimson],
    showLegend: false,
    catAxisLabelColor: C.light, catAxisLabelFontSize: 9.8,
    valAxisLabelColor: C.muted, valAxisLabelFontSize: 9,
    valGridLine: { color: C.border, pt: 0.6 },
    plotArea: { fill: { color: C.card } },
    chartArea: { fill: { color: C.card } },
    showValue: true, dataLabelColor: C.white, dataLabelFontSize: 9.5,
  });

  addCard(s, 6.92, 5.95, 5.48, 0.62, { fill: C.bg, border: C.crimson });
  s.addText("DISPATCH #1 → #101 UPPAL FLOOD  (Sev 9, 140 Affected, Score 190)", {
    x: 7.05, y: 5.99, w: 5.22, h: 0.54, fontFace: MONO, fontSize: 8.9, bold: true, color: C.white, align: "center", valign: "middle",
  });

  s.addNotes("Module 9 builds Min-Heap for fastest ambulances (4 mins at root) and converts it to Max-Heap in O(n). Module 10 runs our multi-factor Priority Queue dispatching Uppal Flood first with score 190, plus in-place Heap Sort.");
}

// =========================================================================
// SLIDE 11 — PERFORMANCE ANALYSIS & COMPLEXITY (CS207 MOD VII)
// =========================================================================
{
  const s = baseSlide();
  addTopChrome(s, 11, "10 • CS207 Module VII", "Algorithm Complexity & Live Benchmarks", C.cyan);

  // Left: Growth Curve Line Chart
  addCard(s, 0.65, 1.65, 5.6, 5.12, { topAccent: C.cyan });
  s.addText("ASYMPTOTIC GROWTH COMPARISON (OPS vs. INPUT N)", { x: 0.9, y: 1.84, w: 5.1, h: 0.28, fontFace: MONO, fontSize: 9.5, bold: true, color: C.cyan });
  s.addChart(pptx.ChartType.line, [
    { name: "O(1) Hash",     labels: ["10","20","40","80","120"], values: [1, 1, 1, 1, 1] },
    { name: "O(log n) AVL",  labels: ["10","20","40","80","120"], values: [3, 4, 5, 6, 7] },
    { name: "O(n) Window",   labels: ["10","20","40","80","120"], values: [10, 20, 40, 80, 120] },
    { name: "O(n log n) HS", labels: ["10","20","40","80","120"], values: [33, 86, 212, 505, 829] },
  ], {
    x: 0.85, y: 2.22, w: 5.2, h: 3.65,
    chartColors: [C.emerald, C.cyan, C.amber, C.crimson],
    lineSize: 2.5,
    showLegend: true, legendPos: "b", legendColor: C.light, legendFontSize: 9,
    catAxisLabelColor: C.muted, catAxisLabelFontSize: 9.5,
    valAxisLabelColor: C.muted, valAxisLabelFontSize: 9,
    valGridLine: { color: C.border, pt: 0.6 },
    plotArea: { fill: { color: C.card } },
    chartArea: { fill: { color: C.card } },
  });
  addCard(s, 0.9, 5.98, 5.1, 0.6, { fill: C.bg, border: C.emerald });
  s.addText("Built-in chrono Benchmark: 200 lookups across N=5,000\ncompares Linear Scan vs. Hash Lookup live!", {
    x: 1.0, y: 6.02, w: 4.9, h: 0.52, fontFace: FONT, fontSize: 9.4, color: C.emerald, align: "center", valign: "middle", lineSpacingMultiple: 1.2,
  });

  // Right: Asymptotic Table
  addCard(s, 6.5, 1.65, 6.18, 5.12, { topAccent: C.amber });
  s.addText("TIME & SPACE COMPLEXITY MATRIX  (Ω, Θ, O)", { x: 6.76, y: 1.84, w: 5.6, h: 0.28, fontFace: MONO, fontSize: 10, bold: true, color: C.amber });

  const cRows = [
    [
      { text: "Algorithm / Structure", options: { bold: true, color: C.white, fill: { color: "1E293B" } } },
      { text: "Best (Ω)", options: { bold: true, color: C.emerald, fill: { color: "1E293B" } } },
      { text: "Avg (Θ)", options: { bold: true, color: C.cyan, fill: { color: "1E293B" } } },
      { text: "Worst (O)", options: { bold: true, color: C.crimson, fill: { color: "1E293B" } } },
      { text: "Space", options: { bold: true, color: C.amber, fill: { color: "1E293B" } } },
    ],
    ["Linear Search (1D)", "O(1)", "O(n)", "O(n)", "O(1)"],
    ["Bubble Sort (1D)", "O(n)", "O(n²)", "O(n²)", "O(1)"],
    ["Hash Table (Chain)", "O(1)", "O(1)", "O(n)", "O(n)"],
    ["Sliding Win / Kadane", "O(n)", "O(n)", "O(n)", "O(1)"],
    ["LL Reverse / Floyd", "O(n)", "O(n)", "O(n)", "O(1)"],
    ["Monotonic Stack", "O(n)", "O(n)", "O(n)", "O(n)"],
    ["Binary Search Tree", "O(log n)", "O(log n)", "O(n)", "O(n)"],
    ["AVL / Red-Black", "O(log n)", "O(log n)", "O(log n)", "O(n)"],
    ["Heap Push / Pop", "O(1)", "O(log n)", "O(log n)", "O(n)"],
    ["Heap Sort", "O(n log n)", "O(n log n)", "O(n log n)", "O(1)"],
  ];
  s.addTable(cRows, {
    x: 6.72, y: 2.24, w: 5.74, h: 4.25,
    fontFace: MONO, fontSize: 8.9, color: C.light,
    border: { type: "solid", pt: 0.65, color: C.border },
    fill: { color: C.bg }, valign: "middle", align: "center",
    colW: [1.98, 0.92, 0.94, 1.0, 0.9],
  });

  s.addNotes("CS207 Module VII is built straight into the software: users see Best, Average, and Worst asymptotic notations alongside a real C++ chrono microsecond benchmark comparing linear scan vs. hash table lookup.");
}

// =========================================================================
// SLIDE 12 — TEAM CONTRIBUTIONS, FUTURE SCOPE & THANK YOU
// =========================================================================
{
  const s = baseSlide(BG_END, 60);
  addTopChrome(s, 12, "11 • Roadmap & Conclusion", "Team Contributions, Future Scope & Demo", C.cyan);

  // Team Contribution Cards
  const contribs = [
    ["01", "Vishal", "CS207 Foundation & STL", "1D/2D Risk Matrices, SOS String Analyzer, Nested Structs, Array Stack, Circular Queue & STL Dashboard.", C.cyan],
    ["02", "Trishank", "Hashing & Linear Algos", "Hash Tables (Chaining & Open Addr), Sliding Windows, Two-Pointer, Kadane, SLL/DLL/CLL & Floyd/Merge/Flatten.", C.amber],
    ["03", "Shiva Manikanta", "Trees, Heaps & Analytics", "Monotonic Stack, Infix/Postfix & MinStack, Binary Tree, BST Views, AVL/RB Trees, Heaps, PQ & Benchmarks.", C.crimson],
  ];
  contribs.forEach(([num, name, role, work, col], i) => {
    const tx = 0.65 + i * 4.1;
    addCard(s, tx, 1.65, 3.83, 2.05, { fill: C.card, fillTrans: 12, border: col, topAccent: col });
    s.addText(`${num}  •  ${name.toUpperCase()}`, { x: tx + 0.2, y: 1.82, w: 3.45, h: 0.34, fontFace: FONT, fontSize: 14, bold: true, color: col });
    s.addText(role, { x: tx + 0.2, y: 2.16, w: 3.45, h: 0.24, fontFace: MONO, fontSize: 9.2, bold: true, color: C.white });
    s.addText(work, { x: tx + 0.2, y: 2.48, w: 3.45, h: 1.0, fontFace: FONT, fontSize: 10, color: C.light, lineSpacingMultiple: 1.28 });
  });

  // Future Scope Roadmap
  addCard(s, 0.65, 3.92, 12.03, 1.4, { fill: C.card, fillTrans: 15, border: C.border, topAccent: C.emerald });
  s.addText("FUTURE SCOPE ROADMAP", { x: 0.92, y: 4.06, w: 4.0, h: 0.26, fontFace: MONO, fontSize: 10, bold: true, color: C.emerald });
  const road = [
    ["Phase 1", "Dijkstra / A* Routing", "Shortest rescue path on real road graphs", C.cyan],
    ["Phase 2", "SQLite / CSV Storage", "Save live incident logs & replay audits", C.amber],
    ["Phase 3", "GIS Web Dashboard", "Real-time Leaflet map + WebSockets", C.crimson],
    ["Phase 4", "ML Severity Predictor", "NLP triage & demand forecasting", C.violet],
  ];
  road.forEach(([ph, t, d, col], i) => {
    const rx = 0.92 + i * 2.94;
    addBadge(s, rx, 4.4, 0.88, 0.24, ph, col);
    s.addText(t, { x: rx + 0.96, y: 4.38, w: 1.85, h: 0.28, fontFace: FONT, fontSize: 10.5, bold: true, color: C.white, valign: "middle" });
    s.addText(d, { x: rx, y: 4.72, w: 2.75, h: 0.42, fontFace: FONT, fontSize: 9.2, color: C.muted });
  });

  // Grand Finale Banner
  s.addShape(pptx.ShapeType.roundRect, {
    x: 2.3, y: 5.58, w: 8.73, h: 1.18, rectRadius: 0.14,
    fill: { color: C.bg, transparency: 15 }, line: { color: C.cyan, pt: 1.6 },
  });
  s.addText("THANK YOU!", {
    x: 2.5, y: 5.68, w: 8.33, h: 0.54, fontFace: FONT, fontSize: 30, bold: true, color: C.white, align: "center", valign: "middle",
  });
  s.addText("Questions & Live VS Code Demo   •   Vishal  |  Trishank  |  Shiva Manikanta", {
    x: 2.5, y: 6.24, w: 8.33, h: 0.36, fontFace: FONT, fontSize: 12.5, color: C.cyan, align: "center", valign: "middle",
  });

  s.addNotes("Thank you for your attention! That wraps up our Smart Emergency Rescue & Disaster Response Management System. We are now ready to switch to VS Code for the live C++17 command center demonstration and take your questions.");
}

pptx.writeFile({ fileName: OUT_PPTX }).then(() => {
  console.log("PPTX_GENERATED:", OUT_PPTX);
}).catch(err => {
  console.error("PPTX_ERROR:", err);
  process.exit(1);
});
