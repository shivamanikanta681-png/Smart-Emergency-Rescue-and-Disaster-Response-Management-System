#include<bits/stdc++.h>
using namespace std;

/*
 * =========================================================================
 *   SMART EMERGENCY RESCUE & DISASTER RESPONSE MANAGEMENT SYSTEM
 * =========================================================================
 *   Institution : Aurora Higher Education & Research Academy
 *   Domain      : Real-Time Disaster Triage, Routing & Resource Dispatch
 *   Team        : 1. Vishal  |  2. Trishank  |  3. Shiva Manikanta
 * =========================================================================
 */

// ==================== SYSTEM CONSTANTS & CONFIGURATION =====================
const int MAX_ARR   = 20;
const int GRID_SIZE = 4;
const int HASH_SIZE = 11;
const int STK_CAP   = 15;
const int Q_CAP     = 8;

// ==================== INCIDENT & LOCATION STRUCTURES =====================
struct GeoLocation {
    int x;
    int y;
    string sector;
};

struct Incident {
    int id;
    string type;        // FLOOD, FIRE, MEDICAL, LANDSLIDE, POWER
    int severity;       // 1 (Low) to 10 (Critical)
    int affected;       // Number of people impacted
    string status;      // ACTIVE, DISPATCHED, RESOLVED
    GeoLocation loc;    // Nested structure
};

struct RescueUnit {
    int unitId;
    string callSign;
    int etaMinutes;
    int capacity;
};

// Global Sample State (Pre-loaded with regional disaster scenarios)
vector<Incident> gIncidents;
int gZoneSeverity[MAX_ARR] = {7, 9, 4, 8, 6, 10, 5, 3};
int gZoneCount = 8;
int gHourlyCasualties[10] = {12, 18, 25, 40, 32, 15, 28, 45, 30, 14};
int gSurgeDelta[10] = {4, -2, 7, 15, -6, 10, 12, -3, 8, -5};
int gTruckCap[8] = {10, 20, 30, 40, 50, 60, 70, 80};
int gNextId = 107;

// ========================== UTILITY & I/O HELPERS ========================
void printLine(char ch = '=', int len = 72) {
    cout << string(len, ch) << "\n";
}

void printBanner(const string& title) {
    cout << "\n";
    printLine('=');
    cout << "  " << title << "\n";
    printLine('-');
}

int readInt(const string& prompt, int lo = INT_MIN, int hi = INT_MAX) {
    int val;
    while (true) {
        cout << prompt;
        if (cin >> val && val >= lo && val <= hi) {
            cin.ignore(numeric_limits<streamsize>::max(), '\n');
            return val;
        }
        cin.clear();
        cin.ignore(numeric_limits<streamsize>::max(), '\n');
        cout << "  [!] Invalid input. Enter an integer";
        if (lo != INT_MIN && hi != INT_MAX) cout << " (" << lo << "-" << hi << ")";
        cout << ".\n";
    }
}

string readLineText(const string& prompt) {
    string s;
    cout << prompt;
    getline(cin, s);
    return s;
}

string toUpperStr(string s) {
    for (char& c : s) c = static_cast<char>(toupper(static_cast<unsigned char>(c)));
    return s;
}

void pauseScreen() {
    cout << "\nPress Enter to continue...";
    string dummy;
    getline(cin, dummy);
}

void printIncidentRow(const Incident& inc) {
    cout << "  #" << left << setw(5) << inc.id
         << setw(11) << inc.type
         << "Sev:" << setw(4) << inc.severity
         << "People:" << setw(6) << inc.affected
         << setw(12) << inc.status
         << inc.loc.sector << " (" << inc.loc.x << "," << inc.loc.y << ")\n";
}

void initSampleData() {
    gIncidents = {
        {101, "FLOOD",     9, 140, "ACTIVE",     {2, 3, "Uppal"}},
        {102, "FIRE",     10,  65, "DISPATCHED", {5, 1, "Bhongir"}},
        {103, "LANDSLIDE", 8,  48, "ACTIVE",     {4, 4, "Ghatkesar"}},
        {104, "MEDICAL",   7,  22, "ACTIVE",     {1, 2, "LB_Nagar"}},
        {105, "POWER",     5, 310, "RESOLVED",   {3, 0, "Secunderabad"}},
        {106, "FLOOD",     8,  95, "DISPATCHED", {6, 2, "Medchal"}}
    };
}

// ==================== ZONE SEVERITY MONITOR (1D ARRAYS) ==================
void display1DArray(const int arr[], int n) {
    cout << "  Zone Severity [0.." << n - 1 << "]: ";
    for (int i = 0; i < n; i++) cout << arr[i] << " ";
    cout << "\n";
}
int linearSearch1D(const int arr[], int n, int target) {
    for (int i = 0; i < n; i++) if (arr[i] == target) return i;
    return -1;
}
void sort1DArray(int arr[], int n) {
    for (int i = 0; i < n - 1; i++)
        for (int j = 0; j < n - i - 1; j++)
            if (arr[j] > arr[j + 1]) swap(arr[j], arr[j + 1]);
}

void module1DArrays() {
    int ch;
    do {
        printBanner("ZONE SEVERITY MONITOR");
        display1DArray(gZoneSeverity, gZoneCount);
        cout << "  1. Search Severity    2. Sort Ascending    3. Insert Reading\n"
             << "  4. Delete at Index    5. Stats (Min/Max/Avg)  0. Back\n";
        ch = readInt("  Choice: ", 0, 5);
        if (ch == 1) {
            int t = readInt("  Severity to search (1-10): ", 1, 10);
            int idx = linearSearch1D(gZoneSeverity, gZoneCount, t);
            if (idx >= 0) cout << "  [+] Found severity " << t << " at index " << idx << ".\n";
            else cout << "  [-] Not found.\n";
        } else if (ch == 2) {
            sort1DArray(gZoneSeverity, gZoneCount);
            cout << "  [+] Sorted ascending.\n";
            display1DArray(gZoneSeverity, gZoneCount);
        } else if (ch == 3) {
            if (gZoneCount >= MAX_ARR) cout << "  [!] Array full.\n";
            else {
                int val = readInt("  New severity (1-10): ", 1, 10);
                int pos = readInt("  Insert index (0-" + to_string(gZoneCount) + "): ", 0, gZoneCount);
                for (int i = gZoneCount; i > pos; i--) gZoneSeverity[i] = gZoneSeverity[i - 1];
                gZoneSeverity[pos] = val;
                gZoneCount++;
                cout << "  [+] Inserted.\n";
            }
        } else if (ch == 4) {
            if (gZoneCount <= 0) cout << "  [!] Array empty.\n";
            else {
                int pos = readInt("  Delete index (0-" + to_string(gZoneCount - 1) + "): ", 0, gZoneCount - 1);
                for (int i = pos; i < gZoneCount - 1; i++) gZoneSeverity[i] = gZoneSeverity[i + 1];
                gZoneCount--;
                cout << "  [+] Deleted.\n";
            }
        } else if (ch == 5 && gZoneCount > 0) {
            int mn = gZoneSeverity[0], mx = gZoneSeverity[0], sum = 0;
            for (int i = 0; i < gZoneCount; i++) {
                mn = min(mn, gZoneSeverity[i]);
                mx = max(mx, gZoneSeverity[i]);
                sum += gZoneSeverity[i];
            }
            // Floating-point average conversion
            double avg = static_cast<double>(sum) / gZoneCount;
            cout << fixed << setprecision(2)
                 << "  Min: " << mn << "  |  Max: " << mx << "  |  Avg: " << avg << "\n";
        }
    } while (ch != 0);
}

// ==================== DISASTER RISK GRID (2D MATRIX) =====================
void printMatrix(const string& label, int m[GRID_SIZE][GRID_SIZE]) {
    cout << "  " << label << ":\n";
    for (int i = 0; i < GRID_SIZE; i++) {
        cout << "    ";
        for (int j = 0; j < GRID_SIZE; j++) cout << setw(5) << m[i][j];
        cout << "\n";
    }
}

void module2DArrays() {
    int flood[GRID_SIZE][GRID_SIZE] = {{2,5,1,0},{4,8,3,2},{1,6,7,3},{0,2,4,1}};
    int fire[GRID_SIZE][GRID_SIZE]  = {{1,0,3,2},{2,1,4,0},{0,3,2,5},{3,1,0,2}};
    int res[GRID_SIZE][GRID_SIZE], ch;
    do {
        printBanner("DISASTER RISK GRID & HOTSPOT MATRIX");
        cout << "  1. View Flood & Fire Grids     2. Combined Risk (Add)\n"
             << "  3. Risk Difference (Subtract)  4. Weighted Impact (Multiply)\n"
             << "  5. Transpose Flood Grid        6. Hotspot Row/Col Analysis   0. Back\n";
        ch = readInt("  Choice: ", 0, 6);
        if (ch == 1) {
            printMatrix("Flood Risk Layer", flood);
            printMatrix("Fire Risk Layer", fire);
        } else if (ch == 2) {
            for (int i = 0; i < GRID_SIZE; i++)
                for (int j = 0; j < GRID_SIZE; j++)
                    res[i][j] = flood[i][j] + fire[i][j];
            printMatrix("Combined Risk (Flood + Fire)", res);
        } else if (ch == 3) {
            for (int i = 0; i < GRID_SIZE; i++)
                for (int j = 0; j < GRID_SIZE; j++)
                    res[i][j] = flood[i][j] - fire[i][j];
            printMatrix("Risk Delta (Flood - Fire)", res);
        } else if (ch == 4) {
            for (int i = 0; i < GRID_SIZE; i++)
                for (int j = 0; j < GRID_SIZE; j++) {
                    res[i][j] = 0;
                    for (int k = 0; k < GRID_SIZE; k++)
                        res[i][j] += flood[i][k] * fire[k][j];
                }
            printMatrix("Matrix Product (Flood x Fire)", res);
        } else if (ch == 5) {
            for (int i = 0; i < GRID_SIZE; i++)
                for (int j = 0; j < GRID_SIZE; j++)
                    res[j][i] = flood[i][j];
            printMatrix("Transpose of Flood Grid", res);
        } else if (ch == 6) {
            int safe = 0, bestRow = 0, bestSum = -1;
            for (int i = 0; i < GRID_SIZE; i++) {
                int rSum = 0;
                for (int j = 0; j < GRID_SIZE; j++) {
                    int combined = flood[i][j] + fire[i][j];
                    rSum += combined;
                    if (combined <= 2) safe++;
                }
                cout << "  Row " << i << " total risk: " << rSum << "\n";
                if (rSum > bestSum) { bestSum = rSum; bestRow = i; }
            }
            cout << "  [!] Highest-Risk Corridor: Row " << bestRow
                 << " (Score " << bestSum << ") | Safe Cells (<=2): " << safe << "\n";
        }
    } while (ch != 0);
}

// ==================== SOS MESSAGE ANALYZER (STRINGS) =====================
bool patternMatchNaive(const string& text, const string& pat) {
    if (pat.empty() || pat.size() > text.size()) return false;
    for (size_t i = 0; i <= text.size() - pat.size(); i++) {
        size_t j = 0;
        while (j < pat.size() && text[i + j] == pat[j]) j++;
        if (j == pat.size()) return true;
    }
    return false;
}

void moduleStrings() {
    printBanner("SOS MESSAGE ANALYZER & THREAT SCANNER");
    string msg = readLineText("  Enter SOS message (Enter for sample): ");
    if (msg.empty()) msg = "SOS URGENT FLOOD TRAPPED NEAR UPPAL BRIDGE NEED MEDICAL";
    string up = toUpperStr(msg);

    // Reversal
    string rev = up;
    for (size_t i = 0, j = rev.size() - 1; i < j; i++, j--) swap(rev[i], rev[j]);

    // Character frequency
    int freq[26] = {0};
    for (char c : up) {
        if (c >= 'A' && c <= 'Z') freq[c - 'A']++;
    }
    char topChar = 'A';
    for (int i = 1; i < 26; i++) {
        if (freq[i] > freq[topChar - 'A']) topChar = static_cast<char>('A' + i);
    }

    // Word tokenization
    stringstream ss(up);
    string word;
    vector<string> tokens;
    while (ss >> word) tokens.push_back(word);

    // Pattern matching for emergency keywords
    vector<string> keywords = {"SOS", "FIRE", "FLOOD", "TRAPPED", "MEDICAL", "URGENT", "RESCUE"};
    cout << "\n  Original   : " << up << "\n"
         << "  Reversed   : " << rev << "\n"
         << "  Word Count : " << tokens.size()
         << "  |  Top Letter: '" << topChar << "' (" << freq[topChar - 'A'] << "x)\n"
         << "  Tokens     : ";
    for (const string& t : tokens) cout << "[" << t << "] ";
    cout << "\n  Keywords Detected: ";
    int found = 0;
    for (const string& kw : keywords) {
        if (patternMatchNaive(up, kw)) { cout << kw << " "; found++; }
    }
    if (found == 0) cout << "None";
    cout << "\n  Threat Level: " << (found >= 3 ? "CRITICAL" : (found >= 1 ? "ELEVATED" : "ROUTINE")) << "\n";
    pauseScreen();
}

// ==================== INCIDENT REGISTRY (STRUCTURES) =====================
void moduleStructs() {
    int ch;
    do {
        printBanner("INCIDENT REGISTRY & STATUS TRACKER");
        cout << "  1. List All Incidents   2. Register New Incident\n"
             << "  3. Update Status        4. Filter Critical (Sev >= 8)   0. Back\n";
        ch = readInt("  Choice: ", 0, 4);
        if (ch == 1) {
            for (const auto& inc : gIncidents) printIncidentRow(inc);
        } else if (ch == 2) {
            Incident inc;
            inc.id = gNextId++;
            inc.type = toUpperStr(readLineText("  Type (FLOOD/FIRE/MEDICAL/LANDSLIDE): "));
            inc.severity = readInt("  Severity (1-10): ", 1, 10);
            inc.affected = readInt("  People affected: ", 1, 100000);
            inc.status = "ACTIVE";
            inc.loc.sector = readLineText("  Sector name: ");
            inc.loc.x = readInt("  Grid X (0-9): ", 0, 9);
            inc.loc.y = readInt("  Grid Y (0-9): ", 0, 9);
            gIncidents.push_back(inc);
            cout << "  [+] Registered Incident #" << inc.id << ".\n";
        } else if (ch == 3) {
            int id = readInt("  Incident ID: ", 1, 99999);
            bool ok = false;
            for (auto& inc : gIncidents) {
                if (inc.id == id) {
                    inc.status = toUpperStr(readLineText("  New status (ACTIVE/DISPATCHED/RESOLVED): "));
                    ok = true;
                    cout << "  [+] Status updated.\n";
                    break;
                }
            }
            if (!ok) cout << "  [-] Incident ID not found.\n";
        } else if (ch == 4) {
            int cnt = 0;
            for (const auto& inc : gIncidents) {
                if (inc.severity >= 8) { printIncidentRow(inc); cnt++; }
            }
            cout << "  Total critical incidents: " << cnt << "\n";
        }
    } while (ch != 0);
}

// ==================== DISPATCH UNDO & AMBULANCE BAY QUEUE ================
class ArrayStack {
    string data[STK_CAP];
    int topIdx = -1;
public:
    bool isEmpty() const { return topIdx == -1; }
    bool isFull() const  { return topIdx == STK_CAP - 1; }
    void push(const string& x) { if (isFull()) cout << "  [!] Stack Overflow\n"; else data[++topIdx] = x; }
    string pop() { return isEmpty() ? "" : data[topIdx--]; }
    string peek() const { return isEmpty() ? "(empty)" : data[topIdx]; }
    void display() const {
        cout << "  Undo Stack (top->bottom): ";
        if (isEmpty()) { cout << "(empty)\n"; return; }
        for (int i = topIdx; i >= 0; i--) cout << "[" << data[i] << "] ";
        cout << "\n";
    }
};
class CircularQueue {
    string arr[Q_CAP];
    int frontIdx = 0, rearIdx = -1, cnt = 0;
public:
    bool isEmpty() const { return cnt == 0; }
    bool isFull() const  { return cnt == Q_CAP; }
    void enqueue(const string& unit) {
        if (isFull()) { cout << "  [!] Ambulance Bay Full\n"; return; }
        rearIdx = (rearIdx + 1) % Q_CAP; arr[rearIdx] = unit; cnt++;
    }
    string dequeue() {
        if (isEmpty()) return "";
        string val = arr[frontIdx]; frontIdx = (frontIdx + 1) % Q_CAP; cnt--; return val;
    }
    void display() const {
        cout << "  Circular Bay Queue: ";
        if (isEmpty()) { cout << "(empty)\n"; return; }
        for (int i = 0; i < cnt; i++) cout << "[" << arr[(frontIdx + i) % Q_CAP] << "] ";
        cout << "\n";
    }
};

void moduleArrayStackQueue() {
    static ArrayStack undoLog;
    static CircularQueue bay;
    static bool seeded = false;
    if (!seeded) {
        undoLog.push("ALERT_#101");
        undoLog.push("DISPATCH_#102");
        bay.enqueue("AMB-01");
        bay.enqueue("AMB-02");
        bay.enqueue("RESCUE-03");
        seeded = true;
    }
    int ch;
    do {
        printBanner("DISPATCH UNDO LOG & AMBULANCE BAY QUEUE");
        undoLog.display();
        bay.display();
        cout << "  1. Push Dispatch Action   2. Undo Last Action (Pop)\n"
             << "  3. Ambulance Check-In     4. Dispatch Ambulance (Dequeue)   0. Back\n";
        ch = readInt("  Choice: ", 0, 4);
        if (ch == 1) undoLog.push(readLineText("  Action code: "));
        else if (ch == 2) {
            string p = undoLog.pop();
            cout << (p.empty() ? "  [!] Stack underflow.\n" : "  [+] Undid: " + p + "\n");
        } else if (ch == 3) bay.enqueue(readLineText("  Unit call sign: "));
        else if (ch == 4) {
            string d = bay.dequeue();
            cout << (d.empty() ? "  [!] Bay empty.\n" : "  [+] Dispatched: " + d + "\n");
        }
    } while (ch != 0);
}

// ==================== COMMAND ANALYTICS SUMMARY (STL) ====================
void moduleSTL() {
    printBanner("COMMAND ANALYTICS & LIVE ALERT TICKER");
    map<string, int> typeCount;
    set<string> uniqueSectors;
    deque<string> ticker;
    vector<pair<int, string>> ranked;
    stack<int> criticalIds;
    queue<int> resolvedIds;

    for (auto it = gIncidents.begin(); it != gIncidents.end(); ++it) {
        typeCount[it->type]++;
        uniqueSectors.insert(it->loc.sector);
        ranked.push_back({it->severity, "#" + to_string(it->id) + "-" + it->loc.sector});
        if (it->severity >= 8) {
            ticker.push_front("HIGH:" + it->type);
            criticalIds.push(it->id);
        } else {
            ticker.push_back("INFO:" + it->type);
        }
        if (it->status == "RESOLVED") resolvedIds.push(it->id);
    }

    sort(ranked.rbegin(), ranked.rend());
    cout << "  Map (Incidents by Type):\n";
    for (const auto& kv : typeCount) cout << "    " << left << setw(12) << kv.first << ": " << kv.second << "\n";

    cout << "  Set (Unique Affected Sectors): ";
    for (const string& s : uniqueSectors) cout << s << " ";

    cout << "\n  Deque (Live Alert Ticker): ";
    for (const string& t : ticker) cout << "[" << t << "] ";

    cout << "\n  Vector<pair> (Top Severity): ";
    for (size_t i = 0; i < min<size_t>(4, ranked.size()); i++)
        cout << ranked[i].second << "(Sev " << ranked[i].first << ") ";

    cout << "\n  STL Stack Top Critical ID: "
         << (criticalIds.empty() ? -1 : criticalIds.top())
         << "  |  STL Queue Resolved Count: " << resolvedIds.size() << "\n";
    pauseScreen();
}

// ==================== FAST INCIDENT LOOKUP & SURGE ANALYTICS =============
class IncidentHashTable {
    vector<Incident> table[HASH_SIZE];  // Separate Chaining
    int openTable[HASH_SIZE];           // Open Addressing (Linear Probing demo)
public:
    IncidentHashTable() { fill(openTable, openTable + HASH_SIZE, -1); }
    int hashFn(int key) const { return (key % HASH_SIZE + HASH_SIZE) % HASH_SIZE; }

    void insertChain(const Incident& inc) {
        int b = hashFn(inc.id);
        for (auto& x : table[b]) {
            if (x.id == inc.id) { x = inc; return; }
        }
        table[b].push_back(inc);
    }
    Incident* searchChain(int id) {
        int b = hashFn(id);
        for (auto& x : table[b]) {
            if (x.id == id) return &x;
        }
        return nullptr;
    }
    bool removeChain(int id) {
        int b = hashFn(id);
        for (auto it = table[b].begin(); it != table[b].end(); ++it) {
            if (it->id == id) { table[b].erase(it); return true; }
        }
        return false;
    }
    void insertOpenAddress(int id) {
        int idx = hashFn(id);
        for (int step = 0; step < HASH_SIZE; step++) {
            int probe = (idx + step) % HASH_SIZE;
            if (openTable[probe] == -1 || openTable[probe] == id) {
                openTable[probe] = id;
                return;
            }
        }
    }
    void display() const {
        cout << "  Separate Chaining Buckets:\n";
        for (int i = 0; i < HASH_SIZE; i++) {
            if (!table[i].empty()) {
                cout << "    [" << setw(2) << i << "]: ";
                for (const auto& x : table[i]) cout << "#" << x.id << "(" << x.loc.sector << ") -> ";
                cout << "NULL\n";
            }
        }
        cout << "  Open Addressing (Linear Probing): ";
        for (int i = 0; i < HASH_SIZE; i++) {
            if (openTable[i] == -1) cout << "[__] ";
            else cout << "[" << openTable[i] << "] ";
        }
        cout << "\n";
    }
};

void moduleHashingAndWindow() {
    IncidentHashTable ht;
    for (const auto& inc : gIncidents) {
        ht.insertChain(inc);
        ht.insertOpenAddress(inc.id);
    }
    int ch;
    do {
        printBanner("FAST INCIDENT INDEX & SURGE ANALYTICS");
        cout << "  1. View Hash Tables (Chaining & Open Addr)  2. Search ID O(1)\n"
             << "  3. Fixed Sliding Window (Peak k-hour)       4. Variable Window (Min Hours)\n"
             << "  5. Two-Pointer Resource Matcher             6. Kadane Max Surge   0. Back\n";
        ch = readInt("  Choice: ", 0, 6);
        if (ch == 1) ht.display();
        else if (ch == 2) {
            int id = readInt("  Incident ID to search: ", 1, 99999);
            Incident* res = ht.searchChain(id);
            if (res) { cout << "  [+] Found in O(1) avg:\n"; printIncidentRow(*res); }
            else cout << "  [-] Not found in hash table.\n";
        } else if (ch == 3) {
            int k = readInt("  Window size k (1-10): ", 1, 10);
            int cur = 0, best = 0, bestStart = 0;
            for (int i = 0; i < 10; i++) {
                cur += gHourlyCasualties[i];
                if (i >= k) cur -= gHourlyCasualties[i - k];
                if (i >= k - 1 && (i == k - 1 || cur > best)) {
                    best = cur;
                    bestStart = i - k + 1;
                }
            }
            cout << "  [+] Peak " << k << "-hr casualties = " << best
                 << " (Hours " << bestStart << " to " << bestStart + k - 1 << ")\n";
        } else if (ch == 4) {
            int target = readInt("  Target casualties threshold: ", 1, 500);
            int left = 0, sum = 0, minLen = INT_MAX;
            for (int right = 0; right < 10; right++) {
                sum += gHourlyCasualties[right];
                while (sum >= target) {
                    minLen = min(minLen, right - left + 1);
                    sum -= gHourlyCasualties[left++];
                }
            }
            if (minLen == INT_MAX) cout << "  [-] Threshold never reached.\n";
            else cout << "  [+] Shortest window reaching >=" << target << ": " << minLen << " hours.\n";
        } else if (ch == 5) {
            int target = readInt("  Exact combined truck capacity (e.g. 90): ", 10, 200);
            int l = 0, r = 7;
            bool hit = false;
            while (l < r) {
                int s = gTruckCap[l] + gTruckCap[r];
                if (s == target) {
                    cout << "  [+] Pair matched: Truck(" << gTruckCap[l]
                         << ") + Truck(" << gTruckCap[r] << ") = " << target << "\n";
                    hit = true; break;
                }
                if (s < target) l++; else r--;
            }
            if (!hit) cout << "  [-] No truck pair matches exact sum.\n";
        } else if (ch == 6) {
            int curSum = gSurgeDelta[0], maxSum = gSurgeDelta[0];
            int start = 0, end = 0, tempStart = 0;
            for (int i = 1; i < 10; i++) {
                if (gSurgeDelta[i] > curSum + gSurgeDelta[i]) {
                    curSum = gSurgeDelta[i]; tempStart = i;
                } else curSum += gSurgeDelta[i];
                if (curSum > maxSum) {
                    maxSum = curSum; start = tempStart; end = i;
                }
            }
            cout << "  [+] Kadane's Max Distress Surge = +" << maxSum
                 << " (Hours " << start << " to " << end << ")\n";
        }
    } while (ch != 0);
}

// ==================== EVACUATION & PATROL LINKED CHAINS ==================
struct SLLNode {
    int data; SLLNode *next = nullptr, *child = nullptr;
    SLLNode(int v) : data(v) {}
};
struct DLLNode {
    string cp; DLLNode *prev = nullptr, *next = nullptr;
    DLLNode(string s) : cp(move(s)) {}
};
struct CLLNode {
    string team; CLLNode *next = nullptr;
    CLLNode(string s) : team(move(s)) {}
};
SLLNode* insertSLLTail(SLLNode* head, int v) {
    SLLNode* n = new SLLNode(v);
    if (!head) return n;
    SLLNode* cur = head; while (cur->next) cur = cur->next;
    cur->next = n; return head;
}
void printSLL(SLLNode* head, const string& label) {
    cout << "  " << label << ": ";
    for (SLLNode* c = head; c; c = c->next) cout << c->data << " -> ";
    cout << "NULL\n";
}
SLLNode* reverseSLL(SLLNode* head) {
    SLLNode *prev = nullptr, *cur = head;
    while (cur) { SLLNode* nxt = cur->next; cur->next = prev; prev = cur; cur = nxt; }
    return prev;
}
int detectCycleLength(SLLNode* head) {
    SLLNode *slow = head, *fast = head;
    while (fast && fast->next) {
        slow = slow->next; fast = fast->next->next;
        if (slow == fast) {
            int len = 1;
            for (SLLNode* t = slow->next; t != slow; t = t->next) len++;
            return len;
        }
    }
    return 0;
}
SLLNode* mergeSortedSLL(SLLNode* a, SLLNode* b) {
    SLLNode dummy(0); SLLNode* tail = &dummy;
    while (a && b) {
        if (a->data <= b->data) { tail->next = a; a = a->next; }
        else { tail->next = b; b = b->next; }
        tail = tail->next;
    }
    tail->next = a ? a : b; return dummy.next;
}
SLLNode* addTwoNumberLists(SLLNode* a, SLLNode* b) {
    SLLNode dummy(0); SLLNode* tail = &dummy; int carry = 0;
    while (a || b || carry) {
        int sum = carry + (a ? a->data : 0) + (b ? b->data : 0);
        tail->next = new SLLNode(sum % 10); carry = sum / 10; tail = tail->next;
        if (a) a = a->next;
        if (b) b = b->next;
    }
    return dummy.next;
}
SLLNode* findIntersection(SLLNode* a, SLLNode* b) {
    SLLNode *p = a, *q = b;
    while (p != q) { p = p ? p->next : b; q = q ? q->next : a; }
    return p;
}
SLLNode* flattenList(SLLNode* head) {
    for (SLLNode* cur = head; cur; cur = cur->next) {
        if (cur->child) {
            SLLNode* nxt = cur->next;
            cur->next = flattenList(cur->child); cur->child = nullptr;
            SLLNode* tail = cur->next; while (tail->next) tail = tail->next;
            tail->next = nxt;
        }
    }
    return head;
}

void moduleLinkedLists() {
    int ch;
    do {
        printBanner("EVACUATION ROUTES & PATROL LINKED CHAINS");
        cout << "  1. Singly, Doubly & Circular Lists Demo   2. Reverse Active List\n"
             << "  3. Floyd Cycle Detection & Length         4. Merge Two Sorted Lists\n"
             << "  5. Add Two Numbers (Casualty Digits)      6. Intersection & Flatten   0. Back\n";
        ch = readInt("  Choice: ", 0, 6);
        if (ch == 1) {
            SLLNode* sll = nullptr;
            for (int v : {101, 102, 103, 104}) sll = insertSLLTail(sll, v);
            printSLL(sll, "Singly Linked List (Incidents)");

            DLLNode* d1 = new DLLNode("HQ");
            DLLNode* d2 = new DLLNode("Bridge");
            DLLNode* d3 = new DLLNode("Shelter");
            d1->next = d2; d2->prev = d1; d2->next = d3; d3->prev = d2;
            cout << "  Doubly (Forward) : ";
            for (DLLNode* p = d1; p; p = p->next) cout << p->cp << " <-> ";
            cout << "NULL\n  Doubly (Backward): ";
            for (DLLNode* p = d3; p; p = p->prev) cout << p->cp << " <-> ";
            cout << "NULL\n";

            CLLNode* c1 = new CLLNode("Alpha");
            CLLNode* c2 = new CLLNode("Bravo");
            CLLNode* c3 = new CLLNode("Charlie");
            c1->next = c2; c2->next = c3; c3->next = c1;
            cout << "  Circular Patrol (2 loops): ";
            CLLNode* cp = c1;
            for (int i = 0; i < 6; i++) { cout << cp->team << " -> "; cp = cp->next; }
            cout << "(loop)\n";
        } else if (ch == 2) {
            SLLNode* h = nullptr;
            for (int v : {101, 102, 103, 104, 105}) h = insertSLLTail(h, v);
            printSLL(h, "Before Reverse");
            h = reverseSLL(h);
            printSLL(h, "After Reverse ");
        } else if (ch == 3) {
            SLLNode* n1 = new SLLNode(1), *n2 = new SLLNode(2), *n3 = new SLLNode(3);
            SLLNode* n4 = new SLLNode(4), *n5 = new SLLNode(5);
            n1->next = n2; n2->next = n3; n3->next = n4; n4->next = n5; n5->next = n3;
            int len = detectCycleLength(n1);
            cout << "  [+] Floyd's Algorithm: Cycle detected! Length = " << len << " nodes.\n";
        } else if (ch == 4) {
            SLLNode* north = nullptr, *south = nullptr;
            for (int v : {2, 5, 8}) north = insertSLLTail(north, v);
            for (int v : {3, 6, 9, 10}) south = insertSLLTail(south, v);
            printSLL(north, "North Severity");
            printSLL(south, "South Severity");
            printSLL(mergeSortedSLL(north, south), "Merged Sorted ");
        } else if (ch == 5) {
            // 342 (stored reverse: 2->4->3) + 465 (5->6->4) = 807 (7->0->8)
            SLLNode* a = nullptr, *b = nullptr;
            for (int v : {2, 4, 3}) a = insertSLLTail(a, v);
            for (int v : {5, 6, 4}) b = insertSLLTail(b, v);
            printSLL(a, "Zone A (rev 342)");
            printSLL(b, "Zone B (rev 465)");
            printSLL(addTwoNumberLists(a, b), "Sum    (rev 807)");
        } else if (ch == 6) {
            SLLNode* shared = new SLLNode(99);
            shared->next = new SLLNode(100);
            SLLNode* r1 = new SLLNode(1); r1->next = new SLLNode(2); r1->next->next = shared;
            SLLNode* r2 = new SLLNode(7); r2->next = shared;
            SLLNode* inter = findIntersection(r1, r2);
            cout << "  [+] Shared Route Junction: Node " << (inter ? inter->data : -1) << "\n";

            SLLNode* fl = new SLLNode(10);
            fl->next = new SLLNode(20);
            fl->child = new SLLNode(15);
            fl->child->next = new SLLNode(18);
            printSLL(flattenList(fl), "Flattened Alert List");
        }
    } while (ch != 0);
}

// ==================== TRIAGE FORMULA ENGINE & ETA TRACKER ================
class LinkedStack {
    struct Node { int val; Node* next; Node(int v, Node* n) : val(v), next(n) {} };
    Node* head;
public:
    LinkedStack() : head(nullptr) {}
    bool empty() const { return head == nullptr; }
    void push(int v) { head = new Node(v, head); }
    int pop() {
        if (!head) return -1;
        int v = head->val; Node* t = head; head = head->next; delete t; return v;
    }
    int peek() const { return head ? head->val : -1; }
};

class MinStack {
    stack<int> st, mn;
public:
    void push(int x) {
        st.push(x);
        if (mn.empty() || x <= mn.top()) mn.push(x);
    }
    void pop() {
        if (st.empty()) return;
        if (st.top() == mn.top()) mn.pop();
        st.pop();
    }
    int getMin() const { return mn.empty() ? -1 : mn.top(); }
};

int precedence(char op) {
    if (op == '+' || op == '-') return 1;
    if (op == '*' || op == '/') return 2;
    if (op == '^') return 3;
    return 0;
}

string infixToPostfix(const string& exp) {
    stack<char> st;
    string out;
    for (char c : exp) {
        if (c == ' ') continue;
        if (isalnum(c)) out += c;
        else if (c == '(') st.push(c);
        else if (c == ')') {
            while (!st.empty() && st.top() != '(') { out += st.top(); st.pop(); }
            if (!st.empty()) st.pop();
        } else {
            while (!st.empty() && precedence(st.top()) >= precedence(c)) {
                out += st.top(); st.pop();
            }
            st.push(c);
        }
    }
    while (!st.empty()) { out += st.top(); st.pop(); }
    return out;
}

string infixToPrefix(string exp) {
    reverse(exp.begin(), exp.end());
    for (char& c : exp) {
        if (c == '(') c = ')';
        else if (c == ')') c = '(';
    }
    string post = infixToPostfix(exp);
    reverse(post.begin(), post.end());
    return post;
}

int evalPostfix(const string& post) {
    LinkedStack st;
    for (char c : post) {
        if (isdigit(c)) st.push(c - '0');
        else {
            int b = st.pop(), a = st.pop();
            if (c == '+') st.push(a + b);
            else if (c == '-') st.push(a - b);
            else if (c == '*') st.push(a * b);
            else if (c == '/') st.push(b ? a / b : 0);
        }
    }
    return st.peek();
}

bool isBalanced(const string& s) {
    stack<char> st;
    for (char c : s) {
        if (c == '(' || c == '{' || c == '[') st.push(c);
        else if (c == ')' || c == '}' || c == ']') {
            if (st.empty()) return false;
            char t = st.top(); st.pop();
            if ((c == ')' && t != '(') || (c == '}' && t != '{') || (c == ']' && t != '['))
                return false;
        }
    }
    return st.empty();
}

void moduleLinkedStackExpr() {
    printBanner("TRIAGE FORMULA EVALUATOR & FASTEST ETA TRACKER");
    string expr = readLineText("  Enter single-digit infix formula (Enter for '(5+3)*2'): ");
    if (expr.empty()) expr = "(5+3)*2";
    string post = infixToPostfix(expr);
    string pre  = infixToPrefix(expr);
    cout << "  Postfix : " << post << "\n"
         << "  Prefix  : " << pre << "\n"
         << "  Result  : " << evalPostfix(post) << "\n"
         << "  Brackets: " << (isBalanced(expr) ? "BALANCED" : "UNBALANCED") << "\n";

    MinStack ms;
    for (int eta : {14, 9, 22, 6, 11}) ms.push(eta);
    cout << "  MinStack ETA Tracker [14,9,22,6,11] -> Current Fastest ETA: " << ms.getMin() << " mins\n";
    ms.pop(); ms.pop();
    cout << "  After 2 pops -> Fastest ETA: " << ms.getMin() << " mins\n";
    pauseScreen();
}

// ==================== SEVERITY SPIKE FORECASTER & QUEUES =================
class LinkedQueue {
    struct Node { string msg; Node* next = nullptr; Node(string s) : msg(move(s)) {} };
    Node *head = nullptr, *tail = nullptr;
public:
    void enqueue(const string& s) {
        Node* n = new Node(s);
        if (!tail) head = tail = n; else { tail->next = n; tail = n; }
    }
    string dequeue() {
        if (!head) return "";
        string s = head->msg; Node* t = head; head = head->next;
        if (!head) tail = nullptr;
        delete t; return s;
    }
    bool empty() const { return !head; }
};
class QueueUsingStacks {
    stack<int> inSt, outSt;
public:
    void push(int x) { inSt.push(x); }
    int pop() {
        if (outSt.empty()) while (!inSt.empty()) { outSt.push(inSt.top()); inSt.pop(); }
        if (outSt.empty()) return -1;
        int v = outSt.top(); outSt.pop(); return v;
    }
};
class StackUsingQueues {
    queue<int> q;
public:
    void push(int x) {
        q.push(x);
        for (size_t i = 0; i + 1 < q.size(); i++) { q.push(q.front()); q.pop(); }
    }
    int pop() { if (q.empty()) return -1; int v = q.front(); q.pop(); return v; }
};

void moduleMonotonicAndAdapters() {
    printBanner("SEVERITY SPIKE FORECASTER & DISTRESS ROUTING");
    vector<int> readings = {5, 3, 8, 6, 9, 4, 7};
    int n = static_cast<int>(readings.size());
    vector<int> nge(n, -1), nse(n, -1);
    stack<int> stDec, stInc;

    for (int i = n - 1; i >= 0; i--) {
        while (!stDec.empty() && stDec.top() <= readings[i]) stDec.pop();
        if (!stDec.empty()) nge[i] = stDec.top();
        stDec.push(readings[i]);

        while (!stInc.empty() && stInc.top() >= readings[i]) stInc.pop();
        if (!stInc.empty()) nse[i] = stInc.top();
        stInc.push(readings[i]);
    }
    cout << "  Severity Readings : ";
    for (int v : readings) cout << setw(4) << v;
    cout << "\n  Next Greater (NGE): ";
    for (int v : nge) cout << setw(4) << v;
    cout << "\n  Next Smaller (NSE): ";
    for (int v : nse) cout << setw(4) << v;

    LinkedQueue lq;
    lq.enqueue("SOS-Uppal"); lq.enqueue("SOS-Bhongir");
    cout << "\n\n  Linked Queue Dispatch : " << lq.dequeue() << " -> " << lq.dequeue() << "\n";

    QueueUsingStacks qs;
    qs.push(10); qs.push(20); qs.push(30);
    cout << "  Queue via 2 Stacks    : " << qs.pop() << " " << qs.pop() << " " << qs.pop() << "\n";

    StackUsingQueues sq;
    sq.push(10); sq.push(20); sq.push(30);
    cout << "  Stack via Queue       : " << sq.pop() << " " << sq.pop() << " " << sq.pop() << "\n";
    pauseScreen();
}

// ==================== COMMAND HIERARCHY TREE =============================
struct BTNode {
    string name; BTNode *left = nullptr, *right = nullptr;
    BTNode(string s) : name(move(s)) {}
};
void btInorder(BTNode* r)   { if (!r) return; btInorder(r->left); cout << r->name << " "; btInorder(r->right); }
void btPreorder(BTNode* r)  { if (!r) return; cout << r->name << " "; btPreorder(r->left); btPreorder(r->right); }
void btPostorder(BTNode* r) { if (!r) return; btPostorder(r->left); btPostorder(r->right); cout << r->name << " "; }
int btHeight(BTNode* r)     { return r ? 1 + max(btHeight(r->left), btHeight(r->right)) : 0; }
int btCount(BTNode* r)      { return r ? 1 + btCount(r->left) + btCount(r->right) : 0; }
int btLeaves(BTNode* r)     { return !r ? 0 : (!r->left && !r->right ? 1 : btLeaves(r->left) + btLeaves(r->right)); }
void btLevelOrder(BTNode* r) {
    if (!r) return;
    queue<BTNode*> q; q.push(r);
    while (!q.empty()) {
        BTNode* cur = q.front(); q.pop(); cout << cur->name << " ";
        if (cur->left) q.push(cur->left);
        if (cur->right) q.push(cur->right);
    }
}

void moduleBinaryTree() {
    printBanner("EMERGENCY COMMAND HIERARCHY TREE");
    BTNode* root = new BTNode("HQ");
    root->left = new BTNode("NorthHub");
    root->right = new BTNode("SouthHub");
    root->left->left = new BTNode("Alpha");
    root->left->right = new BTNode("Bravo");
    root->right->left = new BTNode("Charlie");
    root->right->right = new BTNode("Delta");

    cout << "  Inorder    : "; btInorder(root);
    cout << "\n  Preorder   : "; btPreorder(root);
    cout << "\n  Postorder  : "; btPostorder(root);
    cout << "\n  Level-Order: "; btLevelOrder(root);
    cout << "\n\n  Height: " << btHeight(root)
         << "  |  Total Nodes: " << btCount(root)
         << "  |  Leaf Squads: " << btLeaves(root) << "\n";
    pauseScreen();
}

// ==================== ZONE REGISTRY SEARCH TREE ==========================
struct BSTNode {
    int key; BSTNode *left = nullptr, *right = nullptr;
    BSTNode(int k) : key(k) {}
};
BSTNode* bstInsert(BSTNode* r, int k) {
    if (!r) return new BSTNode(k);
    if (k < r->key) r->left = bstInsert(r->left, k);
    else if (k > r->key) r->right = bstInsert(r->right, k);
    return r;
}
BSTNode* bstMinNode(BSTNode* r) { while (r && r->left) r = r->left; return r; }
BSTNode* bstDelete(BSTNode* r, int k) {
    if (!r) return nullptr;
    if (k < r->key) r->left = bstDelete(r->left, k);
    else if (k > r->key) r->right = bstDelete(r->right, k);
    else {
        if (!r->left) { BSTNode* t = r->right; delete r; return t; }
        if (!r->right) { BSTNode* t = r->left; delete r; return t; }
        BSTNode* s = bstMinNode(r->right);
        r->key = s->key; r->right = bstDelete(r->right, s->key);
    }
    return r;
}
bool bstSearch(BSTNode* r, int k) {
    if (!r) return false;
    return r->key == k ? true : (k < r->key ? bstSearch(r->left, k) : bstSearch(r->right, k));
}
bool isValidBST(BSTNode* r, long lo = LONG_MIN, long hi = LONG_MAX) {
    if (!r) return true;
    return (r->key > lo && r->key < hi) && isValidBST(r->left, lo, r->key) && isValidBST(r->right, r->key, hi);
}
void bstInorder(BSTNode* r) { if (!r) return; bstInorder(r->left); cout << r->key << " "; bstInorder(r->right); }
void bstTopView(BSTNode* r) {
    if (!r) return;
    map<int, int> hdMap; queue<pair<BSTNode*, int>> q; q.push({r, 0});
    while (!q.empty()) {
        auto [node, hd] = q.front(); q.pop();
        if (!hdMap.count(hd)) hdMap[hd] = node->key;
        if (node->left) q.push({node->left, hd - 1});
        if (node->right) q.push({node->right, hd + 1});
    }
    for (const auto& kv : hdMap) cout << kv.second << " ";
}
void bstRightView(BSTNode* r) {
    if (!r) return;
    queue<BSTNode*> q; q.push(r);
    while (!q.empty()) {
        int sz = static_cast<int>(q.size());
        for (int i = 0; i < sz; i++) {
            BSTNode* cur = q.front(); q.pop();
            if (i == sz - 1) cout << cur->key << " ";
            if (cur->left) q.push(cur->left);
        if (cur->right) q.push(cur->right);
        }
    }
}

void moduleBST() {
    static BSTNode* root = nullptr;
    static bool seeded = false;
    if (!seeded) {
        for (int k : {50, 30, 70, 20, 40, 60, 80}) root = bstInsert(root, k);
        seeded = true;
    }
    int ch;
    do {
        printBanner("ZONE REGISTRY & VIEWPORT INSPECTOR");
        cout << "  Inorder: "; bstInorder(root); cout << "\n";
        cout << "  1. Insert Zone Code   2. Search Zone   3. Delete Zone\n"
             << "  4. Top & Right Views  5. Validate BST  0. Back\n";
        ch = readInt("  Choice: ", 0, 5);
        if (ch == 1) root = bstInsert(root, readInt("  Zone code: ", 1, 999));
        else if (ch == 2) {
            int k = readInt("  Search code: ", 1, 999);
            cout << (bstSearch(root, k) ? "  [+] Zone Found!\n" : "  [-] Zone Not Found.\n");
        } else if (ch == 3) {
            root = bstDelete(root, readInt("  Delete code: ", 1, 999));
            cout << "  [+] Delete completed.\n";
        } else if (ch == 4) {
            cout << "  Top View  : "; bstTopView(root);
            cout << "\n  Right View: "; bstRightView(root); cout << "\n";
        } else if (ch == 5) {
            cout << "  BST Valid : " << (isValidBST(root) ? "YES (Ordering Preserved)" : "NO") << "\n";
        }
    } while (ch != 0);
}

// ==================== BALANCED SHELTER INDEX (AVL & RED-BLACK) ===========
struct AVLNode {
    int key, h = 1; AVLNode *left = nullptr, *right = nullptr;
    AVLNode(int k) : key(k) {}
};
int avlH(AVLNode* n) { return n ? n->h : 0; }
int avlBF(AVLNode* n) { return n ? avlH(n->left) - avlH(n->right) : 0; }
AVLNode* avlRightRotate(AVLNode* y) {
    AVLNode *x = y->left, *t2 = x->right; x->right = y; y->left = t2;
    y->h = 1 + max(avlH(y->left), avlH(y->right));
    x->h = 1 + max(avlH(x->left), avlH(x->right)); return x;
}
AVLNode* avlLeftRotate(AVLNode* x) {
    AVLNode *y = x->right, *t2 = y->left; y->left = x; x->right = t2;
    x->h = 1 + max(avlH(x->left), avlH(x->right));
    y->h = 1 + max(avlH(y->left), avlH(y->right)); return y;
}
AVLNode* avlBalance(AVLNode* n) {
    n->h = 1 + max(avlH(n->left), avlH(n->right));
    int bf = avlBF(n);
    if (bf > 1 && avlBF(n->left) >= 0) return avlRightRotate(n);          // LL
    if (bf > 1 && avlBF(n->left) < 0)  { n->left = avlLeftRotate(n->left); return avlRightRotate(n); }  // LR
    if (bf < -1 && avlBF(n->right) <= 0) return avlLeftRotate(n);         // RR
    if (bf < -1 && avlBF(n->right) > 0)  { n->right = avlRightRotate(n->right); return avlLeftRotate(n); } // RL
    return n;
}
AVLNode* avlInsert(AVLNode* n, int k) {
    if (!n) return new AVLNode(k);
    if (k < n->key) n->left = avlInsert(n->left, k);
    else if (k > n->key) n->right = avlInsert(n->right, k);
    else return n;
    return avlBalance(n);
}
AVLNode* avlDelete(AVLNode* n, int k) {
    if (!n) return nullptr;
    if (k < n->key) n->left = avlDelete(n->left, k);
    else if (k > n->key) n->right = avlDelete(n->right, k);
    else {
        if (!n->left || !n->right) { AVLNode* t = n->left ? n->left : n->right; delete n; return t; }
        AVLNode* s = n->right; while (s->left) s = s->left;
        n->key = s->key; n->right = avlDelete(n->right, s->key);
    }
    return avlBalance(n);
}
void avlPrint(AVLNode* n) {
    if (!n) return;
    avlPrint(n->left); cout << n->key << "(bf=" << avlBF(n) << ") "; avlPrint(n->right);
}

enum Color { RED, BLACK };
struct RBNode {
    int key;
    Color color;
    RBNode *left, *right, *parent;
    RBNode(int k) : key(k), color(RED), left(nullptr), right(nullptr), parent(nullptr) {}
};

class RBTree {
    RBNode* root = nullptr;
    void rotLeft(RBNode* x) {
        RBNode* y = x->right; x->right = y->left;
        if (y->left) y->left->parent = x;
        y->parent = x->parent;
        if (!x->parent) root = y;
        else if (x == x->parent->left) x->parent->left = y;
        else x->parent->right = y;
        y->left = x; x->parent = y;
    }
    void rotRight(RBNode* y) {
        RBNode* x = y->left; y->left = x->right;
        if (x->right) x->right->parent = y;
        x->parent = y->parent;
        if (!y->parent) root = x;
        else if (y == y->parent->left) y->parent->left = x;
        else y->parent->right = x;
        x->right = y; y->parent = x;
    }
    void fixInsert(RBNode* z) {
        while (z->parent && z->parent->color == RED) {
            RBNode* gp = z->parent->parent;
            if (z->parent == gp->left) {
                RBNode* u = gp->right;
                if (u && u->color == RED) {
                    z->parent->color = BLACK; u->color = BLACK; gp->color = RED; z = gp;
                } else {
                    if (z == z->parent->right) { z = z->parent; rotLeft(z); }
                    z->parent->color = BLACK; gp->color = RED; rotRight(gp);
                }
            } else {
                RBNode* u = gp->left;
                if (u && u->color == RED) {
                    z->parent->color = BLACK; u->color = BLACK; gp->color = RED; z = gp;
                } else {
                    if (z == z->parent->left) { z = z->parent; rotRight(z); }
                    z->parent->color = BLACK; gp->color = RED; rotLeft(gp);
                }
            }
        }
        root->color = BLACK;
    }
    void printRec(RBNode* n) const {
        if (!n) return;
        printRec(n->left);
        cout << n->key << (n->color == RED ? "[R] " : "[B] ");
        printRec(n->right);
    }
public:
    void insert(int k) {
        RBNode* z = new RBNode(k);
        RBNode *y = nullptr, *x = root;
        while (x) { y = x; x = (k < x->key) ? x->left : x->right; }
        z->parent = y;
        if (!y) root = z;
        else if (k < y->key) y->left = z;
        else y->right = z;
        fixInsert(z);
    }
    void display() const { printRec(root); }
};

void moduleBalancedTrees() {
    static AVLNode* avl = nullptr;
    static RBTree rb;
    static bool seeded = false;
    if (!seeded) {
        for (int k : {10, 20, 30, 40, 50, 25}) { avl = avlInsert(avl, k); rb.insert(k); }
        seeded = true;
    }
    int ch;
    do {
        printBanner("BALANCED SHELTER INDEX (AVL & RED-BLACK)");
        cout << "  AVL Tree : "; avlPrint(avl); cout << " | Height=" << avlH(avl) << "\n";
        cout << "  RB Tree  : "; rb.display(); cout << "\n";
        cout << "  1. Insert Shelter ID (Both)   2. Delete from AVL\n"
             << "  3. AVL vs Red-Black Compare   0. Back\n";
        ch = readInt("  Choice: ", 0, 3);
        if (ch == 1) {
            int k = readInt("  Shelter ID: ", 1, 999);
            avl = avlInsert(avl, k); rb.insert(k);
        } else if (ch == 2) {
            avl = avlDelete(avl, readInt("  Delete ID: ", 1, 999));
        } else if (ch == 3) {
            cout << "  +-----------------+---------------------+----------------------+\n"
                 << "  | Feature         | AVL Tree            | Red-Black Tree       |\n"
                 << "  +-----------------+---------------------+----------------------+\n"
                 << "  | Balance Rule    | |BF| <= 1 (Strict)  | Black-height equal   |\n"
                 << "  | Max Height      | ~1.44 * log2(n)     | <= 2 * log2(n+1)     |\n"
                 << "  | Rotations (Ins) | Up to 2 (Del: O(lgn))| At most 2 rotations |\n"
                 << "  | Best Use Case   | Lookup-heavy indexes| Frequent ins/del     |\n"
                 << "  +-----------------+---------------------+----------------------+\n";
        }
    } while (ch != 0);
}

// ==================== PRIORITY RESCUE DISPATCH & HEAP SORT ===============
void heapifyMax(vector<int>& a, int n, int i) {
    int largest = i, l = 2 * i + 1, r = 2 * i + 2;
    if (l < n && a[l] > a[largest]) largest = l;
    if (r < n && a[r] > a[largest]) largest = r;
    if (largest != i) { swap(a[i], a[largest]); heapifyMax(a, n, largest); }
}

void heapifyMin(vector<int>& a, int n, int i) {
    int smallest = i, l = 2 * i + 1, r = 2 * i + 2;
    if (l < n && a[l] < a[smallest]) smallest = l;
    if (r < n && a[r] < a[smallest]) smallest = r;
    if (smallest != i) { swap(a[i], a[smallest]); heapifyMin(a, n, smallest); }
}

void heapSortAsc(vector<int>& a) {
    int n = static_cast<int>(a.size());
    for (int i = n / 2 - 1; i >= 0; i--) heapifyMax(a, n, i);
    for (int i = n - 1; i > 0; i--) {
        swap(a[0], a[i]);
        heapifyMax(a, i, 0);
    }
}

struct DispatchCmp {
    bool operator()(const Incident& a, const Incident& b) const {
        int scoreA = a.severity * 10 + min(a.affected, 100);
        int scoreB = b.severity * 10 + min(b.affected, 100);
        return scoreA < scoreB;
    }
};

void moduleHeapsAndPQ() {
    printBanner("PRIORITY RESCUE DISPATCH & URGENCY RANKING");
    vector<int> etas = {18, 7, 25, 4, 12, 9};
    int n = static_cast<int>(etas.size());

    // Build Min-Heap (Fastest Ambulance ETA)
    vector<int> minH = etas;
    for (int i = n / 2 - 1; i >= 0; i--) heapifyMin(minH, n, i);
    cout << "  Min-Heap (Fastest ETAs)     : ";
    for (int v : minH) cout << v << " ";

    // Convert Min-Heap -> Max-Heap (O(n))
    vector<int> maxH = minH;
    for (int i = n / 2 - 1; i >= 0; i--) heapifyMax(maxH, n, i);
    cout << "\n  Converted Max-Heap (Worst)  : ";
    for (int v : maxH) cout << v << " ";

    // Heap Sort
    vector<int> sorted = etas;
    heapSortAsc(sorted);
    cout << "\n  Heap Sort (Ascending ETAs)  : ";
    for (int v : sorted) cout << v << " ";

    // Priority Queue Rescue Dispatch
    priority_queue<Incident, vector<Incident>, DispatchCmp> pq;
    for (const auto& inc : gIncidents) {
        if (inc.status != "RESOLVED") pq.push(inc);
    }
    cout << "\n\n  --- PRIORITY RESCUE DISPATCH ORDER ---\n";
    int rank = 1;
    while (!pq.empty()) {
        Incident top = pq.top(); pq.pop();
        int score = top.severity * 10 + min(top.affected, 100);
        cout << "  [" << rank++ << "] Score " << setw(3) << score << " -> ";
        printIncidentRow(top);
    }
    pauseScreen();
}

// ==================== SYSTEM COMPLEXITY & BENCHMARK ======================
void modulePerformance() {
    printBanner("SYSTEM PERFORMANCE & COMPLEXITY BENCHMARK");
    cout << "  +--------------------------+-----------+-----------+-----------+-----------+\n"
         << "  | Feature / Algorithm      | Best (Om) | Avg (Th)  | Worst (O) | Space     |\n"
         << "  +--------------------------+-----------+-----------+-----------+-----------+\n"
         << "  | Linear Search (1D Arr)   | O(1)      | O(n)      | O(n)      | O(1)      |\n"
         << "  | Bubble Sort (1D Arr)     | O(n)      | O(n^2)    | O(n^2)    | O(1)      |\n"
         << "  | Hash Table (Chaining)    | O(1)      | O(1)      | O(n)      | O(n)      |\n"
         << "  | Sliding Window / Kadane  | O(n)      | O(n)      | O(n)      | O(1)      |\n"
         << "  | Linked List Reverse/Floyd| O(n)      | O(n)      | O(n)      | O(1)      |\n"
         << "  | Monotonic Stack (NGE)    | O(n)      | O(n)      | O(n)      | O(n)      |\n"
         << "  | Binary Search Tree       | O(log n)  | O(log n)  | O(n)      | O(n)      |\n"
         << "  | AVL / Red-Black Tree     | O(log n)  | O(log n)  | O(log n)  | O(n)      |\n"
         << "  | Min/Max Heap Push/Pop    | O(1)      | O(log n)  | O(log n)  | O(n)      |\n"
         << "  | Heap Sort                | O(n log n)| O(n log n)| O(n log n)| O(1)      |\n"
         << "  +--------------------------+-----------+-----------+-----------+-----------+\n";

    // Live micro-benchmark: Linear vs Hash lookup across 50,000 queries
    const int N = 5000;
    vector<int> arr(N);
    unordered_map<int, int> mp;
    for (int i = 0; i < N; i++) { arr[i] = i; mp[i] = i; }

    auto t1 = chrono::high_resolution_clock::now();
    volatile int found1 = 0;
    for (int q = 0; q < 200; q++) {
        for (int i = 0; i < N; i++) if (arr[i] == N - 1) { found1++; break; }
    }
    auto t2 = chrono::high_resolution_clock::now();
    volatile int found2 = 0;
    for (int q = 0; q < 200; q++) {
        if (mp.find(N - 1) != mp.end()) found2++;
    }
    auto t3 = chrono::high_resolution_clock::now();
    auto linUs = chrono::duration_cast<chrono::microseconds>(t2 - t1).count();
    auto hashUs = chrono::duration_cast<chrono::microseconds>(t3 - t2).count();
    cout << "\n  Live Benchmark (200 lookups over N=5000):\n"
         << "    Linear Search : " << linUs << " us (hits=" << found1 << ")\n"
         << "    Hash Lookup   : " << hashUs << " us (hits=" << found2 << ")\n";
    pauseScreen();
}

// ==================== SYSTEM SNAPSHOT & MAIN MENU ========================
void showDashboardHeader() {
    int active = 0, totalPeople = 0, maxSev = 0;
    for (const auto& inc : gIncidents) {
        if (inc.status != "RESOLVED") active++;
        totalPeople += inc.affected;
        maxSev = max(maxSev, inc.severity);
    }
    cout << "\n";
    printLine('=');
    cout << "   SMART EMERGENCY RESCUE & DISASTER RESPONSE MANAGEMENT SYSTEM\n"
         << "   Team: Vishal | Trishank | Shiva Manikanta  (Aurora University)\n";
    printLine('-');
    cout << "   Incidents: " << gIncidents.size()
         << "  |  Active: " << active
         << "  |  Affected: " << totalPeople
         << "  |  Peak Severity: " << maxSev << "/10\n";
    printLine('=');
}

int main() {
    initSampleData();
    int choice;
    do {
        showDashboardHeader();
        cout << "  --- CORE OPERATIONS & RISK ANALYTICS ---\n"
             << "   1. Zone Severity Monitor (Search, Sort, Stats)\n"
             << "   2. Disaster Risk Grid (Flood & Fire Matrix)\n"
             << "   3. SOS Message Analyzer & Threat Scanner\n"
             << "   4. Incident Registry & Status Tracker\n"
             << "   5. System Performance & Complexity Benchmark\n"
             << "   6. Dispatch Undo Log & Ambulance Bay Queue\n"
             << "   7. Command Analytics & Live Alert Ticker\n"
             << "  --- INTELLIGENT ROUTING & PRIORITY DISPATCH ---\n"
             << "   8. Fast Incident Lookup, Surge & Resource Matcher\n"
             << "   9. Evacuation Routes & Patrol Linked Chains\n"
             << "  10. Triage Formula Evaluator & Fastest ETA Tracker\n"
             << "  11. Severity Spike Forecaster & Distress Queues\n"
             << "  12. Emergency Command Hierarchy Tree\n"
             << "  13. Zone Registry Tree (Top/Right Views & Check)\n"
             << "  14. Balanced Shelter Index (AVL & Red-Black)\n"
             << "  15. Priority Rescue Dispatch & Urgency Ranking\n"
             << "   0. Exit Command Center\n";
        printLine('-');
        choice = readInt("  Select Operation (0-15): ", 0, 15);
        switch (choice) {
            case 1:  module1DArrays(); break;
            case 2:  module2DArrays(); break;
            case 3:  moduleStrings(); break;
            case 4:  moduleStructs(); break;
            case 5:  modulePerformance(); break;
            case 6:  moduleArrayStackQueue(); break;
            case 7:  moduleSTL(); break;
            case 8:  moduleHashingAndWindow(); break;
            case 9:  moduleLinkedLists(); break;
            case 10: moduleLinkedStackExpr(); break;
            case 11: moduleMonotonicAndAdapters(); break;
            case 12: moduleBinaryTree(); break;
            case 13: moduleBST(); break;
            case 14: moduleBalancedTrees(); break;
            case 15: moduleHeapsAndPQ(); break;
            case 0:  cout << "\n  [+] Shutting down Rescue Command Center. Stay safe!\n\n"; break;
        }
    } while (choice != 0);
    return 0;
}
