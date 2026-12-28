const fs = require("fs");
const path = require("path");
const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  Header, Footer, PageNumber, NumberFormat, AlignmentType, WidthType,
  BorderStyle, ShadingType, PageBreak, HeadingLevel,
} = require("docx");

const OUT_DOCX = path.resolve(__dirname, "..", "Smart_Emergency_Rescue_Project_Report.docx");
fs.mkdirSync(path.dirname(OUT_DOCX), { recursive: true });

const BLUE = "1F4E79";
const DARK = "111827";
const MUTED = "4B5563";
const BORDER = "CBD5E1";
const HEAD_BG = "E8EEF5";
const CODE_BG = "F8FAFC";
const FONT = "Georgia";
const SANS = "Calibri";
const MONO = "Consolas";

const p = (text, opts = {}) =>
  new Paragraph({
    alignment: opts.align || AlignmentType.JUSTIFIED,
    spacing: { before: opts.before ?? 60, after: opts.after ?? 140, line: opts.line ?? 276 },
    keepNext: opts.keepNext || false,
    children: [
      new TextRun({
        text,
        font: opts.font || FONT,
        size: opts.size || 22,
        bold: opts.bold || false,
        italics: opts.italics || false,
        color: opts.color || DARK,
      }),
    ],
  });

const centerP = (text, opts = {}) => p(text, { ...opts, align: AlignmentType.CENTER });

const h1 = (text) =>
  new Paragraph({
    spacing: { before: 240, after: 140 },
    keepNext: true,
    children: [new TextRun({ text, font: SANS, size: 30, bold: true, color: BLUE })],
  });

const h2 = (text) =>
  new Paragraph({
    spacing: { before: 180, after: 90 },
    keepNext: true,
    children: [new TextRun({ text, font: SANS, size: 24, bold: true, color: BLUE })],
  });

const bullet = (text, boldPrefix = "") =>
  new Paragraph({
    bullet: { level: 0 },
    spacing: { before: 40, after: 70, line: 264 },
    children: [
      ...(boldPrefix ? [new TextRun({ text: boldPrefix, font: FONT, size: 21, bold: true, color: DARK })] : []),
      new TextRun({ text, font: FONT, size: 21, color: DARK }),
    ],
  });

const codeBlock = (lines) =>
  new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      new TableRow({
        children: [
          new TableCell({
            shading: { type: ShadingType.CLEAR, fill: CODE_BG },
            borders: {
              top: { style: BorderStyle.SINGLE, size: 4, color: BORDER },
              bottom: { style: BorderStyle.SINGLE, size: 4, color: BORDER },
              left: { style: BorderStyle.SINGLE, size: 12, color: BLUE },
              right: { style: BorderStyle.SINGLE, size: 4, color: BORDER },
            },
            margins: { top: 100, bottom: 100, left: 160, right: 160 },
            children: lines.map(
              (l) =>
                new Paragraph({
                  spacing: { before: 20, after: 20 },
                  children: [new TextRun({ text: l, font: MONO, size: 18, color: DARK })],
                })
            ),
          }),
        ],
      }),
    ],
  });

const makeTable = (headers, rows, colWidths) => {
  const border = { style: BorderStyle.SINGLE, size: 4, color: BORDER };
  const borders = { top: border, bottom: border, left: border, right: border };
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      new TableRow({
        tableHeader: true,
        children: headers.map(
          (h, idx) =>
            new TableCell({
              width: colWidths ? { size: colWidths[idx], type: WidthType.PERCENTAGE } : undefined,
              shading: { type: ShadingType.CLEAR, fill: HEAD_BG },
              borders,
              margins: { top: 80, bottom: 80, left: 110, right: 110 },
              children: [
                new Paragraph({
                  spacing: { before: 20, after: 20 },
                  children: [new TextRun({ text: h, font: SANS, size: 20, bold: true, color: BLUE })],
                }),
              ],
            })
        ),
      }),
      ...rows.map(
        (r) =>
          new TableRow({
            children: r.map(
              (cell, idx) =>
                new TableCell({
                  width: colWidths ? { size: colWidths[idx], type: WidthType.PERCENTAGE } : undefined,
                  borders,
                  margins: { top: 70, bottom: 70, left: 110, right: 110 },
                  children: [
                    new Paragraph({
                      spacing: { before: 20, after: 20 },
                      children: [new TextRun({ text: cell, font: FONT, size: 19, color: DARK })],
                    }),
                  ],
                })
            ),
          })
      ),
    ],
  });
};

const pageBreak = () => new Paragraph({ children: [new PageBreak()] });

const doc = new Document({
  sections: [
    // SECTION 1: FRONT MATTER (NO HEADER, FOOTER PAGE NUMBER OPTIONAL)
    {
      properties: {
        page: { margin: { top: 1440, bottom: 1440, left: 1440, right: 1440 } },
      },
      footers: {
        default: new Footer({
          children: [
            new Paragraph({
              alignment: AlignmentType.CENTER,
              children: [
                new TextRun({ text: "Smart Emergency Rescue and Disaster Response Management System  |  ", font: FONT, size: 18, color: MUTED }),
                new TextRun({ children: [PageNumber.CURRENT], font: FONT, size: 18, color: MUTED }),
              ],
            }),
          ],
        }),
      },
      children: [
        // PAGE 1 — TITLE PAGE
        centerP("AURORA HIGHER EDUCATION AND RESEARCH ACADEMY", { size: 26, bold: true, before: 120, after: 60 }),
        centerP("(Deemed to be University)", { size: 22, before: 0, after: 80 }),
        centerP("SCHOOL OF ENGINEERING", { size: 23, bold: true, before: 40, after: 60 }),
        centerP("DEPARTMENT OF COMPUTER SCIENCE AND ENGINEERING", { size: 22, bold: true, before: 0, after: 60 }),
        centerP("(DATA ENGINEERING)", { size: 21, bold: true, before: 0, after: 520 }),

        centerP("PROJECT REPORT", { size: 28, bold: true, before: 120, after: 80 }),
        centerP("ON", { size: 22, bold: true, before: 0, after: 100 }),
        centerP("SMART EMERGENCY RESCUE AND DISASTER RESPONSE MANAGEMENT SYSTEM", {
          size: 30, bold: true, color: BLUE, before: 40, after: 520,
        }),

        centerP("Submitted in fulfilment of the requirements for the", { size: 21, before: 0, after: 60 }),
        centerP("Bachelor of Technology", { size: 23, bold: true, before: 0, after: 60 }),
        centerP("Subject: Advanced Data Structures", { size: 22, bold: true, before: 0, after: 420 }),

        centerP("Submitted by", { size: 21, before: 0, after: 60 }),
        centerP("SHIVA MANIKANTA", { size: 24, bold: true, before: 0, after: 60 }),
        centerP("Roll No: 252U1R5144", { size: 22, bold: true, before: 0, after: 420 }),

        centerP("Under the Guidance of", { size: 21, before: 0, after: 60 }),
        centerP("Ms. CHINOORI SHIREESHA", { size: 23, bold: true, before: 0, after: 60 }),
        centerP("Assistant Professor", { size: 21, before: 0, after: 520 }),

        centerP("Bhongir, Yadadri – 508116", { size: 21, bold: true, before: 0, after: 60 }),
        centerP("Academic Year 2026–2027", { size: 21, bold: true, before: 0, after: 0 }),

        pageBreak(),

        // PAGE 2 — CERTIFICATE
        centerP("CERTIFICATE", { size: 28, bold: true, before: 240, after: 480 }),
        p(
          "This is to certify that the project report entitled “SMART EMERGENCY RESCUE AND DISASTER RESPONSE MANAGEMENT SYSTEM” is a bonafide record of work carried out by SHIVA MANIKANTA, REG No: 252U1R5144 in fulfilment of the laboratory project requirements for the subject Advanced Data Structures, Department of Computer Science and Engineering (Data Engineering), School of Engineering, Aurora Higher Education and Research Academy (Deemed to be University), under my guidance and supervision.",
          { before: 120, after: 960, line: 340 }
        ),
        p("Ms. Chinoori Shireesha", { align: AlignmentType.RIGHT, bold: true, before: 240, after: 40 }),
        p("Assistant Professor", { align: AlignmentType.RIGHT, bold: true, before: 0, after: 40 }),
        p("Department of Computer Science and Engineering", { align: AlignmentType.RIGHT, bold: true, before: 0, after: 40 }),
        p("School of Engineering", { align: AlignmentType.RIGHT, bold: true, before: 0, after: 680 }),
        p("Date: 28-12-2026", { align: AlignmentType.LEFT, before: 120, after: 60 }),
        p("Place: Bhongir", { align: AlignmentType.LEFT, before: 0, after: 0 }),

        pageBreak(),

        // PAGE 3 — DECLARATION
        centerP("DECLARATION", { size: 28, bold: true, before: 240, after: 480 }),
        p(
          "I, SHIVA MANIKANTA, hereby declare that the project work entitled “Smart Emergency Rescue and Disaster Response Management System” submitted for the subject Advanced Data Structures is my work carried out as part of the academic project under the guidance of Ms. Chinoori Shireesha. The implementation and explanations presented in this report are based on the project source code supplied for review. Wherever external concepts or documentation have been used, they are acknowledged in the references.",
          { before: 120, after: 960, line: 340 }
        ),
        p("SHIVA MANIKANTA", { align: AlignmentType.RIGHT, bold: true, before: 240, after: 40 }),
        p("Roll No: 252U1R5144", { align: AlignmentType.RIGHT, bold: true, before: 0, after: 0 }),

        pageBreak(),

        // PAGE 4 — ACKNOWLEDGEMENT
        centerP("ACKNOWLEDGEMENT", { size: 28, bold: true, before: 240, after: 420 }),
        p(
          "I express my sincere gratitude to Ms. Chinoori Shireesha, Assistant Professor, Department of Computer Science and Engineering, School of Engineering, Aurora Higher Education and Research Academy, for her guidance, encouragement and valuable suggestions throughout this project.",
          { before: 80, after: 200, line: 320 }
        ),
        p(
          "I thank the faculty members of the Department of Computer Science and Engineering for their support and for providing the opportunity to learn and apply advanced data structures and algorithmic problem-solving concepts through a practical C++ project.",
          { before: 0, after: 200, line: 320 }
        ),
        p(
          "I also acknowledge the university management, my project teammates Vishal and Trishank, and everyone who contributed directly or indirectly to the completion of this work. Finally, I thank my family and friends for their encouragement and support.",
          { before: 0, after: 480, line: 320 }
        ),
        centerP("SHIVA MANIKANTA", { size: 22, bold: true, before: 120, after: 0 }),

        pageBreak(),

        // PAGE 5 — ABSTRACT
        h1("ABSTRACT"),
        p(
          "The Smart Emergency Rescue and Disaster Response Management System is a console-based C++17 command center designed to coordinate real-time disaster triage, hotspot analysis, evacuation routing, and priority-based rescue dispatch. Built as a unified, menu-driven application (main.cpp, 1,399 lines), the system demonstrates how foundational programming constructs and advanced data structures solve time-critical emergency coordination bottlenecks."
        ),
        p(
          "The platform integrates 1D severity arrays, 2D Flood and Fire risk matrices, an SOS string pattern-matching scanner, nested Incident and GeoLocation structures, array-based dispatch undo stacks, circular ambulance bay queues, and STL analytics containers (vector, pair, map, set, deque). To scale efficiently under high incident volumes, it incorporates a Separate Chaining and Open Addressing Hash Table for O(1) average incident lookup, fixed and variable Sliding Windows, a Two-Pointer supply truck capacity matcher, and Kadane’s maximum distress surge detector."
        ),
        p(
          "For dynamic routing and hierarchical command, the system implements Singly, Doubly, and Circular Linked Lists along with pointer algorithms (reversal, Floyd’s cycle detection and cycle length, sorted list merging, digit-list summation, route intersection, and multi-level list flattening), Infix-to-Postfix/Prefix expression evaluation, a MinStack ETA tracker, Monotonic Stack severity spike forecasting, Command Binary Trees, Binary Search Trees with Top/Right Views and validation, self-balancing AVL and Red-Black Trees, Min/Max Heaps, Heap Sort, and a multi-factor Priority Queue dispatcher."
        ),
        h2("Keywords"),
        p(
          "Advanced Data Structures, C++17, Emergency Rescue Dispatch, Hash Table, Sliding Window, Kadane’s Algorithm, Linked Lists, Monotonic Stack, Binary Search Tree, AVL Tree, Red-Black Tree, Priority Queue, Heap Sort."
        ),

        pageBreak(),

        // PAGE 6 — TABLE OF CONTENTS
        h1("TABLE OF CONTENTS"),
        makeTable(
          ["S. No.", "Chapter / Section", "Page No."],
          [
            ["1", "Introduction", "7"],
            ["2", "Literature Survey and Technology Background", "8"],
            ["3", "System Analysis and Requirements", "9"],
            ["4", "Methodology and System Design", "10"],
            ["5", "Implementation", "12"],
            ["6", "Testing and Results", "13"],
            ["7", "Discussion", "14"],
            ["8", "Conclusion", "14"],
            ["9", "Recommendations and Future Enhancements", "15"],
            ["10", "References", "15"],
          ],
          [14, 68, 18]
        ),

        pageBreak(),

        // CHAPTER 1
        h1("1. INTRODUCTION"),
        h2("1.1 Background"),
        p(
          "During large-scale emergencies such as urban floods, industrial fires, landslides, and medical crises, emergency command centers must process hundreds of incoming distress alerts simultaneously. Disorganized spreadsheets or unindexed logs delay triage decisions during the critical golden hour when rapid ambulance and rescue deployment saves lives."
        ),
        p(
          "This project develops the Smart Emergency Rescue and Disaster Response Management System in C++17. Rather than relying on brute-force linear scans, the system pairs every real-world rescue operation with an optimal data structure—achieving O(1) average incident retrieval via hashing, O(log n) shelter indexing via AVL and Red-Black trees, and instant urgency ranking via priority queues."
        ),
        h2("1.2 Problem Statement"),
        p(
          "Conventional manual or flat-list emergency tracking suffers from slow incident lookup, unstructured SOS text transcripts that hide critical hazard keywords, skewed routing trees that degrade search times, and unranked dispatch queues where severe multi-casualty events wait behind minor calls. A unified algorithmic engine is needed to ingest, analyze, balance, and dispatch rescue missions deterministically."
        ),
        h2("1.3 Objectives"),
        bullet("Monitor zone severity scores using 1D arrays with search, sorting, insertion, deletion, and floating-point statistics."),
        bullet("Model multi-hazard urban grids using 2D matrix addition, subtraction, multiplication, transpose, and hotspot corridor analysis."),
        bullet("Scan raw SOS radio messages via string reversal, character frequency analysis, tokenization, and keyword pattern matching."),
        bullet("Represent emergencies cleanly with nested GeoLocation and Incident structures, array undo stacks, circular ambulance bay queues, and STL containers."),
        bullet("Achieve O(1) average incident lookup using Separate Chaining and Linear Probing Hash Tables, plus O(n) surge analytics via Sliding Windows, Two-Pointer matching, and Kadane’s Algorithm."),
        bullet("Model evacuation routes and patrol cycles using Singly, Doubly, and Circular Linked Lists alongside pointer algorithms (reversal, Floyd’s cycle detection, merging, intersection, flattening)."),
        bullet("Support triage formula evaluation (Infix/Postfix/Prefix), O(1) MinStack fastest-ETA tracking, and Monotonic Stack severity spike forecasting."),
        bullet("Organize command hierarchies and zone/shelter registries with Binary Trees, BSTs (Top/Right Views, validation), AVL Trees, Red-Black Trees, Min/Max Heaps, Heap Sort, and Priority Dispatch Queues."),
        h2("1.4 Scope"),
        p(
          "The scope encompasses a standalone C++17 console application (main.cpp, compiled statically to rescue_command.exe) preloaded with realistic Telangana regional disaster scenarios (Uppal, Bhongir, Ghatkesar, LB Nagar, Secunderabad, and Medchal), a live time/space complexity benchmark, VS Code build/debug integration, and a 12-slide presentation deck."
        ),
        h2("1.5 Limitations"),
        p(
          "The project is an academic prototype focused on in-memory algorithmic efficiency. It currently uses pre-seeded regional data and interactive console input rather than persistent SQL databases, live GPS telemetry streams, or graphical GIS web maps."
        ),

        // CHAPTER 2
        h1("2. LITERATURE SURVEY AND TECHNOLOGY BACKGROUND"),
        h2("2.1 C++17 and Standard Template Library (STL)"),
        p(
          "C++17 provides deterministic memory control, zero-overhead abstractions, and high-resolution timing via <chrono>. Using #include<bits/stdc++.h> gives unified access to STL containers (vector, pair, map, set, deque, stack, queue, priority_queue) alongside custom pointer-based structures."
        ),
        h2("2.2 Hash Tables and Linear Window Analytics"),
        p(
          "Hash tables map arbitrary incident IDs to bucket indices via h(key) = key % 11. Separate Chaining resolves collisions with bucket vectors, while Open Addressing (Linear Probing) probes sequential slots. Sliding Windows, Two-Pointer scans, and Kadane’s Algorithm extract peak casualty intervals and distress surges in O(n) time and O(1) auxiliary space."
        ),
        h2("2.3 Linked Structures and Pointer Algorithms"),
        p(
          "Singly Linked Lists support O(1) head insertions for active incident logs, Doubly Linked Lists enable bidirectional evacuation checkpoint traversal, and Circular Linked Lists model continuous round-robin patrol shifts. Classical pointer algorithms—including Floyd’s tortoise-and-hare cycle detection—operate in O(n) time without extra memory."
        ),
        h2("2.4 Hierarchical and Self-Balancing Trees"),
        p(
          "Binary Trees capture HQ-to-squad command chains through Inorder, Preorder, Postorder, and Level-Order (BFS) traversals. While standard Binary Search Trees can skew to O(n) height, AVL Trees enforce |BF| <= 1 via LL, RR, LR, and RL rotations, and Red-Black Trees maintain balanced black-height with at most two insert rotations—guaranteeing O(log n) worst-case shelter lookup."
        ),
        h2("2.5 Heaps and Priority-Based Dispatch"),
        p(
          "Min-Heaps keep the fastest ambulance ETA at the root in O(1) peek time, while Max-Heaps and priority queues rank emergencies by a composite urgency score: (severity * 10) + min(affected, 100). In-place Heap Sort orders missions in O(n log n) time and O(1) auxiliary space."
        ),
        h2("2.6 Technology Summary"),
        makeTable(
          ["Technology / Component", "Purpose in the Project"],
          [
            ["C++17 (MinGW GCC 16.2)", "Core systems programming language compiled with -std=c++17 -O2 -static"],
            ["STL Containers", "vector, pair, map, set, deque, stack, queue, priority_queue"],
            ["Custom Pointer Structures", "SLL, DLL, CLL, LinkedStack, LinkedQueue, BT, BST, AVL, Red-Black Tree"],
            ["<chrono> High-Res Clock", "Live microsecond benchmarking of Linear Search vs. Hash Lookup"],
            ["Visual Studio Code", "IDE configured with tasks.json and launch.json for one-click build/run"],
            ["PptxGenJS & PowerPoint", "12-slide dark-theme presentation deck with live system metrics"],
          ],
          [34, 66]
        ),

        // CHAPTER 3
        h1("3. SYSTEM ANALYSIS AND REQUIREMENTS"),
        h2("3.1 Existing System"),
        p(
          "In manual or fragmented emergency workflows, incident records, ambulance availability, and hazard maps are maintained separately. Linear searches across unindexed records slow down response times, and priority decisions rely on manual judgment rather than structured scoring."
        ),
        h2("3.2 Proposed System"),
        p(
          "The proposed system consolidates 15 interactive operational modules inside a single C++17 command dashboard. Every menu option maps directly to a specialized data structure—combining live incident registration, risk matrix algebra, SOS keyword scanning, hash indexing, surge detection, balanced shelter trees, and automated priority dispatch."
        ),
        h2("3.3 Functional Requirements"),
        bullet("Display live dashboard summary (total incidents, active count, total affected citizens, peak severity)."),
        bullet("Search, sort, insert, delete, and compute min/max/average statistics on 1D zone severity arrays."),
        bullet("Perform 2D matrix addition, subtraction, multiplication, transpose, and hotspot identification on Flood/Fire layers."),
        bullet("Analyze SOS messages for reversal, letter frequency, word tokens, and critical hazard keywords."),
        bullet("Register, list, update status, and filter critical incidents using nested GeoLocation and Incident structs."),
        bullet("Maintain dispatch undo history (ArrayStack) and ambulance bay rotation (CircularQueue)."),
        bullet("Lookup incidents in O(1) average time via Separate Chaining and Linear Probing Hash Tables."),
        bullet("Compute peak k-hour casualties, shortest threshold windows, exact truck pairs, and Kadane’s max surge."),
        bullet("Execute linked-list algorithms: reversal, Floyd cycle length, sorted merge, digit addition, intersection, flattening."),
        bullet("Convert/evaluate Infix-to-Postfix/Prefix expressions, check brackets, track MinStack ETA, and forecast NGE/NSE spikes."),
        bullet("Traverse Binary Command Trees, manage BSTs (Top/Right Views, validation), balance AVL/RB shelter trees, and dispatch via Priority Queue & Heap Sort."),
        h2("3.4 Non-Functional Requirements"),
        bullet("Performance: O(1) average hash lookup, O(log n) balanced tree operations, and O(n) single-pass window analytics."),
        bullet("Reliability: Input validation loops prevent infinite loops or crashes on non-numeric console input."),
        bullet("Maintainability: Modular function separation with clear data structure boundaries inside 1,399 clean lines."),
        bullet("Portability: Statically linked binary runs standalone on Windows without external DLL dependencies."),
        h2("3.5 Hardware and Software Requirements"),
        makeTable(
          ["Category", "Requirement"],
          [
            ["Operating System", "Windows 10 / 11 (or Linux / macOS with GCC)"],
            ["Compiler", "MinGW-w64 GCC (g++ 16.2.0, C++17 standard)"],
            ["IDE / Editor", "Visual Studio Code with C/C++ tasks & launch config"],
            ["Processor", "Intel Core i3 or above"],
            ["Memory (RAM)", "4 GB RAM minimum (runtime footprint < 10 MB)"],
          ],
          [32, 68]
        ),
        h2("3.6 Operational Command Categories"),
        makeTable(
          ["Category", "Menu Options", "Primary Data Structures"],
          [
            ["Core Operations & Risk Analytics", "Options 1 – 7", "1D/2D Arrays, Strings, Nested Structs, ArrayStack, CircularQueue, STL"],
            ["Intelligent Routing & Analytics", "Options 8 – 11", "Hash Table, Sliding Window, Two-Pointer, Kadane, SLL/DLL/CLL, Monotonic Stack"],
            ["Hierarchical & Priority Dispatch", "Options 12 – 15", "Binary Tree, BST, AVL Tree, Red-Black Tree, Min/Max Heap, Priority Queue"],
          ],
          [30, 18, 52]
        ),

        // CHAPTER 4
        h1("4. METHODOLOGY AND SYSTEM DESIGN"),
        h2("4.1 Development Methodology"),
        p(
          "The system was engineered incrementally in three layers: (1) core data types, validated I/O helpers, and foundational array/string/struct operations; (2) linear pointer structures, hashing, and window analytics; and (3) hierarchical trees, self-balancing rotations, heaps, and live complexity benchmarking."
        ),
        h2("4.2 High-Level Architecture"),
        p(
          "Every user command enters through a validated menu dispatcher, reads or mutates global/local disaster state, executes the corresponding data structure algorithm, and prints formatted diagnostic output."
        ),
        centerP("CONSOLE OPERATOR  →  VALIDATED INPUT  →  MENU DISPATCHER  →  DATA STRUCTURE ENGINE  →  TACTICAL OUTPUT", {
          bold: true, size: 19, color: BLUE, before: 80, after: 140,
        }),
        h2("4.3 Project File Structure"),
        makeTable(
          ["File / Folder", "Responsibility"],
          [
            ["main.cpp", "Complete 1,399-line C++17 implementation covering all 15 operational modules"],
            ["rescue_command.exe", "Statically compiled standalone Windows executable"],
            [".vscode/tasks.json", "Automated g++ -std=c++17 -O2 -static -Wall -Wextra build task"],
            [".vscode/launch.json", "GDB debug & external console launch configuration"],
            ["README.md", "Project documentation, build instructions, and feature overview"],
            ["presentation/", "12-slide dark tactical PowerPoint presentation & generator script"],
          ],
          [32, 68]
        ),
        h2("4.4 Core Data Models"),
        makeTable(
          ["Structure / Class", "Key Fields", "Role & Constraints"],
          [
            ["GeoLocation", "x, y, sector", "Nested coordinate struct for sector mapping"],
            ["Incident", "id, type, severity, affected, status, loc", "Severity 1–10; status ACTIVE/DISPATCHED/RESOLVED"],
            ["IncidentHashTable", "table[11], openTable[11]", "h(id) = id % 11; Separate Chaining + Linear Probing"],
            ["SLLNode / DLLNode / CLLNode", "data/cp/team, next, prev, child", "Active logs, bidirectional routes, circular patrols"],
            ["AVLNode / RBNode", "key, h / color, left, right, parent", "Strict |BF| <= 1 (AVL) & RED/BLACK invariant (RB)"],
          ],
          [30, 34, 36]
        ),
        h2("4.5 Command Processing Flow"),
        p("1. Initialize preloaded regional incidents (#101–#106) and severity/casualty arrays."),
        p("2. Render live dashboard header showing active incidents, affected citizens, and peak severity."),
        p("3. Validate operator selection (0–15) via readInt() to prevent invalid stream states."),
        p("4. Invoke the target module, execute algorithmic operations, and return cleanly to the command loop."),
        h2("4.6 Operational Menu Overview"),
        makeTable(
          ["Option", "Operation Name", "Core Algorithmic Technique"],
          [
            ["1", "Zone Severity Monitor", "1D array linear search, bubble sort, insert, delete, stats"],
            ["2", "Disaster Risk Grid", "2D matrix add, subtract, multiply, transpose, hotspot row"],
            ["3", "SOS Message Analyzer", "String reversal, char frequency, tokenization, pattern match"],
            ["4", "Incident Registry", "Nested struct CRUD and severity >= 8 filtering"],
            ["5", "Performance Benchmark", "Asymptotic table + live 5,000-element chrono benchmark"],
            ["6", "Undo & Ambulance Bay", "ArrayStack LIFO + CircularQueue FIFO wrap-around"],
            ["7", "Command Analytics", "STL map, set, deque ticker, vector<pair>, stack, queue"],
            ["8", "Fast Lookup & Surge", "Hash Table, Sliding Windows, Two-Pointer, Kadane’s"],
            ["9", "Linked Chains", "SLL/DLL/CLL, Reverse, Floyd Cycle, Merge, Add, Intersect, Flatten"],
            ["10", "Triage Formula & ETA", "LinkedStack, Infix→Postfix/Prefix, Eval, Brackets, MinStack"],
            ["11", "Spike Forecaster", "Monotonic Stack NGE/NSE, LinkedQueue, Queue/Stack adapters"],
            ["12", "Command Hierarchy", "Binary Tree In/Pre/Post/Level traversals, height, leaves"],
            ["13", "Zone Registry Tree", "BST insert/search/delete, Top/Right View, BST validation"],
            ["14", "Balanced Shelter Index", "AVL rotations (LL/RR/LR/RL) & Red-Black Tree fixup"],
            ["15", "Priority Rescue Dispatch", "Min-Heap, Max-Heap, Heap Sort, Priority Queue dispatch"],
          ],
          [10, 32, 58]
        ),

        // CHAPTER 5
        h1("5. IMPLEMENTATION"),
        h2("5.1 Constants, Types, and Nested Structures"),
        p(
          "The application begins with #include<bits/stdc++.h> and using namespace std;. Fixed limits (MAX_ARR = 20, GRID_SIZE = 4, HASH_SIZE = 11, STK_CAP = 15, Q_CAP = 8) govern static structures, while GeoLocation is nested inside Incident to bind spatial coordinates to every emergency."
        ),
        codeBlock([
          "struct GeoLocation { int x; int y; string sector; };",
          "struct Incident {",
          "    int id; string type; int severity; int affected;",
          "    string status; GeoLocation loc;",
          "};",
        ]),
        h2("5.2 Zone Arrays, Risk Matrices, and SOS Pattern Scanner"),
        p(
          "Zone severity monitoring computes floating-point averages using static_cast<double>(sum) / gZoneCount. The 2D risk grid combines 4x4 Flood and Fire layers, identifying Row 2 (combined score 27) as the highest-risk corridor. The SOS scanner converts messages to uppercase, reverses text, builds a 26-letter frequency histogram, tokenizes words via stringstream, and flags CRITICAL status when 3+ keywords (SOS, FIRE, FLOOD, TRAPPED, MEDICAL, URGENT, RESCUE) match."
        ),
        h2("5.3 Dispatch Undo Stack, Circular Ambulance Bay, and STL Dashboard"),
        p(
          "ArrayStack maintains LIFO dispatch undo actions, while CircularQueue uses modulo indexing rearIdx = (rearIdx + 1) % Q_CAP to rotate ambulances without shifting elements. The STL dashboard aggregates incident counts in a map<string,int>, unique sectors in a set<string>, and priority alerts in a double-ended deque<string>."
        ),
        h2("5.4 Hash Table, Sliding Windows, Two-Pointer, and Kadane’s Surge"),
        p(
          "IncidentHashTable hashes incident IDs modulo 11 using Separate Chaining (bucket vectors) and Linear Probing. Fixed Sliding Window finds the peak 3-hour casualty sum (103 across Hours 6–8), Variable Sliding Window finds the shortest span reaching a target threshold, Two-Pointer matches sorted truck capacities (e.g., 10 + 80 = 90), and Kadane’s Algorithm finds the maximum contiguous distress surge (+45 across Hours 0–8)."
        ),
        h2("5.5 Linked Lists and Pointer Algorithms"),
        p(
          "SLL, DLL, and CLL structures model incident logs, two-way evacuation checkpoints, and round-robin patrol teams. Module 9 implements iterative 3-pointer reversal, Floyd’s cycle detection with exact loop-length counting, sorted list merging, reverse-digit addition, two-pointer intersection detection, and recursive child-list flattening."
        ),
        h2("5.6 Triage Evaluator, MinStack, and Monotonic Spike Forecaster"),
        p(
          "LinkedStack evaluates single-digit Postfix expressions converted from Infix (and Prefix via reversed-bracket conversion). MinStack tracks the fastest ambulance ETA (6 mins) in O(1) time. The Monotonic Stack computes Next Greater Element (NGE) and Next Smaller Element (NSE) across hourly readings {5, 3, 8, 6, 9, 4, 7} in a single O(n) pass."
        ),
        h2("5.7 Command Binary Tree, Zone BST, AVL, and Red-Black Trees"),
        p(
          "The Command Binary Tree models HQ → NorthHub/SouthHub → Alpha/Bravo/Charlie/Delta. Zone Registry BST supports insertion, 0/1/2-child deletion, Top View (horizontal distance map + BFS), Right View, and min/max range validation. AVL Tree maintains |BF| <= 1 via LL, RR, LR, and RL rotations, while RBTree enforces red-black coloring and re-balancing fixups."
        ),
        h2("5.8 Heaps, Priority Rescue Dispatch, and Heap Sort"),
        p(
          "Min-Heap tracks fastest ambulance ETAs ({4, 7, 9, 18, 12, 25}) and converts to Max-Heap in O(n) bottom-up time. Heap Sort orders ETAs in O(n log n) in-place. The Priority Queue ranks active incidents by severity * 10 + min(affected, 100), dispatching #101 Uppal (score 190) first."
        ),
        h2("5.9 Complexity Benchmark and Input Validation"),
        p(
          "readInt() guards all menu inputs against non-integer tokens and out-of-range values. Option 5 displays Best (Ω), Average (Θ), Worst (O), and Space complexities and benchmarks 200 lookups over N = 5,000 elements using std::chrono::high_resolution_clock."
        ),

        // CHAPTER 6
        h1("6. TESTING AND RESULTS"),
        h2("6.1 Testing Approach and Verified Test Cases"),
        p(
          "The compiled binary rescue_command.exe was compiled with g++ -std=c++17 -O2 -static -Wall -Wextra (0 errors, 0 warnings) and verified end-to-end across all 15 menu options in an automated execution run (exit code 0)."
        ),
        makeTable(
          ["Test Case", "Operation / Input", "Observed Output"],
          [
            ["1D Array Stats", "Option 1 → 5", "Min: 3 | Max: 10 | Avg: 6.50"],
            ["2D Hotspot Grid", "Option 2 → 6", "Highest-Risk Corridor: Row 2 (Score 27) | Safe Cells: 3"],
            ["SOS Scanner", "Option 3 (sample SOS)", "5 keywords matched → Threat Level: CRITICAL"],
            ["Critical Filter", "Option 4 → 4", "Lists #101, #102, #103, #106 (4 critical incidents)"],
            ["Live Benchmark", "Option 5", "200 lookups over N=5000: Linear 293 us vs Hash lookup"],
            ["Fixed Window", "Option 8 → 3 (k=3)", "Peak 3-hr casualties = 103 (Hours 6 to 8)"],
            ["Two-Pointer", "Option 8 → 5 (sum=90)", "Pair matched: Truck(10) + Truck(80) = 90"],
            ["Kadane’s Surge", "Option 8 → 6", "Max Distress Surge = +45 (Hours 0 to 8)"],
            ["Floyd’s Cycle", "Option 9 → 3", "Cycle detected! Length = 3 nodes"],
            ["Route Junction", "Option 9 → 6", "Shared Route Junction: Node 99; Flattened list printed"],
            ["Expr Evaluator", "Option 10 ((5+3)*2)", "Postfix: 53+2*, Prefix: *+532, Result: 16, BALANCED"],
            ["Monotonic NGE", "Option 11", "NGE: 8 8 9 9 -1 7 -1"],
            ["BST Top/Right", "Option 13 → 4, 5", "Top View: 20 30 50 70 80 | Valid: YES"],
            ["AVL & RB Trees", "Option 14", "AVL Height=3; RB: 10[B] 20[B] 25[R] 30[B] 40[R] 50[B]"],
            ["Priority Dispatch", "Option 15", "[1] Score 190 #101 Uppal, [2] 175 #106 Medchal, [3] 165 #102 Bhongir"],
          ],
          [22, 26, 52]
        ),
        h2("6.2 Observed Implementation Features"),
        bullet("All 15 operational modules execute deterministically with clean ASCII tables and prompts."),
        bullet("Static GCC C++17 compilation produces zero compiler warnings under -Wall -Wextra."),
        bullet("Self-balancing AVL and Red-Black trees preserve O(log n) height across dynamic shelter insertions."),
        h2("6.3 Result Summary"),
        p(
          "Every functional requirement and algorithmic module passed verification. The live benchmark and automated test pass confirm that hash indexing, monotonic stacks, balanced trees, and priority queues deliver predictable sub-millisecond performance."
        ),

        // CHAPTER 7
        h1("7. DISCUSSION"),
        p(
          "Choosing the right data structure directly shapes emergency response latency. While 1D arrays and linear scans are simple, their O(n) lookup cost scales poorly compared to O(1) Separate Chaining Hash Tables. Similarly, AVL Trees provide slightly faster lookups than Red-Black Trees due to stricter |BF| <= 1 height bounds, whereas Red-Black Trees require fewer rotations under heavy shelter insertions and deletions."
        ),
        p(
          "Using Monotonic Stacks reduces future severity-spike detection from O(n^2) nested loops to O(n) single-pass execution. Likewise, combining Min-Heaps for ambulance ETAs with Max-Priority Queues for casualty urgency ensures both speed and fairness during multi-zone disasters."
        ),

        // CHAPTER 8
        h1("8. CONCLUSION"),
        p(
          "The Smart Emergency Rescue and Disaster Response Management System successfully bridges core C++ programming and Advanced Data Structures into a cohesive, practical disaster-response command center. Across 1,399 lines of clean C++17 code, the project demonstrates arrays, matrices, strings, structures, STL containers, hashing, sliding windows, two-pointer scans, Kadane’s algorithm, linked list pointer algorithms, stacks, monotonic stacks, circular/linked queues, binary trees, BSTs, AVL trees, Red-Black trees, heaps, heap sort, and priority queues—verified with zero compiler warnings and complete end-to-end testing."
        ),

        // CHAPTER 9
        h1("9. RECOMMENDATIONS AND FUTURE ENHANCEMENTS"),
        bullet("Integrate Dijkstra’s and A* shortest-path graph algorithms on real road networks for GPS-guided ambulance routing."),
        bullet("Add SQLite or CSV file persistence so incident logs, shelter capacities, and dispatch audits survive restarts."),
        bullet("Expose a lightweight C++ HTTP/WebSocket API to power a live browser-based GIS disaster map."),
        bullet("Incorporate automated unit tests using GoogleTest or Catch2 for regression verification."),
        bullet("Apply machine learning severity classification on incoming multilingual SOS messages."),

        // CHAPTER 10
        h1("10. REFERENCES"),
        p("1. Michael T. Goodrich, Roberto Tamassia, David M. Mount, \"Data Structures and Algorithms in C++\", 2nd Edition, Wiley, 2011."),
        p("2. Thomas H. Cormen, Charles E. Leiserson, Ronald L. Rivest, Clifford Stein, \"Introduction to Algorithms\", 3rd Edition, MIT Press, 2022."),
        p("3. Paul Deitel, Harvey Deitel, \"C++ How to Program\", 10th Edition, Pearson, 2023."),
        p("4. Nicolai M. Josuttis, \"The C++ Standard Library: A Tutorial and Reference\", 2nd Edition, Addison-Wesley."),
        p("5. Steven Halim, Felix Halim, \"Competitive Programming 3\"."),
        p("6. C++ Reference Documentation — https://en.cppreference.com/"),
        p("7. GeeksforGeeks Data Structures Tutorial — https://www.geeksforgeeks.org/data-structures/"),
        p("8. Project Source Code: main.cpp and rescue_command.exe (Smart_Emergency_Rescue_System workspace)."),
        p("9. Project Presentation: presentation/Smart_Emergency_Rescue_12_Slides.pptx."),
      ],
    },
  ],
});

Packer.toBuffer(doc).then((buf) => {
  fs.writeFileSync(OUT_DOCX, buf);
  console.log("DOCX_GENERATED:", OUT_DOCX);
});
