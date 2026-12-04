/* Biflovna – studijní aplikace (testy + výpisky), vše offline. */
"use strict";

// ===================== REGISTR PŘEDMĚTŮ =====================
const SUBJECTS = [];
const Biflovna = {
  subject(s) {
    const bad = s.questions.filter(q => !Array.isArray(q) || q.length < 4 || !s.topics[q[0]] || !Array.isArray(q[3]) || q[3].length !== 3);
    if (bad.length) console.warn(`[Biflovna] ${s.id}: ${bad.length} vadných otázek`, bad);
    s.questions = s.questions.filter(q => !bad.includes(q));
    SUBJECTS.push(s);
  },
};

// ===================== POMOCNÉ =====================
const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const ic = n => `<svg class="i" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const qid = q => q[0] + "|" + q[1];
const KH_ANS = `<span class="kbd">A</span>–<span class="kbd">D</span> vyber odpověď`;
const KH_NEXT = `<span class="kbd">Enter</span> pokračovat · <span class="kbd">←</span> zpět`;
const KH_EXAM = `<span class="kbd">A</span>–<span class="kbd">D</span> vyber nebo změň odpověď · <span class="kbd">Enter</span> další · <span class="kbd">←</span> zpět`;

// ===================== ÚLOŽIŠTĚ =====================
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* plné / zakázané */ } },
};
function loadSubjectState(s) {
  const key = "biflovna.v1." + s.id;
  let d = store.get(key, null);
  if (!d && s.legacyStorage) {                       // migrace ze staré verze kvízu
    const old = store.get(s.legacyStorage, null);
    if (old) { d = { stats: old.stats || {}, off: old.off || [] }; store.set(key, d); }
  }
  d = d || { stats: {}, off: [] };
  return { key, stats: d.stats || {}, off: new Set(d.off || []) };
}
function saveSubjectState(st) { store.set(st.key, { stats: st.stats, off: [...st.off] }); }
function summary(s, st) {
  let seen = 0, tot = 0, ok = 0, wrong = 0;
  for (const q of s.questions) { const x = st.stats[qid(q)]; if (x) { seen++; tot += x.s; ok += x.c; if (x.w) wrong++; } }
  return { seen, acc: tot ? Math.round(ok / tot * 100) : null, wrong, total: s.questions.length };
}

// ===================== POČET OTÁZEK + POTVRZOVACÍ OKNO =====================
const ALL = 9999;                                    // „Vše“ – ořízne se na počet otázek ve výběru
let CNT = +store.get("biflovna.count", 20) || 20;
function setCount(n, fromInput) {
  CNT = Math.max(1, Math.min(ALL, Math.round(n) || 20)); store.set("biflovna.count", CNT);
  let preset = false;
  $$("#cnt button").forEach(b => { const on = +b.dataset.n === CNT; preset = preset || on; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); });
  const inp = $("#cntIn"); inp.classList.toggle("on", !preset);
  if (!fromInput) inp.value = preset ? "" : CNT;
}
// režim testu: procvičování (hned vidíš, jestli máš pravdu) nebo zkouška nanečisto (vyhodnocení až na konci, volitelně s časem)
let MODE = Object.assign({ exam: false, per: 0 }, store.get("biflovna.mode", {}));
function setMode(m) {
  Object.assign(MODE, m); store.set("biflovna.mode", MODE);
  $$("#mode button").forEach(b => { const on = (b.dataset.m === "exam") === !!MODE.exam; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); });
  $$("#lim button").forEach(b => { const on = +b.dataset.s === (+MODE.per || 0); b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); });
  $("#limRow").classList.toggle("hide", !MODE.exam); $("#modeNote").classList.toggle("hide", !MODE.exam);
  $("#bStart").innerHTML = ic(MODE.exam ? "timer" : "play") + (MODE.exam ? "Spustit zkoušku" : "Spustit test");
}
const plural = (n, a, b, c) => `${n} ${n === 1 ? a : n >= 2 && n <= 4 ? b : c}`;
const fmtTime = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
const gradeCol = p => p >= 90 ? "var(--ok)" : p >= 75 ? "#65A30D" : p >= 60 ? "#D97706" : p >= 50 ? "#EA580C" : "var(--bad)";
function ask(title, text, okLabel, danger) {         // vlastní okno místo systémového confirm()
  const d = $("#dlg");
  if (!d || !d.showModal) return Promise.resolve(confirm(title + "\n" + text));
  $("#dlgT").textContent = title; $("#dlgP").textContent = text;
  $("#dlgOk").textContent = okLabel; $("#dlgOk").classList.toggle("danger", !!danger);
  return new Promise(res => { d.returnValue = ""; d.onclose = () => res(d.returnValue === "ok"); d.showModal(); });
}

// ===================== MOTIV =====================
let theme = store.get("biflovna.theme", null);
function applyTheme() {
  const t = theme || "dark";                          // výchozí černý vzhled, světlý jde zapnout tlačítkem
  document.documentElement.dataset.theme = t;
  $$('meta[name="theme-color"]').forEach(m => m.content = t === "dark" ? "#030304" : "#F3F1EA");
  $("#bTheme").innerHTML = ic(t === "dark" ? "sun" : "moon");
}

// ===================== ROUTER =====================
// #/                    domů (seznam předmětů)
// #/s/<id>[/learn]      předmět – Test / Learning
// #/s/<id>/learn/<k>    Learning otevřený na tématu k (odkaz z testu)
// #/s/<id>/test         běžící test
// #/s/<id>/result       výsledek
// #/s/<id>/sem[/<n>]    semináře: seznam / jeden seminář (jen předměty s polem seminars)
let S = null, ST = null, T = null, learnFor = null;
const topic = k => (S && S.topics[k]) || { n: k, c: "#888" };   // téma mohla odstranit aktualizace obsahu uprostřed testu

function show(id) {
  for (const v of ["home", "subject", "quiz", "result", "updates"]) $("#" + v).classList.toggle("hide", v !== id);
  $("#dock").classList.toggle("hide", id !== "subject");
}
function go(hash, replace) {
  if (replace) location.replace(hash); else location.hash = hash;
}
function route() {
  if (location.hash === "#/updates") { S = null; renderUpdates(); show("updates"); window.scrollTo(0, 0); return; }
  const [, , id, sub, arg] = location.hash.split("/");
  if (!id) { S = null; renderHome(); show("home"); window.scrollTo(0, 0); return; }
  const s = SUBJECTS.find(x => x.id === id);
  if (!s) return go("#/", true);
  if (S !== s) {                                     // i po aktualizaci obsahu nebo návratu domů zůstane rozdělaný test a výsledek, dokud neotevřeš jiný předmět
    S = s; ST = loadSubjectState(s);
    if (T && T.sid !== s.id) { T = null; stopTimer(); }
  }
  document.documentElement.style.setProperty("--subject", s.color);
  if ((sub === "test" || sub === "result") && !T) return go(`#/s/${id}`, true);
  if (sub === "test" && T.done) return go(`#/s/${id}/result`, true);
  if (sub === "result" && !T.done) return go(`#/s/${id}/test`, true);
  if (sub === "sem" && !(s.seminars && s.seminars.length)) return go(`#/s/${id}`, true);
  if (sub === "test") { show("quiz"); renderQ(); }
  else if (sub === "result") { show("result"); renderResult(); }
  else { renderSubject(sub === "learn" || sub === "sem" ? sub : "test", arg); show("subject"); }
  window.scrollTo(0, 0);
  const card = sub === "learn" && arg && document.getElementById("L-" + arg);     // odkaz „Otevřít ve výpiscích“
  if (card) {                                        // offsetTop nepočítá s posunem z úvodní animace (scrollIntoView by skončil o kus vedle)
    let y = 0; for (let el = card; el; el = el.offsetParent) y += el.offsetTop;
    window.scrollTo(0, y - parseFloat(getComputedStyle(card).scrollMarginTop || 0));
  }
  spyLater();
}

// ===================== CO JE NOVÉHO =====================
// Při každém vydání přidej nahoru záznam: krátce, lidsky, jen to, co pozná uživatel. Bez záznamu build spadne.
const CHANGELOG = [
  { v: "1.4.1", added: [], fixed: [
    "Na telefonu sedí úvod testu: žádné prázdné místo mezi nastavením a tlačítky, tlačítka záloh jsou zarovnaná na střed"
  ] },
  { v: "1.4.0", added: [
    "Úvod do počítačových sítí: přednášky 6 až 10 v testech i ve výpiscích",
    "Nová sekce Semináře: návody ke cvičením 6 až 10 s obrázky, které jdou přiblížit",
    "Černý skleněný vzhled (světlý jde dál zapnout tlačítkem nahoře)",
    "Zkouška nanečisto: vyhodnocení až na konci, volitelně s časovým limitem",
    "Historie testů s průměrem a tím, jestli se zlepšuješ",
    "Hledání ve výpiscích, lišta témat ukazuje, co právě čteš",
    "U špatné odpovědi odkaz rovnou do výpisků k tématu",
    "Záloha statistik do souboru, třeba při přechodu na nový telefon",
    "Na telefonu jsou tlačítka Zpět a Další dole u palce",
    "Témata testu jdou zapínat po skupinách přednášek",
  ], fixed: [
    "Stažení nových otázek už neshodí rozdělaný test ani výsledek",
    "Při spuštění už neblikne světlá obrazovka",
    "Prázdné pole s vlastním počtem otázek ukáže počet, který test opravdu použije",
    "Hlášky se už nepřekrývají",
  ] },
  { v: "1.3.4", added: ["Novou verzi appka ohlásí sama i za běhu, není potřeba ji kvůli tomu restartovat"], fixed: [] },
  { v: "1.3.3", added: ["Chytřejší výběr otázek: do nových testů se častěji vrací ty, které opakovaně kazíš"], fixed: ["PC: šedý posuvník okna nahradil tenký průsvitný, který ladí se vzhledem aplikace"] },
  { v: "1.3.2", added: ["Verze pro Linux (Mint, Ubuntu): instalační balíček .deb"], fixed: [] },
  { v: "1.3.1", added: ["Vlastní počet otázek v testu (nebo rovnou všechny)", "Tlačítko Vybrat vše / Zrušit výběr u témat testu"], fixed: ["iPhone: pruh s hodinami nahoře už ladí s tmavým režimem", "Hezčí výběr počtu otázek místo rozbalovacího seznamu", "Potvrzovací okna (ukončení testu, smazání statistik) ladí se vzhledem aplikace"] },
  { v: "1.3.0", added: ["Nový skleněný vzhled s plynulými animacemi a čitelnějším písmem", "Tlačítko Zpět v testu: můžeš se vracet k předchozím otázkám", "Témata jsou v každém testu zastoupená rovnoměrně", "Víc otázek na kategorie kabelů (Cat.5 až Cat.8)", "Rozdělaný test jde znovu otevřít tlačítkem Pokračovat v testu"], fixed: ["Pryč jsou výpočty podsítí a otázky na konkrétní IP adresy", "PC: nabídka nové verze se už neztratí při pomalejším startu", "Výběr témat pro PDF už nemění témata testu"] },
  { v: "1.2.10", added: ["Nové otázky na látku, která chyběla (firewally, NAT, kabely, optika, WiFi)"], fixed: ["Chybné a duplicitní otázky"] },
  { v: "1.2.9", added: ["Export výpisků do PDF: v Learningu si vybereš témata a uložíš je"], fixed: [] },
  { v: "1.2.8", added: ["Přehlednější Learning: nadpisy, srovnávací rámečky, barevné klíčové pojmy"], fixed: ["Výpisky jsou srozumitelnější, hesla jsou celé krátké věty"] },
  { v: "1.2.7", added: [], fixed: ["Lepší ovládání a čitelnost na telefonu, v tmavém režimu sedí horní lišta", "Hlavička i domovská stránka se vejdou i na malé telefony", "Výběr počtu otázek už na iPhonu nepřibližuje stránku"] },
  { v: "1.2.6", added: ["Praktické otázky: výpočty podsítí, hledání poruch a volba kabelu nebo firewallu"], fixed: ["Vyřazené otázky typu barva vodiče nebo rok a odpovědi, které šly poznat bez učení"] },
  { v: "1.2.5", added: [], fixed: ["Přehlednější tabulky v Learningu, OSI se vejde na displej telefonu"] },
  { v: "1.2.4", added: [], fixed: ["Co je nového: záznamy se už nepřekrývají"] },
  { v: "1.2.3", added: ["Sekce Co je nového"], fixed: ["PC: aktualizace se po restartu už neopakuje dokola", "iPhone: aplikace správně pozná novou verzi a funguje i bez internetu"] },
  { v: "1.2.2", added: [], fixed: ["Learning na mobilu: tabulky se vejdou do karty a lišta témat nepřekrývá text"] },
  { v: "1.2.1", added: ["Ukazatel v hlavičce: online/offline a jestli máš nejnovější verzi"], fixed: [] },
  { v: "1.2.0", added: ["Aktualizace přímo v aplikaci na PC a Androidu", "Nová ikona"], fixed: [] },
  { v: "1.1.0", added: ["Verze pro iPhone", "Otázky a výpisky se stahují samy"], fixed: [] },
];
function renderUpdates() {
  document.title = "Co je nového – Biflovna";
  const list = (label, cls, items) => items.length ? `<p class="upd-label ${cls}">${label}</p><ul>${items.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : "";
  $("#updates").innerHTML = `<a class="back" href="#/">${ic("back")}Všechny předměty</a>
    <p class="eyebrow">Tvoje verze ${esc(APP_VERSION)}</p>
    <h1 class="subject-title">Co je nového</h1>
    ${CHANGELOG.map(c => `<article class="lc rel"><h2>Verze ${esc(c.v)}</h2>${list("Nové", "new", c.added)}${list("Opraveno", "fix", c.fixed)}</article>`).join("")}`;
}

// ===================== DOMŮ =====================
function renderHome() {
  document.title = "Biflovna – studijní testy a výpisky";
  $("#updLink").innerHTML = `<span class="subj-ic">${ic("news")}</span><span><b>Co je nového</b><small>Verze ${esc(APP_VERSION)} · přidané a opravené věci</small></span>${ic("arrow")}`;
  $("#subjects").innerHTML = SUBJECTS.map(s => {
    const sum = summary(s, loadSubjectState(s));
    const pct = Math.round(sum.seen / sum.total * 100);
    return `<a class="subj" href="#/s/${s.id}" style="--c:${s.color}">
      <div class="subj-top"><span class="subj-ic">${ic(s.icon || "book")}</span><span class="subj-code">${esc(s.short || "")}</span></div>
      <h2>${esc(s.name)}</h2>
      <p class="subj-meta">${esc(s.teacher || "")}${s.note ? " · " + esc(s.note) : ""}</p>
      <div class="subj-stats"><span><b>${sum.total}</b> otázek</span><span><b>${pct} %</b> prošlo</span><span><b>${sum.acc === null ? "–" : sum.acc + " %"}</b> úspěšnost</span></div>
      <div class="subj-bar"><div style="width:${pct}%"></div></div>
      <span class="subj-go">Otevřít ${ic("arrow")}</span>
    </a>`;
  }).join("");
}

// ===================== PŘEDMĚT =====================
function renderSubject(tab, arg) {
  document.title = S.name + " – Biflovna";
  $("#sEyebrow").textContent = S.note || "";
  $("#sName").textContent = S.name;
  $("#sTeacher").textContent = S.teacher || "";
  const hasSem = !!(S.seminars && S.seminars.length), dock = $("#dock");
  $("#dSem").classList.toggle("hide", !hasSem);
  dock.classList.toggle("four", hasSem);
  dock.style.setProperty("--n", hasSem ? 4 : 3);
  $$("#dock button").forEach(b => { const on = b.dataset.t === tab; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); });
  dock.style.setProperty("--at", { test: 1, learn: 2, sem: 3 }[tab]);
  $("#testPane").classList.toggle("hide", tab !== "test");
  $("#learnPane").classList.toggle("hide", tab !== "learn");
  $("#semPane").classList.toggle("hide", tab !== "sem");
  if (tab === "sem") renderSem(arg); else $("#subject").classList.remove("sem-open");
  if (tab === "learn" && learnFor !== S) {            // výpisky se vykreslí až při prvním otevření
    learnFor = S;
    $("#pdfPanel").classList.add("hide"); $("#bPdf").setAttribute("aria-expanded", false);
    $("#toc").innerHTML = Object.entries(S.topics).filter(([k]) => S.learn && S.learn.includes(`id="L-${k}"`))
      .map(([k, t]) => `<a href="#L-${k}" class="tag" style="--c:${t.c}">${esc(t.n)}</a>`).join("");
    $("#lq").value = ""; $(".lsearch").classList.toggle("hide", !S.learn);
    learnSearch();
  } else if (tab === "learn" && arg && $("#lq").value) { $("#lq").value = ""; learnSearch(); }
  if (tab === "learn") {                              // přišel jsi z testu: tlačítko zpátky
    const back = !!(arg && T && T.sid === S.id);
    $("#bBackTest").classList.toggle("hide", !back);
    if (back) $("#bBackTest span").textContent = T.done ? "Zpět na výsledek" : "Zpět do testu";
  }
  if (tab === "test") renderStartPane();
}
function renderStartPane() {
  const counts = {}; S.questions.forEach(q => counts[q[0]] = (counts[q[0]] || 0) + 1);
  const chip = ([k, t]) => `<button class="chip ${ST.off.has(k) ? "off" : ""}" data-k="${k}" style="--c:${t.c}" aria-pressed="${!ST.off.has(k)}"><i></i>${esc(t.n)}<small>${counts[k] || 0}</small></button>`;
  // témata po skupinách (např. přednášky 1–6 / 7–10), každá skupina jde zapnout a vypnout jedním tlačítkem
  const topics = Object.entries(S.topics), groups = S.groups ? Object.entries(S.groups) : [], box = $("#chips");
  box.classList.toggle("grouped", groups.length > 0);
  box.innerHTML = !groups.length ? topics.map(chip).join("") : [...groups, ["", "Ostatní"]].map(([g, name]) => {
    const ks = topics.filter(([, t]) => String(t.g ?? "") === g); if (!ks.length) return "";
    const nq = ks.reduce((a, [k]) => a + (counts[k] || 0), 0), on = ks.every(([k]) => !ST.off.has(k));
    return `<div class="cg"><div class="cg-h"><b>${esc(name)}</b><small>${plural(nq, "otázka", "otázky", "otázek")}</small><button class="btn ghost sm" data-g="${esc(g)}" aria-pressed="${on}">${on ? "Vypnout" : "Zapnout"}</button></div><div class="chips">${ks.map(chip).join("")}</div></div>`;
  }).join("");
  const pool = S.questions.filter(q => !ST.off.has(q[0]));
  const sum = summary(S, ST);
  $("#sTotal").textContent = pool.length + (pool.length !== S.questions.length ? ` / ${S.questions.length}` : "");
  $("#sSeen").textContent = `${sum.seen} / ${sum.total}`;
  $("#sAcc").textContent = sum.acc === null ? "–" : sum.acc + " %";
  $("#nWrong").textContent = sum.wrong;
  $("#bWrong").disabled = sum.wrong === 0;
  $("#bAllTopics").textContent = ST.off.size ? "Vybrat vše" : "Zrušit výběr";
  setCount(CNT);
  setMode({});
  $("#bStart").disabled = pool.length === 0;
  const left = T ? T.items.filter(x => x.chosen === null).length : 0, open = !!T && !T.done;   // i když je vše zodpovězené, ale ještě nevyhodnocené
  $("#bResume").classList.toggle("hide", !open);
  if (open) $("#nResume").textContent = `${T.items.length - left} / ${T.items.length}`;
  renderHist();
}

// ===================== HISTORIE TESTŮ =====================
// Běžné testy a zkoušky předmětu (ne procvičování chyb), posledních 60. Klíč biflovna.hist.<předmět>.
const histKey = () => "biflovna.hist." + S.id;
function addHist(r) { const h = store.get(histKey(), []); h.push(r); store.set(histKey(), h.slice(-60)); }
function renderHist() {
  const h = store.get(histKey(), []), box = $("#hist");
  box.classList.toggle("hide", !h.length); if (!h.length) { box.innerHTML = ""; return; }
  const pc = r => Math.round(r.s / r.n * 100), avg = a => Math.round(a.reduce((x, r) => x + pc(r), 0) / a.length);
  const last = h.slice(-5), prev = h.slice(-10, -5), a = avg(last), diff = prev.length ? a - avg(prev) : 0;
  const when = d => { const x = new Date(d), today = x.toDateString() === new Date().toDateString();
    return (today ? "dnes" : x.toLocaleDateString("cs-CZ", { day: "numeric", month: "numeric" })) + " " + x.toLocaleTimeString("cs-CZ", { hour: "2-digit", minute: "2-digit" }); };
  box.innerHTML = `<div class="hist-h"><p class="label">Historie testů <small>${plural(h.length, "test", "testy", "testů")}</small></p>
      <p class="hist-avg">${last.length > 1 ? `Průměr posledních ${last.length}` : "Výsledek"} <b>${a} %</b>${diff ? `<span class="${diff > 0 ? "up" : "down"}" title="Proti pěti testům předtím">${diff > 0 ? "+" : "−"}${Math.abs(diff)} %</span>` : ""}</p></div>
    <div class="hbars" aria-hidden="true">${h.slice(-14).map(r => `<i class="${r.e ? "ex" : ""}" style="--h:${Math.max(pc(r), 4)}%;--c:${gradeCol(pc(r))}"></i>`).join("")}</div>
    <ul class="hlist">${h.slice(-3).reverse().map(r => `<li><span><small>${when(r.d)}</small>${r.e ? "Zkouška nanečisto" : "Procvičování"}${r.t ? " · " + fmtTime(r.t) : ""}</span><b style="color:${gradeCol(pc(r))}">${pc(r)} %<small>${r.s} z ${r.n}</small></b></li>`).join("")}</ul>`;
}

// ===================== LEARNING: HLEDÁNÍ A AKTUÁLNÍ TÉMA =====================
// Hledá bez ohledu na diakritiku a velikost písmen, nálezy zvýrazní a karty bez nálezu skryje. PDF bere text ze S.learn, hledání ho neovlivní.
const fold = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
function markText(node, q) {
  const s = node.nodeValue, map = []; let f = "";
  for (let i = 0; i < s.length; i++) { const c = fold(s[i]); for (let j = 0; j < c.length; j++) map.push(i); f += c; }
  const hits = []; let p = f.indexOf(q);
  while (p !== -1) { hits.push([map[p], map[p + q.length - 1] + 1]); p = f.indexOf(q, p + q.length); }
  for (let k = hits.length - 1; k >= 0; k--) {
    const [a, b] = hits[k], mid = node.splitText(a); mid.splitText(b - a);
    const m = document.createElement("mark"); mid.replaceWith(m); m.append(mid);
  }
  return hits.length;
}
function learnSearch() {
  const body = $("#learnBody"), q = fold($("#lq").value.trim()), on = q.length >= 2;
  body.innerHTML = S.learn || `<p class="hint">K tomuto předmětu zatím nejsou výpisky.</p>`;
  $$("#learnBody .lc").forEach(el => { const t = S.topics[el.id.slice(2)]; if (t) el.style.setProperty("--c", t.c); });
  $$("#learnBody table.lt").forEach(t => { const w = document.createElement("div"); w.className = "lt-wrap"; t.replaceWith(w); w.append(t); });
  let total = 0;
  $$("#learnBody .lc").forEach(card => {
    let n = 1;
    if (on) {
      const w = document.createTreeWalker(card, NodeFilter.SHOW_TEXT), nodes = [];
      while (w.nextNode()) nodes.push(w.currentNode);
      n = nodes.reduce((a, t) => a + markText(t, q), 0); total += n;
    }
    card.classList.toggle("hide", !n);
    $(`#toc a[href="#${card.id}"]`)?.classList.toggle("hide", !n);
  });
  $("#lqN").textContent = !on ? "" : total ? plural(total, "nález", "nálezy", "nálezů") : "nic";
  if (on && !total) body.insertAdjacentHTML("beforeend", `<p class="hint lq-none">Ve výpiscích nic takového není. Zkus jiné slovo nebo jen jeho začátek (třeba „směrov“).</p>`);
  spyLater();
}
let lqTimer = 0;
document.addEventListener("input", e => { if (e.target.id === "lq") { clearTimeout(lqTimer); lqTimer = setTimeout(learnSearch, 200); } });
document.addEventListener("keydown", e => {
  if (e.target.id !== "lq" || (e.key !== "Enter" && e.key !== "Escape")) return;
  e.preventDefault(); clearTimeout(lqTimer);
  if (e.key === "Escape") e.target.value = "";
  learnSearch();
  if (e.key === "Enter") { $("#learnBody mark")?.scrollIntoView({ block: "center" }); e.target.blur(); }   // telefon: schová klávesnici
});
// lišta témat ukazuje, co právě čteš (Learning i semináře)
let spyRaf = 0;
const spyLater = () => { if (!spyRaf) spyRaf = requestAnimationFrame(spy); };
function spy() {
  spyRaf = 0;
  if ($("#subject").classList.contains("hide")) return;
  const learn = !$("#learnPane").classList.contains("hide"), toc = learn ? $("#toc") : $("#semToc");
  if (!toc || (!learn && $("#semPane").classList.contains("hide"))) return;
  const parts = [...$$(learn ? "#learnBody .lc:not(.hide)" : "#semBody [id^='sem-']")];
  const line = toc.getBoundingClientRect().bottom + 40;
  let cur = null; for (const p of parts) { if (p.getBoundingClientRect().top <= line) cur = p; else break; }
  // dole na stránce je aktivní poslední část, i když její nadpis k liště nedojede
  if (parts.length && scrollY > 0 && innerHeight + scrollY >= document.documentElement.scrollHeight - 4) cur = parts[parts.length - 1];
  for (const a of toc.querySelectorAll("a")) {
    const on = !!cur && a.getAttribute("href") === "#" + cur.id;
    if (on === a.classList.contains("on")) continue;
    a.classList.toggle("on", on);
    if (on && toc.scrollWidth > toc.clientWidth + 2) {   // na telefonu lišta dojede na aktivní téma
      const r = a.getBoundingClientRect(), t = toc.getBoundingClientRect();
      toc.scrollBy({ left: r.left + r.width / 2 - (t.left + t.width / 2), behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    }
  }
}
window.addEventListener("scroll", spyLater, { passive: true });
window.addEventListener("resize", spyLater);

// ===================== SEMINÁŘE =====================
// Obsah je v poli seminars předmětu (HTML), obrázky v dist/www/sem/<předmět>/. Obrázek, který instalovaná appka ještě nemá
// (nový seminář přišel jen v aktualizaci obsahu), se načte z webu (UPDATE_URL).
function renderSem(n) {
  const list = S.seminars, m = n && list.find(x => String(x.n) === n), pane = $("#semPane");
  $("#subject").classList.toggle("sem-open", !!m);
  if (!m) {
    pane.innerHTML = `<p class="sem-intro">Návody ke cvičením: co se dělalo, proč se to tak dělá a co umět vysvětlit u obhajoby. Obrázky jdou otevřít a přiblížit.</p>
      <div class="sem-list">${list.map(x => `<a class="sem-item" href="#/s/${S.id}/sem/${esc(x.n)}">
        <span class="sem-n">${esc(x.n)}</span>
        <span class="sem-txt"><small>${esc([x.kind || "Seminář", x.date].filter(Boolean).join(" · "))}</small><b>${esc(x.title)}</b>${x.lead ? `<span>${esc(x.lead)}</span>` : ""}</span>${ic("arrow")}</a>`).join("")}</div>`;
    return;
  }
  document.title = `Seminář ${m.n}: ${m.title} – Biflovna`;
  const i = list.indexOf(m);
  const pn = (x, next) => x ? `<a class="sem-pn${next ? " nx" : ""}" href="#/s/${S.id}/sem/${esc(x.n)}">${next ? "" : ic("back")}<span><small>${next ? "Další" : "Předchozí"}</small>Seminář ${esc(x.n)}</span>${next ? ic("arrow") : ""}</a>` : "<span></span>";
  pane.innerHTML = `<a class="back" href="#/s/${S.id}/sem">${ic("back")}Všechny semináře</a>
    <p class="eyebrow">${esc(["Seminář " + m.n, m.date, m.kind].filter(Boolean).join(" · "))}</p>
    <h1 class="subject-title">${esc(m.title)}</h1>
    ${m.lead ? `<p class="lead">${esc(m.lead)}</p>` : ""}
    <nav class="toc" id="semToc" aria-label="Části semináře"></nav>
    <article class="sem" id="semBody">${String(m.html).replace(/<img /g, '<img loading="lazy" decoding="async" ')}</article>
    <nav class="sem-nav" aria-label="Další semináře">${pn(list[i - 1])}${pn(list[i + 1], true)}</nav>`;
  const body = $("#semBody");
  $("#semToc").innerHTML = [...body.querySelectorAll(".sem-sum>h2,.sc>h2")].map((h, j) => {
    h.parentElement.id = "sem-" + (j + 1);
    const t = h.textContent.replace(/^\d+\s*·\s*/, "").replace(/^(Úloha \d+)\s*·.*/, "$1").replace(/:.*/, "");
    return `<a href="#sem-${j + 1}" class="tag" style="--c:${S.color}">${esc(t)}</a>`;
  }).join("");
  body.querySelectorAll("table.lt").forEach(t => { const w = document.createElement("div"); w.className = "lt-wrap"; t.replaceWith(w); w.append(t); });
  body.querySelectorAll(".sf img").forEach(img => {
    const w = +img.getAttribute("width"), h = +img.getAttribute("height");
    // malé screenshoty trochu zvětšit (víc by je rozmazalo), vysoké omezit na 640 px výšky; detail je ve zvětšení
    if (w) img.style.width = `min(100%, ${Math.round(Math.min(w * 1.3, h ? 640 * w / h : Infinity))}px)`;
    img.tabIndex = 0; img.setAttribute("role", "button");
    img.addEventListener("error", () => {
      if (UPDATE_URL && !img.dataset.web) { img.dataset.web = 1; img.src = UPDATE_URL + img.getAttribute("src"); }
      else img.closest(".sf").classList.add("broken");
    });
  });
}
// ---- zvětšený obrázek: přizpůsobí se oknu, klepnutím 2× přiblíží (místo, kam klepneš, zůstane uprostřed) ----
function lbFit(z) {
  const im = $("#lbImg"), box = $("#lbScroll"), nw = im.naturalWidth, nh = im.naturalHeight; if (!nw) return;
  const fit = Math.min((box.clientWidth - 24) / nw, (box.clientHeight - 24) / nh, 3);
  im.style.width = Math.round(nw * (z ? Math.min(Math.max(fit * 2, 1.5), 6) : fit)) + "px";
  $("#lb").classList.toggle("z", !!z);
  $("#lbHint").textContent = z ? "Klepnutím zase zmenšíš" : "Klepnutím na obrázek přiblížíš";
}
function openLb(img) {
  const d = $("#lb"), im = $("#lbImg"); if (!d.showModal) return;
  im.onload = () => lbFit(false);
  im.style.width = ""; d.classList.remove("z");
  im.src = img.currentSrc || img.src; im.alt = img.alt;
  $("#lbCap").textContent = img.closest(".sf")?.querySelector("figcaption")?.textContent || img.alt;
  d.showModal(); history.pushState({ lb: 1 }, "");     // tlačítko Zpět (Android) zavře obrázek, ne stránku
  if (im.complete && im.naturalWidth) lbFit(false);
}

// ===================== TEST =====================
function pick(n, onlyWrong) {
  let pool = S.questions.filter(q => !ST.off.has(q[0]));
  if (onlyWrong) pool = S.questions.filter(q => ST.stats[qid(q)]?.w);
  // váha: čím častěji otázku kazíš, tím spíš přijde znovu (podíl chyb + bonus za poslední pokus špatně);
  // neviděná má váhu 1, opakovaně zvládnutá klesá k 0,15, takže se vrací jen občas
  const scored = pool.map(q => {
    const s = ST.stats[qid(q)];
    const w = !s || !s.s ? 1 : 0.15 + 0.5 / (1 + s.s) + 2.6 * (s.s - (s.c || 0)) / (s.s + 1) + (s.w ? 0.8 : 0);
    return { q, k: Math.pow(Math.random(), 1 / w) };
  });
  scored.sort((a, b) => b.k - a.k);
  // témata se střídají dokola, takže jsou v testu zastoupená rovnoměrně
  const by = {}; scored.forEach(x => (by[x.q[0]] = by[x.q[0]] || []).push(x.q));
  const out = []; let groups = shuffle(Object.values(by));
  while (out.length < n && groups.length) { for (const g of groups) { if (out.length < n) out.push(g.shift()); } groups = groups.filter(g => g.length); }
  return shuffle(out);
}
function startTest(list, exam, kind) {
  if (!list.length) return;
  stopTimer();
  T = { sid: S.id, items: list.map(q => { const opts = shuffle([q[2], ...q[3]]); return { q, opts, ci: opts.indexOf(q[2]), chosen: null }; }),
        i: 0, score: 0, exam: !!exam, kind: kind || "test", started: Date.now(), ended: 0, limit: 0, deadline: 0, done: false };
  const per = exam ? +MODE.per || 0 : 0;
  if (per) { T.limit = per * T.items.length; T.deadline = Date.now() + T.limit * 1000; TICK = setInterval(tick, 1000); }
  go(`#/s/${S.id}/test`);
}
// ---- odpočet zkoušky: počítá se podle hodin, takže sedí i po odběhnutí jinam; po vypršení se test odevzdá ----
let TICK = 0;
function stopTimer() { clearInterval(TICK); TICK = 0; }
function tick() {
  if (!T || !T.deadline || T.done) return stopTimer();
  const left = Math.max(0, Math.ceil((T.deadline - Date.now()) / 1000)), el = $("#qTimer");
  el.querySelector("b").textContent = fmtTime(left);
  el.classList.toggle("low", left <= Math.min(60, T.limit / 5));
  if (!left && S && S.id === T.sid && !$("#quiz").classList.contains("hide")) submitExam(true);
}
function record(it) {                                // zapíše odpověď do statistik předmětu
  const ok = it.chosen === it.ci, id = qid(it.q), s = ST.stats[id] || { s: 0, c: 0, w: 0 };
  s.s++; if (ok) { s.c++; s.w = 0; } else s.w = 1; ST.stats[id] = s;
  return ok;
}
function renderQ(dir) {
  const it = T.items[T.i], q = it.q, t = topic(q[0]), n = T.items.length, ex = T.exam, last = T.i === n - 1;
  const done = T.items.filter(x => x.chosen !== null).length;
  $("#qTag").textContent = t.n; $("#qTag").style.setProperty("--c", t.c); $("#qTag").classList.toggle("hide", ex);
  $("#qTimer").classList.toggle("hide", !T.deadline);
  $("#bSubmit").classList.toggle("hide", !ex); $("#quiz").classList.toggle("exam", ex);
  $("#qNum").textContent = `Otázka ${T.i + 1} z ${n}`;
  $("#qScoreBox").innerHTML = ex ? `Hotovo <b id="qScore">${done}/${n}</b>` : `Skóre <b id="qScore">${T.score}</b>`;
  $("#qProg").style.transform = `scaleX(${done / n})`;
  $("#dots").innerHTML = T.items.map((x, j) => `<span class="dot ${x.chosen === null ? "" : ex ? "ans" : x.chosen === x.ci ? "ok" : "bad"}${j === T.i ? " cur" : ""}"></span>`).join("");
  $("#qText").textContent = q[1];
  $("#opts").innerHTML = it.opts.map((o, j) => `<button class="opt${ex && j === it.chosen ? " sel" : ""}" data-j="${j}"${ex ? ` aria-pressed="${j === it.chosen}"` : ""}><span class="L">${"ABCD"[j]}</span><span class="txt">${esc(o)}</span><span class="mk"></span></button>`).join("");
  $("#bPrev").disabled = T.i === 0;
  $("#bNext").innerHTML = ex && last ? ic("check") + "Odevzdat" : (last ? "Vyhodnotit" : "Další") + ic("arrow");
  if (ex) { $("#fb").className = "fb"; $("#fb").innerHTML = ""; $("#bNext").disabled = false; $("#kHint").innerHTML = KH_EXAM; }
  else if (it.chosen === null) { $("#fb").className = "fb"; $("#fb").innerHTML = ""; $("#bNext").disabled = true; $("#kHint").innerHTML = KH_ANS; }
  else paintAnswer(it);
  if (T.deadline) tick();
  const body = $("#qBody"); body.classList.remove("in-r", "in-l");
  if (dir) { void body.offsetWidth; body.classList.add(dir > 0 ? "in-r" : "in-l"); }   // jen po klepnutí, z klávesnice bez animace
}
const learnLink = k => S.learn && S.learn.includes(`id="L-${k}"`) ? `<a class="go-learn" href="#/s/${S.id}/learn/${k}">${ic("book")}<span>Otevřít ve výpiscích</span>${ic("arrow")}</a>` : "";
function paintAnswer(it) {                           // zobrazí vyhodnocenou otázku (hned po odpovědi i při návratu zpět)
  const ok = it.chosen === it.ci;
  $$("#opts .opt").forEach((b, k) => {
    b.disabled = true;
    if (k === it.ci) { b.classList.add("ok"); b.querySelector(".mk").innerHTML = ic("check"); }
    else if (k === it.chosen) { b.classList.add("bad"); b.querySelector(".mk").innerHTML = ic("x"); }
    else b.classList.add("dim");
  });
  const fb = $("#fb");
  fb.className = "fb " + (ok ? "ok" : "bad");
  fb.innerHTML = (ok ? `<h3>${ic("check")}Správně</h3>`
    : `<h3>${ic("x")}Špatně</h3><p class="ans">Správná odpověď: <b>${"ABCD"[it.ci]}) ${esc(it.q[2])}</b></p>`)
    + (it.q[4] ? `<div class="ex">${ic("bulb")}<span>${esc(it.q[4])}</span></div>` : "")
    + (ok ? "" : learnLink(it.q[0]));
  $("#bNext").disabled = false;
  $("#kHint").innerHTML = KH_NEXT;
}
function answer(j, anim) {
  const it = T.items[T.i]; if (T.done || j >= it.opts.length) return;
  if (T.exam) {                                      // zkouška: jen označí volbu (jde změnit), vyhodnotí se až po odevzdání
    it.chosen = j;
    $$("#opts .opt").forEach((b, k) => { b.classList.toggle("sel", k === j); b.setAttribute("aria-pressed", k === j); });
    const done = T.items.filter(x => x.chosen !== null).length;
    $("#qScore").textContent = `${done}/${T.items.length}`;
    $("#qProg").style.transform = `scaleX(${done / T.items.length})`;
    $("#dots").children[T.i].className = "dot cur ans";
    $("#bNext").focus({ preventScroll: true });
    return;
  }
  if (it.chosen !== null) return;
  it.chosen = j; const ok = record(it); if (ok) T.score++; saveSubjectState(ST);
  paintAnswer(it);
  if (anim) { $("#opts").classList.add("just"); setTimeout(() => $("#opts")?.classList.remove("just"), 600); }
  $("#qScore").textContent = T.score;
  $("#qProg").style.transform = `scaleX(${T.items.filter(x => x.chosen !== null).length / T.items.length})`;
  $("#dots").children[T.i].className = "dot cur " + (ok ? "ok" : "bad");
  $("#bNext").focus({ preventScroll: true });
  $("#fb").scrollIntoView({ block: "nearest" });
}
function step(d, anim) {                             // d = 1 další, -1 zpět na předchozí otázku
  if (!T || T.done) return;
  if (d < 0) { if (T.i === 0) return; T.i--; }
  else {
    if (!T.exam && T.items[T.i].chosen === null) return;
    if (T.i === T.items.length - 1) {
      if (T.exam) return submitExam();
      T.done = true; T.ended = Date.now();
      return go(`#/s/${S.id}/result`, true);
    }
    T.i++;
  }
  renderQ(anim ? d : 0); window.scrollTo(0, 0);
}
async function submitExam(timeUp) {
  if (!T || !T.exam || T.done) return;
  if (!timeUp) {
    const left = T.items.filter(x => x.chosen === null).length;
    const y = await ask("Odevzdat test?", left ? `Bez odpovědi ${left >= 2 && left <= 4 ? "zůstávají" : "zůstává"} ${plural(left, "otázka", "otázky", "otázek")}, počítají se jako chyba.` : "Po odevzdání už odpovědi nepůjde změnit.", "Odevzdat");
    if (!y || !T || T.done) return;
  }
  T.done = true; T.ended = Date.now(); stopTimer();
  T.score = 0;
  for (const it of T.items) if (it.chosen !== null && record(it)) T.score++;   // do statistik jdou jen otázky s odpovědí
  saveSubjectState(ST);
  if (timeUp) toast("Čas vypršel, test je odevzdaný");
  go(`#/s/${S.id}/result`, true);
}

// ===================== VÝSLEDEK =====================
function renderResult() {
  const n = T.items.length, s = T.score, p = Math.round(s / n * 100), col = gradeCol(p);
  const C = 427.26, val = $("#ringVal");
  val.style.setProperty("--c", col); val.style.transition = "none"; val.setAttribute("stroke-dashoffset", C);
  requestAnimationFrame(() => requestAnimationFrame(() => { val.style.transition = ""; val.setAttribute("stroke-dashoffset", C * (1 - p / 100)); }));
  $("#rPct").textContent = p + " %"; $("#rPct").style.color = col;
  $("#rFrac").textContent = `${s} z ${n}`;
  const [g, m] = p >= 90 ? ["Výborně", "Tohle máš v malíčku, zápočet je tvůj."] :
    p >= 75 ? ["Chvalitebně", "Hodně dobré – projdi si chyby a bude to za jedna."] :
    p >= 60 ? ["Dobře", "Základ máš, mrkni na témata s nejnižším skóre."] :
    p >= 50 ? ["Těsně", "Ještě to chce zopakovat – zkus „Zopakovat chyby“."] :
              ["Zatím nic moc", "Projdi si Learning a pusť si test znovu."];
  $("#rGrade").textContent = g; $("#rGrade").style.color = col; $("#rMsg").textContent = m;
  const secs = Math.round(((T.ended || Date.now()) - T.started) / 1000), none = T.items.filter(x => x.chosen === null).length;
  $("#rSub").textContent = T.exam
    ? `${S.name} · zkouška nanečisto · správně ${s} z ${n}${none ? `, bez odpovědi ${none}` : ""} · čas ${fmtTime(secs)}${T.limit ? " z " + fmtTime(T.limit) : ""}`
    : `${S.name} · správně ${s} z ${n} otázek.`;
  if (!T.saved) { T.saved = true; if (T.kind === "test") addHist({ d: T.ended || Date.now(), n, s, e: T.exam ? 1 : 0, t: T.exam ? secs : 0 }); }
  const by = {}; T.items.forEach(it => { const k = it.q[0]; by[k] = by[k] || { o: 0, n: 0 }; by[k].n++; if (it.chosen === it.ci) by[k].o++; });
  $("#tbars").innerHTML = `<p class="label" style="margin:0 0 4px">Podle témat</p>` + Object.entries(by).sort((a, b) => a[1].o / a[1].n - b[1].o / b[1].n).map(([k, v]) => {
    const t = topic(k), pp = Math.round(v.o / v.n * 100);
    return `<div class="tbar"><span class="tag" style="--c:${t.c};justify-self:start">${esc(t.n)}</span><div class="b"><div style="width:${pp}%;background:${t.c}"></div></div><span class="n">${v.o}/${v.n}</span></div>`;
  }).join("");
  $("#bRetry").disabled = s === n;
  renderReview("all");
}
function renderReview(f) {
  $$("#result .filter button").forEach(b => { b.classList.toggle("on", b.dataset.f === f); b.setAttribute("aria-pressed", b.dataset.f === f); });
  $("#rev").innerHTML = T.items.map((it, j) => {
    const ok = it.chosen === it.ci; if (f === "ok" && !ok || f === "bad" && ok) return "";
    const t = topic(it.q[0]);
    return `<div class="ri ${ok ? "ok" : "bad"}">
      <div class="top"><span class="tag" style="--c:${t.c}">${esc(t.n)}</span><span class="st">${ic(ok ? "check" : "x")}#${j + 1}</span></div>
      <div class="qq">${esc(it.q[1])}</div>
      ${ok ? "" : it.chosen === null ? `<div class="a none">${ic("x")}<span>Bez odpovědi</span></div>` : `<div class="a bad">${ic("x")}<span>${esc(it.opts[it.chosen])}</span></div>`}
      <div class="a ok">${ic("check")}<span>${esc(it.q[2])}</span></div>
      ${it.q[4] ? `<div class="ex">${ic("bulb")}<span>${esc(it.q[4])}</span></div>` : ""}
      ${ok ? "" : learnLink(it.q[0])}
    </div>`;
  }).join("") || `<p class="hint">Nic k zobrazení.</p>`;
}

// ===================== ZÁLOHA STATISTIK =====================
// Do souboru jdou všechny klíče biflovna.* kromě staženého obsahu (ten se stáhne znovu): statistiky, historie, nastavení.
const notBackup = k => !k.startsWith("biflovna.") || k === "biflovna.content";
const b64 = s => { const u = new TextEncoder().encode(s); let r = ""; for (let i = 0; i < u.length; i += 0x8000) r += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000)); return btoa(r); };
async function exportStats() {
  const data = {};
  for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (!notBackup(k)) data[k] = localStorage.getItem(k); }
  const text = JSON.stringify({ app: "Biflovna", kind: "zaloha", v: 1, date: new Date().toISOString(), version: APP_VERSION, data });
  const name = `Biflovna-zaloha-${new Date().toISOString().slice(0, 10)}.json`;
  try {
    if (IS_PC()) {
      const api = window.pywebview.api, r = await (api.save_file ? api.save_file(b64(text), name) : api.save_pdf(b64(text), name));
      if (r && r.ok) toast("Záloha je uložená"); else if (r && !r.cancel) toast("Zálohu se nepodařilo uložit");
      return;
    }
    if (IS_LINUX()) { window.webkit.messageHandlers.biflovna.postMessage(JSON.stringify({ file: b64(text), name })); return; }   // okno samo oznámí, kam uložilo
    if (IS_ANDROID()) { await window.Capacitor.Plugins.Updater.sharePdf({ data: b64(text), name, mime: "application/json", title: "Uložit zálohu Biflovny" }); return; }
    const file = new File([text], name, { type: "application/json" });
    if (matchMedia("(pointer:coarse)").matches && navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title: "Záloha Biflovny" }); return; }
    const a = document.createElement("a"), url = URL.createObjectURL(file);
    a.href = url; a.download = name; document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
    toast("Záloha je stažená");
  } catch (e) { if (e && e.name !== "AbortError") toast("Zálohu se nepodařilo uložit"); }
}
async function importStats(file) {
  let b = null; try { b = JSON.parse(await file.text()); } catch (e) { /* není JSON */ }
  const data = b && b.app === "Biflovna" && b.kind === "zaloha" && b.data && typeof b.data === "object" ? b.data : null;
  const keys = data ? Object.keys(data).filter(k => !notBackup(k) && typeof data[k] === "string") : [];
  if (!keys.length) return toast("Tohle není záloha Biflovny");
  try { keys.forEach(k => JSON.parse(data[k])); } catch (e) { return toast("Záloha je poškozená"); }
  const d = new Date(b.date), from = isNaN(d) ? "" : ` z ${d.toLocaleDateString("cs-CZ")}`;
  if (!(await ask("Načíst zálohu?", `Statistiky, historie testů a nastavení se nahradí zálohou${from}. Co je teď v aplikaci, se přepíše.`, "Načíst"))) return;
  const old = []; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (!notBackup(k)) old.push(k); }
  try { keys.forEach(k => localStorage.setItem(k, data[k])); old.filter(k => !keys.includes(k)).forEach(k => localStorage.removeItem(k)); }
  catch (e) { return toast("Zálohu se nepodařilo načíst"); }
  CNT = +store.get("biflovna.count", 20) || 20;
  MODE = Object.assign({ exam: false, per: 0 }, store.get("biflovna.mode", {}));
  theme = store.get("biflovna.theme", null); applyTheme();
  if (S) ST = loadSubjectState(S);
  route(); toast("Záloha je načtená");
}

// ===================== UDÁLOSTI (delegace) =====================
document.addEventListener("click", e => {
  const el = e.target.closest("button,a"); if (!el) return;
  if (el.matches("#cnt button")) setCount(+el.dataset.n);
  else if (el.matches("#mode button")) setMode({ exam: el.dataset.m === "exam" });
  else if (el.matches("#lim button")) setMode({ per: +el.dataset.s });
  else if (el.matches(".chip[data-k]")) { const k = el.dataset.k; ST.off.has(k) ? ST.off.delete(k) : ST.off.add(k); saveSubjectState(ST); renderStartPane(); }
  else if (el.matches(".cg-h [data-g]")) {           // celá skupina témat najednou
    const ks = Object.entries(S.topics).filter(([, t]) => String(t.g ?? "") === el.dataset.g).map(([k]) => k), on = ks.every(k => !ST.off.has(k));
    ks.forEach(k => on ? ST.off.add(k) : ST.off.delete(k)); saveSubjectState(ST); renderStartPane();
  }
  else if (el.matches(".opt")) answer(+el.dataset.j, true);
  else if (el.matches("#dock button")) go(`#/s/${S.id}${el.dataset.t === "test" ? "" : "/" + el.dataset.t}`, true);
  else if (el.matches("#result .filter button")) renderReview(el.dataset.f);
  else if (el.matches(".toc a")) { e.preventDefault(); document.getElementById(el.getAttribute("href").slice(1))?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); }
  else switch (el.id) {
    case "bTheme": theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark"; store.set("biflovna.theme", theme); applyTheme(); break;
    case "bStart": case "bAgain": startTest(pick(CNT), MODE.exam, "test"); break;
    case "bWrong": startTest(pick(CNT, true), false, "wrong"); break;
    case "bAllTopics": if (ST.off.size) ST.off.clear(); else Object.keys(S.topics).forEach(k => ST.off.add(k)); saveSubjectState(ST); renderStartPane(); break;
    case "dlgOk": $("#dlg").close("ok"); break;
    case "dlgNo": $("#dlg").close(""); break;
    case "lbX": $("#lb").close(); break;
    case "bRetry": startTest(shuffle(T.items.filter(it => it.chosen !== it.ci).map(it => it.q)), false, "wrong"); break;
    case "bReset": ask("Vymazat statistiky?", `Smažou se statistiky odpovědí a historie testů předmětu „${S.name}“. Bez zálohy to nejde vrátit.`, "Vymazat", true).then(y => { if (y) { ST.stats = {}; saveSubjectState(ST); localStorage.removeItem(histKey()); renderStartPane(); } }); break;
    case "bExport": exportStats(); break;
    case "bImport": $("#impFile").value = ""; $("#impFile").click(); break;
    case "bSubmit": submitExam(); break;
    case "bBackTest": if (T) go(`#/s/${S.id}/${T.done ? "result" : "test"}`); break;
    case "bNext": step(1, true); break;
    case "bPrev": step(-1, true); break;
    case "bResume": go(`#/s/${S.id}/test`); break;
    case "bQuit": ask("Ukončit test?", T && T.exam ? "Zkouška se zahodí, nic se z ní neuloží." : "Odpovědi, které už máš, zůstanou ve statistikách.", "Ukončit test").then(y => { if (y) { T = null; stopTimer(); go(`#/s/${S.id}`, true); } }); break;
    case "bHome": go(`#/s/${S.id}`, true); break;
  }
});
document.addEventListener("keydown", e => {
  if ($("#quiz").classList.contains("hide") || $("#dlg").open || e.ctrlKey || e.metaKey || e.altKey) return;
  const k = e.key.toUpperCase(), map = { A: 0, B: 1, C: 2, D: 3, "1": 0, "2": 1, "3": 2, "4": 3 };
  if (k in map) { answer(map[k]); e.preventDefault(); }
  else if (e.key === "Enter" || e.key === "ArrowRight") { step(1); e.preventDefault(); }
  else if (e.key === "ArrowLeft" || e.key === "Backspace") { step(-1); e.preventDefault(); }
});
document.addEventListener("input", e => { if (e.target.id === "cntIn") { const v = parseInt(e.target.value, 10); if (v >= 1) setCount(v, true); } });
document.addEventListener("focusout", e => { if (e.target.id === "cntIn") setCount(CNT); });   // prázdné nebo nesmyslné pole ukáže počet, který test opravdu použije
document.addEventListener("change", e => { if (e.target.id === "impFile" && e.target.files && e.target.files[0]) importStats(e.target.files[0]); });
document.addEventListener("click", e => { if (e.target.id === "dlg") e.target.close(""); });      // klepnutí mimo okno = zrušit
document.addEventListener("click", e => {                                                        // obrázky v seminářích
  if (e.target.id === "lb" || e.target.id === "lbScroll") return $("#lb").close();
  if (e.target.id === "lbImg") {                       // přiblížit / oddálit, bod pod prstem zůstane uprostřed
    const im = e.target, rx = e.offsetX / im.clientWidth, ry = e.offsetY / im.clientHeight, z = !$("#lb").classList.contains("z"), b = $("#lbScroll");
    lbFit(z);
    if (z) { b.scrollLeft = rx * im.clientWidth - b.clientWidth / 2; b.scrollTop = ry * im.clientHeight - b.clientHeight / 2; }
    return;
  }
  const img = e.target.closest(".sf img"); if (img && !img.closest(".broken")) openLb(img);
});
document.addEventListener("keydown", e => { if ((e.key === "Enter" || e.key === " ") && e.target.matches?.(".sf img")) { e.preventDefault(); openLb(e.target); } });
$("#lb")?.addEventListener("close", () => { if (history.state && history.state.lb) history.back(); });
window.addEventListener("popstate", () => { if ($("#lb").open) $("#lb").close(); });
window.addEventListener("resize", () => { if ($("#lb").open) lbFit($("#lb").classList.contains("z")); });
window.addEventListener("hashchange", () => { if ($("#dlg").open) $("#dlg").close(""); route(); });

// ===================== AKTUALIZACE (GitHub Pages + Releases) =====================
// Obsah (otázky, výpisky) se stáhne sám a uloží pro offline. Nová verze aplikace → lišta s tlačítkem.
const IS_PC = () => !!(window.pywebview && window.pywebview.api);
const IS_ANDROID = () => !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
const IS_LINUX = () => !!(window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.biflovna);   // okno z balíčku .deb (linux/biflovna.py)
const IS_HOSTED = () => /github\.io$/.test(location.hostname);     // webová verze se aktualizuje přes service worker
const newer = (a, b) => { const x = a.split(".").map(Number), y = b.split(".").map(Number); for (let i = 0; i < 3; i++) if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) > (y[i] || 0); return false; };

function useContent(list) {                      // nahradí vestavěné předměty staženými
  const keep = SUBJECTS.splice(0);
  try { list.forEach(s => Biflovna.subject(s)); if (!SUBJECTS.length) throw 0; }
  catch (e) { SUBJECTS.splice(0, SUBJECTS.length, ...keep); return false; }
  SUBJECTS.sort((a, b) => a.name.localeCompare(b.name, "cs"));
  learnFor = null;
  return true;
}
function loadCachedContent() {
  const c = store.get("biflovna.content", null);
  if (c && c.date > CONTENT.date && c.minApp && !newer(c.minApp, APP_VERSION)) useContent(c.subjects);
}
function toast(msg) {
  $$(".toast").forEach(x => x.remove());             // nová zpráva nahradí starou, nepřekrývají se
  const t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); t.textContent = msg;
  document.body.appendChild(t); setTimeout(() => t.classList.add("out"), 3200); setTimeout(() => t.remove(), 3700);
}
function updateBar(title, text, btn, onGo) {
  $("#upd")?.remove();
  const bar = document.createElement("div"); bar.id = "upd"; bar.className = "upd";
  bar.innerHTML = `<div><b>${esc(title)}</b><span>${esc(text)}</span></div>
    <div class="row"><button class="btn ghost sm" id="updLater">Později</button><button class="btn primary sm" id="updGo">${esc(btn)}</button></div>`;
  document.body.appendChild(bar);
  $("#updLater").onclick = () => bar.remove();
  $("#updGo").onclick = onGo;
}
async function offerUpdate(v) {
  if (IS_PC()) {
    // PC: stáhne se samo na pozadí; nainstaluje se po zavření aplikace, nebo hned tlačítkem
    const r = await window.pywebview.api.prepare(v.pc).catch(e => ({ ok: false, error: String(e) }));
    if (!r || !r.ok) return;                       // zkusí se zase při příštím spuštění
    updateBar(`Biflovna ${v.version} je připravená`, "Nainstaluje se sama po zavření aplikace.", "Restartovat teď", async () => {
      $("#updGo").disabled = true; $("#updGo").textContent = "Instaluji…";
      await window.pywebview.api.apply();
    });
  } else if (IS_ANDROID()) {
    const U = window.Capacitor.Plugins && window.Capacitor.Plugins.Updater;
    updateBar(`Nová verze Biflovny ${v.version}`, "Stáhne se v aplikaci a pak jen potvrdíš instalaci.", "Aktualizovat", async () => {
      const b = $("#updGo"); b.disabled = true; b.textContent = "Stahuji…";
      if (!U) { location.href = v.android; return; }   // starší APK bez modulu → stažení v prohlížeči
      const h = await U.addListener("progress", p => { b.textContent = `Stahuji ${p.percent} %`; });
      try { await U.install({ url: v.android }); b.textContent = "Instalace…"; }
      catch (e) { b.disabled = false; b.textContent = "Zkusit znovu"; toast("Stažení se nepovedlo – zkontroluj internet."); }
      finally { h && h.remove && h.remove(); }
    });
  } else if (IS_LINUX() && v.linux) {
    updateBar(`Nová verze Biflovny ${v.version}`, "Stáhne se balíček .deb. Otevři ho a potvrď instalaci.", "Stáhnout", () => { location.href = v.linux; $("#upd")?.remove(); });
  } else if (IS_HOSTED()) {
    updateBar(`Nová verze Biflovny ${v.version}`, "Stačí klepnout, nic se neinstaluje.", "Aktualizovat", async () => {
      try { const r = await navigator.serviceWorker.getRegistration(); if (r) await r.update(); } catch (e) { /* načte se i bez toho */ }
      location.reload();
    });
  }
}
// ---- ukazatel v hlavičce: online/offline + jestli je to poslední verze (1× za spuštění dotaz na GitHub) ----
const NET = { s: "check", v: null, at: null };
function setNet(s, text) {
  NET.s = s; const el = $("#net"); if (!el) return;
  el.dataset.s = s; el.querySelector("span").textContent = text;
  el.title = s === "update" ? "Klepni pro aktualizaci" : s === "ok" ? "Máš nejnovější verzi" : s === "off" ? "Bez internetu – vše funguje z uloženého obsahu" : "Kontroluji GitHub…";
}
function netInfo() {
  if (NET.s === "update" && NET.v) return offerUpdate(NET.v);
  const c = store.get("biflovna.content", null), d = new Date(c && c.date > CONTENT.date ? c.date : CONTENT.date);
  const when = NET.at ? `, zkontrolováno ${NET.at.toLocaleTimeString("cs-CZ", { hour: "2-digit", minute: "2-digit" })}` : "";
  toast(`Verze ${APP_VERSION} · obsah z ${d.toLocaleDateString("cs-CZ")}${NET.s === "off" ? " · offline" : when}`);
}
// Kontrola běží při startu a pak potichu dál (každých 15 min a při návratu do okna), takže o nové verzi
// se appka dozví i bez restartu. Stejnou verzi nabídne jen jednou („Později“ platí).
const RECHECK_MS = 15 * 60 * 1000, REFOCUS_MS = 5 * 60 * 1000;
let updChecked = false, updBusy = false, updOffered = null;
async function checkUpdates(again) {
  if (updBusy || (updChecked && !again)) return;
  if (!UPDATE_URL || !navigator.onLine) { if (NET.s !== "update") setNet("off", `Offline · ${APP_VERSION}`); return; }
  updBusy = true;
  if (!updChecked) setNet("check", "Kontroluji…");     // další kontroly ukazatel nepřeblikávají
  updChecked = true;
  try {
    const ctl = new AbortController(); setTimeout(() => ctl.abort(), 8000);
    const v = await (await fetch(UPDATE_URL + "version.json?t=" + Date.now(), { cache: "no-store", signal: ctl.signal })).json();
    NET.at = new Date();
    const cur = store.get("biflovna.content", null), have = cur && cur.date > CONTENT.date ? cur : CONTENT;
    const inTest = /\/test$/.test(location.hash);      // rozdělaný test nový obsah nepřepíše, načte se při další kontrole
    if (!inTest && !IS_HOSTED() && v.contentHash !== have.hash && v.contentDate > have.date && !newer(v.minApp || "0.0.0", APP_VERSION)) {
      const list = await (await fetch(UPDATE_URL + "subjects.json?h=" + v.contentHash, { cache: "no-store" })).json();
      if (Array.isArray(list) && list.length) {
        store.set("biflovna.content", { hash: v.contentHash, date: v.contentDate, minApp: v.minApp || "0.0.0", subjects: list });
        if (useContent(JSON.parse(JSON.stringify(list)))) { route(); toast("Otázky a výpisky byly aktualizovány"); }
      }
    }
    if (newer(v.version, APP_VERSION)) {
      NET.v = v; setNet("update", `Nová verze ${v.version}`);
      if (updOffered !== v.version) { updOffered = v.version; offerUpdate(v); }
    } else setNet("ok", `Aktuální · ${APP_VERSION}`);
  } catch (e) {
    if (!again) updChecked = false;                    // nepovedlo se → zkusí se znovu, až bude síť
    if (NET.s !== "update") setNet("off", `Offline · ${APP_VERSION}`);
  } finally { updBusy = false; }
}
setInterval(() => { if (!document.hidden) checkUpdates(true); }, RECHECK_MS);
const recheckOnReturn = () => { if (updChecked && !document.hidden && (!NET.at || Date.now() - NET.at > REFOCUS_MS)) checkUpdates(true); };
document.addEventListener("visibilitychange", recheckOnReturn);
window.addEventListener("focus", recheckOnReturn);
window.addEventListener("online", () => checkUpdates(true));
window.addEventListener("offline", () => { if (NET.s !== "update") setNet("off", `Offline · ${APP_VERSION}`); });
document.addEventListener("click", e => { if (e.target.closest("#net")) netInfo(); });

// ===================== START =====================
document.addEventListener("DOMContentLoaded", () => {
  SUBJECTS.sort((a, b) => a.name.localeCompare(b.name, "cs"));
  loadCachedContent();
  if (navigator.standalone) document.documentElement.classList.add("ios-app");   // iPhone z plochy: stavový řádek má vždy bílé písmo
  applyTheme();
  route();
  if ("serviceWorker" in navigator && IS_HOSTED()) navigator.serviceWorker.register("sw.js").catch(() => {});
  // pywebview API je dostupné až po události pywebviewready
  if (window.pywebview) setTimeout(checkUpdates, 800);
  else {
    window.addEventListener("pywebviewready", () => { if (NET.v) offerUpdate(NET.v); else checkUpdates(); }, { once: true });
    setTimeout(checkUpdates, 1500);
  }
});
