
(() => {
"use strict";

/* ================= utils ================= */
const $ = s => document.querySelector(s);
const app = $("#app"), layer = $("#layer");
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const rnd = n => Math.floor(Math.random() * n);
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const uid = () => Math.random().toString(36).slice(2, 10);
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
  del(k) { try { localStorage.removeItem(k); } catch (e) {} }
};
const params = new URLSearchParams(location.search);
// per-tab identity in a room, so two tabs on one device are two players (survives reloads)
const tabStore = {
  get(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} }
};
const cleanName = n => String(n || "").replace(/\s+/g, " ").trim().slice(0, 16);
const CODE_CHARS = "ABCDEFGHJKMNPQRSTUVWXYZ";
const newCode = () => Array.from({ length: 4 }, () => CODE_CHARS[rnd(CODE_CHARS.length)]).join("");
const PREFIX = "earworm-v1-";
const RTC_OK = typeof RTCPeerConnection !== "undefined" || params.get("net") === "local";
const NO_RTC = () => L("Rooms don't work in this browser. Open Earworm in Safari or Chrome to start or join a room.", "이 브라우저에서는 방을 쓸 수 없어요. 사파리나 크롬에서 Earworm을 열어 주세요.");
const FAKE = params.get("yt") === "fake";      // test mode: a pretend player instead of YouTube
const half = n => n % 1 ? `${Math.floor(n) || ""}½` : String(n);
const mmss = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

const DEFAULTS = {
  split:    { deck: "usa", songs: 10 },
  timeline: { deck: "usa", play: "solo", goal: 8, lives: 3, clip: 12, year: "off" }
};
// both games can leave out decades
const ERAS = [["old", 0, 1989], ["90s", 1990, 1999], ["00s", 2000, 2009], ["10s", 2010, 2019], ["20s", 2020, 2099]];
const eraName = k => ({ old: L("'80s & before", "80년대까지"), "90s": L("'90s", "90년대"), "00s": L("'00s", "2000년대"), "10s": L("'10s", "2010년대"), "20s": L("'20s", "2020년대") })[k];
for (const k in DEFAULTS) DEFAULTS[k].eras = ERAS.map(e => e[0]);
const OPTS = { deck: ["usa", "kpop"], songs: [5, 10, 15], play: ["solo", "teams", "coop"], goal: [5, 8, 10, 12], lives: [2, 3, 5], clip: [12, 45, 0], year: ["off", "on"] };
const coerce = (k, v) => (OPTS[k] || []).find(o => String(o) === String(v));
const toggleEra = (set, v) => { if (!ERAS.some(e => e[0] === v)) return;
  const on = set.eras.includes(v) ? set.eras.filter(e => e !== v) : ERAS.map(e => e[0]).filter(e => e === v || set.eras.includes(e));
  if (on.length) set.eras = on; };
const fillSets = sets => { for (const k in DEFAULTS) sets[k] = Object.assign(JSON.parse(JSON.stringify(DEFAULTS[k])), sets[k]); return sets; };
const VERSUS_MAX = 8;
const freshSets = () => JSON.parse(JSON.stringify(DEFAULTS));
const MULT = { 1: 3, 2: 2, 3: 1 };
const TL_CLIP = 12, REVEAL_CLIP = 15;

/* ================= songs ================= */
const SONGS = {};
const SOUND_ALIKE = ["Gee", "APT.", "Blueming", "Ring Ding Dong", "Abracadabra", "BANG BANG BANG"];
const showT = s => L(s.t, s.tKo), showA = s => L(s.a, s.aKo);
for (const k in DECK) SONGS[k] = DECK[k].split("\n").map(s => s.trim()).filter(Boolean).map(line => {
  const [t, a, y, id, c] = line.split("|");
  // "~" marks a spelling that counts as right but is never shown, like "~하입보이"
  const tr = t.split(";").map(s => s.trim()).filter(Boolean), ta = tr.map(s => s.replace(/^~/, ""));
  const aa = a.split(";").map(s => s.trim()).filter(Boolean);
  const main = aa[0].split(" + ");
  const shown = main.length > 1 ? main.slice(0, -1).join(", ") + " & " + main[main.length - 1] : main[0];
  const koT = k === "usa" ? TITLE_KO.get(ta[0]) || [] : [], koA = main.flatMap(n => ARTIST_KO.get(n) || []);
  // Korean title from the deck, e.g. "봄날 (Spring Day)"; skipped where it only spells out the English
  const kt = k === "kpop" && !SOUND_ALIKE.includes(ta[0]) && tr.find(x => x[0] !== "~" && /[\uac00-\ud7a3]/.test(x));
  const ka = main.map(n => KOREAN_ACTS.get(n) || n);
  return { t: ta[0], tKo: kt ? `${kt} (${ta[0]})` : ta[0], aKo: ka.join(", "), ta: [...new Set([...ta, ...koT])], a: shown, aa: [...new Set([...aa, shown, ...main, ...koA])], y: Number(y), id: (id || "").trim(),
           c: c ? c.split(",").map(Number).filter(n => isFinite(n)) : null };
});

/* answer matching: forgiving about case, accents, punctuation, "the", featured artists and small typos */
function normFull(s) {
  return String(s || "").toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").normalize("NFC")
    .replace(/&/g, " and ").replace(/\+/g, " and ").replace(/\$/g, "s").replace(/^\s*(the|더)\s+/, "")
    .replace(/[^a-z0-9\uac00-\ud7a3\u4e00-\u9fff]/g, "");
}
function norm(s) {
  s = String(s || "").toLowerCase().replace(/[\(\[].*?[\)\]]/g, " ").replace(/\s(feat\.?|ft\.?|featuring)\s.*$/, " ");
  return normFull(s);
}
function lev(a, b) {
  if (Math.abs(a.length - b.length) > 4) return 99;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    for (let j = 1; j <= b.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[b.length];
}
const slack = n => n <= 3 ? 0 : n <= 6 ? 1 : Math.min(4, Math.floor(n / 5));
function same(guess, answer) {
  const gs = [norm(guess), normFull(guess)].filter(Boolean), as = [norm(answer), normFull(answer)].filter(Boolean);
  for (const g of gs) for (const a of as) {
    if (g === a) return true;
    if (/[\uac00-\ud7a3]/.test(a)) {           // Korean spellings: one letter off is fine in longer answers
      if (a.length >= 5 && lev(g, a) <= 1) return true;
      continue;
    }
    if (a.length >= 4 && lev(g, a) <= slack(a.length)) return true;
  }
  return false;
}
function matchList(guess, list, split) {
  if (!String(guess || "").trim()) return false;
  if (list.some(a => same(guess, a))) return true;
  if (!split) return false;
  // "Bruno Mars and Mark Ronson" -> try each name on its own
  const parts = String(guess).replace(/([\uac00-\ud7a3])(?:하고|이랑|랑|와|과)\s+/g, "$1, ").split(/\s*(?:,|&|\+|\band\b|\bx\b|\bwith\b|\bfeat\.?|\bft\.?|\bfeaturing\b)\s*/i).filter(p => p.trim().length > 1);
  return parts.length > 1 && parts.some(p => list.some(a => same(p, a)));
}
const yearPts = (guess, y) => { const n = parseInt(guess, 10); if (!isFinite(n)) return 0; const d = Math.abs(n - y); return d === 0 ? 1 : d <= 2 ? 0.5 : 0; };
function autoMark(song, ans) {
  if (!ans) return { a: false, t: false, y: 0 };
  return { a: matchList(ans.a, song.aa, true), t: matchList(ans.t, song.ta, false), y: yearPts(ans.y, song.y) };
}
const songKey = (deck, i) => { const s = SONGS[deck][i]; return deck + ":" + norm(s.t) + "-" + norm(s.aa[0]); };

/* ================= state ================= */
let S = null;      // shared game state; the host (or the single phone) is the source of truth
let ME = null;     // my player id in a room; null when everyone shares one phone
let ROLE = null;   // 'pass' | 'host' | 'guest'
const U = {
  screen: "home", pick: null, err: "", net: "",
  pp: [],
  sets: Object.assign(freshSets(), store.get("earworm-sets", {})),
  name: store.get("earworm-name", ""),
  key: store.get("earworm-ytkey", null) ?? store.get("rewind-ytkey", ""),   // Rewind on the same site may already have one
  joinCode: (params.get("room") || "").toUpperCase().replace(/[^A-Z]/g, "").slice(0, 4),
  drafts: {}, sheet: null, peek: false, autoPlayed: ""
};
if (U.joinCode) U.screen = "join";
fillSets(U.sets);

/* ================= decks ================= */
const badSet = () => new Set(store.get("earworm-bad", []));
const playable = (deck, i) => FAKE || !!SONGS[deck][i].id || !!U.key;
const inEras = (song, eras) => !eras || ERAS.some(([k, a, b]) => eras.includes(k) && song.y >= a && song.y <= b);
const poolSize = (deck, eras) => SONGS[deck].filter(s => inEras(s, eras)).length;
function playableCount(deck, eras) { const bad = badSet(); return SONGS[deck].filter((s, i) => inEras(s, eras) && playable(deck, i) && !bad.has(songKey(deck, i))).length; }
function makeQueue(deck, eras) {
  const seen = new Set(store.get("earworm-seen-" + deck, [])), bad = badSet();
  const all = [...SONGS[deck].keys()].filter(i => inEras(SONGS[deck][i], eras) && playable(deck, i) && !bad.has(songKey(deck, i)));
  return shuffle(all.filter(i => !seen.has(songKey(deck, i)))).concat(shuffle(all.filter(i => seen.has(songKey(deck, i)))));
}
function markSeen(deck, i) {
  const k = songKey(deck, i);
  let s = store.get("earworm-seen-" + deck, []);
  if (!s.includes(k)) s.push(k);
  if (s.length >= SONGS[deck].length - 5) s = [k];
  store.set("earworm-seen-" + deck, s);
}
const curIdx = g => g.q[g.qi];
const curSong = g => SONGS[g.deck][curIdx(g)];
const curKey = g => songKey(g.deck, curIdx(g));

/* ================= players ================= */
const player = id => S && S.players.find(p => p.id === id);
const nm = id => { const p = player(id); return p ? p.name : "?"; };
const online = id => { const p = player(id); return !!(p && p.on); };
// may this device act for player `pid`?
const mine = pid => ROLE === "pass" || ME === pid || (ROLE === "host" && !online(pid));
const isHostDevice = () => ROLE !== "guest";
function uniqueName(n) {
  let base = n || L("Player", "플레이어"), out = base, k = 2;
  while (S.players.some(p => p.name.toLowerCase() === out.toLowerCase())) out = base + " " + k++;
  return out;
}

/* ================= game setup ================= */
const INIT = {
  split(roster, set) {
    const q = makeQueue(set.deck, set.eras);
    const g = { type: "split", roster, deck: set.deck, q, qi: 0, n: 1, songs: Math.min(set.songs, q.length),
      stage: 1, played: 0, vid: "", ans: {}, more: {}, marks: {}, score: {}, phase: "guess", got: {} };
    roster.forEach(p => { g.score[p] = 0; g.got[p] = 0; });
    return g;
  },
  timeline(roster, set) {
    const q = makeQueue(set.deck, set.eras);
    const sides = set.play === "coop" ? [{ id: "all", ids: roster.slice() }]
      : set.play === "teams" ? [0, 1].map(t => ({ id: "t" + t, ids: roster.filter(p => ((player(p) || {}).team || 0) === t) }))
      : roster.map(p => ({ id: p, ids: [p] }));
    const g = { type: "timeline", play: set.play, roster, sides, deck: set.deck, q, qi: 0, goal: set.goal, clip: set.clip, year: set.year === "on",
      lives: set.play === "coop" ? set.lives : 0, maxLives: set.lives + 2, lines: {}, tokens: {},
      at: 0, phase: "listen", played: 0, vid: "", pos: null, ok: false, named: false, exact: false, bonus: null, guess: {}, turns: 0 };
    sides.forEach(s => { g.lines[s.id] = q.length > g.qi ? [q[g.qi++]] : []; g.tokens[s.id] = 0; });
    return g;
  }
};
// a side is one player, one team, or everyone in co-op. Each side has one timeline.
const tlSides = g => g.sides || (g.sides = g.roster.map(p => ({ id: p, ids: [p] })));
const tlSide = g => { const s = tlSides(g); return s[g.at % s.length]; };
const tlPid = g => tlSide(g).id;
const teamName = t => t ? L("Team Cassette", "테이프팀") : L("Team Vinyl", "LP팀");
const sideName = (g, id) => id === "all" ? L("Everyone", "모두") : id === "t0" || id === "t1" ? teamName(id === "t1" ? 1 : 0) : nm(id);
const smallTeam = list => list.filter(p => p.team === 1).length < list.filter(p => p.team !== 1).length ? 1 : 0;
function splitTeams(list) { shuffle(list.slice()).forEach((p, i) => p.team = i % 2); }
// what stops this group from starting, or ""
function startProblem(mode, set, list) {
  const n = list.length, m = MODES[mode];
  if (n < m.min) return L("Add a player", "참가자를 추가하세요");
  if (n > m.max) return L(`${m.name} supports up to ${m.max} players`, `최대 ${m.max}명까지 할 수 있어요`);
  if (mode === "timeline" && set.play === "solo" && n > VERSUS_MAX) return L(`Versus is for up to ${VERSUS_MAX} players. Pick teams or co-op`, `개인전은 ${VERSUS_MAX}명까지예요. 팀전이나 협동을 고르세요`);
  if (mode === "timeline" && set.play === "teams") {
    const b = list.filter(p => p.team === 1).length;
    if (n < 4) return L("Teams need at least 4 players", "팀전은 4명부터 할 수 있어요");
    if (b < 2 || n - b < 2) return L("Each team needs at least 2 players", "팀마다 2명은 있어야 해요");
  }
  const ready = playableCount(set.deck, set.eras);
  if (ready < 20) return U.key || FAKE ? L(`Only ${ready} songs in those decades. Pick more`, `고른 시대에 노래가 ${ready}곡뿐이에요. 시대를 더 고르세요`)
    : L(`Only ${ready} songs from those decades play without a YouTube key. Pick more decades or add a key`, `고른 시대에서 유튜브 키 없이 나오는 노래가 ${ready}곡뿐이에요. 시대를 더 고르거나 키를 넣으세요`);
  return "";
}
const lineSongs = (g, p) => (g.lines[p] || []).map(i => SONGS[g.deck][i]);
function startGame() {
  const roster = S.players.map(p => p.id);
  S.stage = "play";
  S.g = INIT[S.mode](roster, S.sets[S.mode]);
  const g = S.g;
  if (g.qi >= g.q.length || (g.type === "split" && g.songs < 1)) S.stage = "over";
}

/* split helpers */
const ssOpen = g => g.roster.filter(p => !g.ans[p]);
function ssCheck(g) {
  const open = ssOpen(g);
  if (!open.length) return ssReveal(g);
  if (open.every(p => g.more[p])) { g.stage++; g.more = {}; g.played = 0; }
}
function ssReveal(g) {
  const song = curSong(g);
  g.marks = {}; g.roster.forEach(p => g.marks[p] = autoMark(song, g.ans[p]));
  g.phase = "reveal";
}
const ssPts = (g, p) => { const a = g.ans[p], m = g.marks[p]; return a && m ? ((m.a ? 1 : 0) + (m.t ? 1 : 0) + m.y) * MULT[a.at] : 0; };
function ssFresh(g) { g.stage = 1; g.played = 0; g.vid = ""; g.ans = {}; g.more = {}; g.marks = {}; g.phase = "guess"; }

/* timeline helpers */
function tlFits(g, p, pos, y) {
  const L = lineSongs(g, p), prev = L[pos - 1], next = L[pos];
  return (!prev || prev.y <= y) && (!next || y <= next.y);
}
function tlFresh(g) { g.phase = "listen"; g.played = 0; g.vid = ""; g.pos = null; g.ok = false; g.named = false; g.exact = false; g.bonus = null; g.guess = {}; }
function tlAdd(g, id, i) {
  const line = g.lines[id], y = SONGS[g.deck][i].y; let at = line.findIndex(x => SONGS[g.deck][x].y > y);
  line.splice(at < 0 ? line.length : at, 0, i);
}
function tlNextSong(g) { g.qi++; tlFresh(g); if (g.qi >= g.q.length) S.stage = "over"; }

/* ================= reducer (runs on the host / the single phone) ================= */
function apply(a, from) {
  if (!S || !a || typeof a.type !== "string") return;
  const host = ROLE === "pass" || from === S.hostId;
  const may = pid => ROLE === "pass" || from === pid || (from === S.hostId && !online(pid));
  const g = S.g;
  const v = a.v;

  /* ---- lobby / meta ---- */
  switch (a.type) {
    case "setMode": if (host && S.stage === "lobby" && MODES[v]) S.mode = v; return;
    case "set": {
      if (!host || S.stage !== "lobby" || !(a.k in DEFAULTS[S.mode])) return;
      const val = coerce(a.k, v); if (val !== undefined) S.sets[S.mode][a.k] = val;
      return;
    }
    case "era": if (host && S.stage === "lobby") toggleEra(S.sets[S.mode], v); return;
    case "team": { const p = player(v); if ((host || from === v) && p && S.stage === "lobby") p.team = p.team ? 0 : 1; return; }
    case "shuffleTeams": if (host && S.stage === "lobby") splitTeams(S.players); return;
    case "kick": {
      if (!host || v === S.hostId || S.stage !== "lobby") return;
      S.players = S.players.filter(p => p.id !== v);
      const c = Net.conns.get(v); if (c) { try { c.send({ t: "kicked" }); } catch (e) {} setTimeout(() => { try { c.close(); } catch (e) {} }, 200); Net.conns.delete(v); }
      return;
    }
    case "start":
      if (host && S.stage === "lobby" && !startProblem(S.mode, S.sets[S.mode], S.players)) startGame();
      return;
    case "again": if (host && S.stage === "over") startGame(); return;
    case "lobby": if (host) { S.stage = "lobby"; S.g = null; } return;
    case "drop": if (host && g && S.stage === "play") dropPlayer(v); return;
  }
  if (!g || S.stage !== "play") return;

  /* ---- SPLIT SECOND ---- */
  if (g.type === "split") {
    switch (a.type) {
      case "ssPlayed": if (host && g.phase === "guess") { g.played++; if (a.val) g.vid = String(a.val).slice(0, 20); } break;
      case "ssGuess": {
        const val = a.val || {};
        if (g.phase !== "guess" || !g.played || !g.roster.includes(v) || !may(v) || g.ans[v]) break;
        const ans = { a: String(val.a || "").trim().slice(0, 60), t: String(val.t || "").trim().slice(0, 60), y: String(val.y || "").replace(/\D/g, "").slice(0, 4), at: g.stage };
        if (!ans.a && !ans.t && !ans.y) break;
        g.ans[v] = ans; delete g.more[v]; ssCheck(g);
        break;
      }
      case "ssMore":
        if (g.phase !== "guess" || !g.played || !g.roster.includes(v) || !may(v) || g.ans[v]) break;
        if (g.stage < 3) g.more[v] = true; else g.ans[v] = { a: "", t: "", y: "", at: 3, none: true };
        ssCheck(g);
        break;
      case "ssMark": {
        const m = g.marks[v];
        if (!host || g.phase !== "reveal" || !m || !g.ans[v] || g.ans[v].none) break;
        if (a.k === "a" || a.k === "t") m[a.k] = !m[a.k];
        else if (a.k === "y") m.y = m.y === 1 ? 0.5 : m.y === 0.5 ? 0 : 1;
        break;
      }
      case "ssNext":
        if (!host || g.phase !== "reveal") break;
        g.roster.forEach(p => { const pts = ssPts(g, p); g.score[p] = (g.score[p] || 0) + pts; if (pts) g.got[p] = (g.got[p] || 0) + 1; });
        if (g.n >= g.songs || g.qi + 1 >= g.q.length) { S.stage = "over"; break; }
        g.n++; g.qi++; ssFresh(g);
        break;
      case "ssBad":   // this song won't play on the host's phone: swap in the next one
        if (!host || g.phase !== "guess" || v !== curKey(g)) break;
        g.qi++; ssFresh(g);
        if (g.qi >= g.q.length) { if (g.n > 1) { g.songs = g.n - 1; } S.stage = "over"; }
        break;
    }
    return;
  }

  /* ---- TIMELINE ---- */
  if (g.type === "timeline") {
    const cur = tlPid(g), maySide = tlSide(g).ids.some(may);
    switch (a.type) {
      case "tlPlayed": if (host && g.phase === "listen") { g.played++; if (a.val) g.vid = String(a.val).slice(0, 20); } break;
      case "tlPlace": {
        const pos = Number(v), L = g.lines[cur] || [], val = a.val || {};
        if (g.phase !== "listen" || !g.played || !maySide || !(pos >= 0 && pos <= L.length)) break;
        const song = curSong(g);
        g.pos = pos; g.ok = tlFits(g, cur, pos, song.y);
        g.guess = { a: String(val.a || "").trim().slice(0, 60), t: String(val.t || "").trim().slice(0, 60), y: g.year ? String(val.y || "").replace(/\D/g, "").slice(0, 4) : "" };
        g.named = matchList(g.guess.a, song.aa, true) && matchList(g.guess.t, song.ta, false);
        g.exact = g.ok && !!g.guess.y && Number(g.guess.y) === song.y;
        // exact year: co-op wins back a life, everyone else gets the next song as a free card
        if (g.exact && g.play !== "coop" && L.length + 1 < g.goal && g.qi + 1 < g.q.length) g.bonus = g.q[g.qi + 1];
        g.phase = "reveal";
        break;
      }
      case "tlMark": if (host && g.phase === "reveal" && (g.guess.a || g.guess.t)) g.named = !g.named; break;
      case "tlSkip":
        if (g.phase !== "listen" || !maySide || !(g.tokens[cur] > 0)) break;
        g.tokens[cur]--; tlNextSong(g);
        break;
      case "tlNext": {
        if (g.phase !== "reveal" || !(host || maySide)) break;
        const L = g.lines[cur];
        if (g.ok) tlAdd(g, cur, curIdx(g)); else if (g.play === "coop") g.lives--;
        if (g.exact && g.play === "coop") g.lives = Math.min(g.maxLives, g.lives + 1);
        if (g.bonus != null) { tlAdd(g, cur, g.bonus); g.qi++; }
        if (g.named) g.tokens[cur] = Math.min(5, (g.tokens[cur] || 0) + 1);
        g.turns++;
        if (L.length >= g.goal) { g.winner = cur; S.stage = "over"; break; }
        if (g.play === "coop" && g.lives <= 0) { g.lost = true; S.stage = "over"; break; }
        g.at = (g.at + 1) % tlSides(g).length;
        tlNextSong(g);
        break;
      }
      case "tlBad":
        if (!host || g.phase !== "listen" || v !== curKey(g)) break;
        tlNextSong(g);
        break;
    }
  }
}
function dropPlayer(pid) {
  const g = S.g; if (!g.roster.includes(pid)) return;
  if (g.type === "split") {
    g.roster = g.roster.filter(p => p !== pid);
    delete g.ans[pid]; delete g.more[pid]; delete g.marks[pid];
    if (!g.roster.length) { S.stage = "over"; return; }
    if (g.phase === "guess") ssCheck(g);
  } else {
    const sides = tlSides(g), idx = sides.findIndex(s => s.ids.includes(pid)), wasCur = idx === g.at % sides.length;
    g.roster = g.roster.filter(p => p !== pid);
    if (!g.roster.length) { S.stage = "over"; return; }
    sides[idx].ids = sides[idx].ids.filter(p => p !== pid);
    if (sides[idx].ids.length) return;            // the rest of the team plays on
    sides.splice(idx, 1);
    if (idx < g.at) g.at--;
    g.at = g.at % sides.length;
    if (wasCur) { const { played, vid } = g; tlFresh(g); g.played = played; g.vid = vid; }
  }
}

/* ================= YouTube =================
   Only the host's phone (or the single phone) plays sound. One hidden player is reused for every
   song so the browser's "tap to allow sound" permission sticks after the first tap.            */
async function ytApi(path, q) {
  const r = await fetch(`https://www.googleapis.com/youtube/v3/${path}?` + new URLSearchParams(Object.assign({}, q, { key: U.key })));
  if (!r.ok) throw { code: r.status === 403 ? "quota" : "api" };
  return r.json();
}
const fitsTitle = (title, song) => song.ta.some(t => normFull(title).includes(normFull(t)) || normFull(title).includes(norm(t)));
async function resolveId(song, key, avoid) {
  const cache = store.get("earworm-vid", {});
  if (cache[key] && cache[key] !== avoid) return cache[key];
  if (FAKE) return song.id || "fake";
  if (!U.key) { if (song.id && song.id !== avoid) return song.id; throw { code: "nokey" }; }
  if (song.id && song.id !== avoid) {
    try {
      const r = await ytApi("videos", { part: "snippet,status", id: song.id }), it = r.items && r.items[0];
      if (it && it.status.embeddable !== false && fitsTitle(it.snippet.title, song)) { cache[key] = song.id; store.set("earworm-vid", cache); return song.id; }
    } catch (e) { return song.id; }      // key problem or quota: trust the saved video
  }
  const r = await ytApi("search", { part: "snippet", type: "video", videoEmbeddable: "true", maxResults: 10, q: `${/[\uac00-\ud7a3]/.test(song.tKo) ? song.aKo + " " + song.tKo : song.aa[0].split(" + ")[0] + " " + song.t} official` });
  const items = (r.items || []).filter(it => it.id && it.id.videoId && it.id.videoId !== avoid && fitsTitle(it.snippet.title, song));
  const art = normFull(song.aa[0].split(" + ")[0]);
  const score = it => { const ch = normFull(it.snippet.channelTitle), t = it.snippet.title.toLowerCase();
    return (ch.includes(art) ? 3 : 0) + (ch.includes("vevo") || ch.endsWith("topic") ? 2 : 0) + (/official/.test(t) ? 1 : 0) - (/cover|karaoke|lyrics?|reaction|live/.test(t) ? 4 : 0); };
  items.sort((x, y) => score(y) - score(x));
  if (!items.length) throw { code: "notfound" };
  cache[key] = items[0].id.videoId; store.set("earworm-vid", cache);
  return items[0].id.videoId;
}
const CHECK_VIDEO = "jNQXAC9IVRw";   // "Me at the zoo": a harmless clip for the one-time sound check
const Tune = {
  st: "idle", msg: "", key: "", id: "", dur: 0, unlocked: FAKE, p: null, pp: null, apiP: null,
  tok: 0, ctok: 0, err: null, t: null, log: [],
  set(st, msg) { this.st = st; this.msg = msg || ""; render(); },
  api() {
    if (this.apiP) return this.apiP;
    return this.apiP = new Promise((res, rej) => {
      if (window.YT && window.YT.Player) return res();
      const prev = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => { if (prev) prev(); res(); };
      const s = document.createElement("script"); s.src = "https://www.youtube.com/iframe_api";
      s.onerror = () => { this.apiP = null; rej({ code: "offline" }); };
      document.head.appendChild(s);
      setTimeout(() => rej({ code: "offline" }), 15000);
    });
  },
  player() {
    if (this.pp) return this.pp;
    return this.pp = this.api().then(() => new Promise(res => {
      const p = new YT.Player("ytp", {
        width: 320, height: 180, videoId: CHECK_VIDEO,
        playerVars: { playsinline: 1, controls: 0, disablekb: 1, rel: 0, fs: 0, iv_load_policy: 3, modestbranding: 1 },
        events: {
          onReady: () => { this.p = p; res(p); },
          onStateChange: e => { if (e.data === 1 && !this.unlocked) { this.unlocked = true; try { p.pauseVideo(); } catch (x) {} } },
          onError: e => { this.err = e.data; }
        }
      });
    }), e => { this.pp = null; throw e; });
  },
  until(fn, ms) {
    return new Promise((res, rej) => {
      const t0 = Date.now();
      const tick = () => {
        if (this.err != null) return rej({ code: this.err });
        let ok = false; try { ok = fn(); } catch (e) {}
        if (ok) return res();
        if (Date.now() - t0 > ms) return rej({ code: "timeout" });
        setTimeout(tick, 100);
      };
      tick();
    });
  },
  async prepare(song, key, avoid) {
    const tok = ++this.tok; this.halt();
    this.key = key; this.id = ""; this.dur = 0; this.err = null; this.set("load");
    try {
      const id = await resolveId(song, key, avoid);
      if (tok !== this.tok) return;
      if (FAKE) { await new Promise(r => setTimeout(r, 40)); if (tok !== this.tok) return; this.id = id || "fake"; this.dur = 210; this.set("ready"); return; }
      const p = await this.player();
      if (tok !== this.tok) return;
      if (!this.unlocked) {                     // the browser needs one real tap on the player before it allows sound
        this.set("lock");
        await this.until(() => this.unlocked, 36e5);
        if (tok !== this.tok) return;
        this.set("load");
      }
      this.err = null; this.id = id;
      p.mute(); p.loadVideoById({ videoId: id, startSeconds: 0 });
      // let it play silently until it's really running (any advert plays out here, muted)
      await this.until(() => p.getVideoData().video_id === id && p.getPlayerState() === 1 && p.getDuration() > 0 && p.getCurrentTime() > 0.4, 45000);
      if (tok !== this.tok) return;
      p.pauseVideo(); this.dur = p.getDuration(); this.set("ready");
    } catch (e) {
      if (tok !== this.tok) return;
      const code = e && e.code;
      const bad = [2, 5, 100, 101, 150, "notfound", "nokey"].includes(code);
      if (bad && this.id && U.key && !avoid) return this.prepare(song, key, this.id);   // try another upload of the song
      if (bad) { const b = store.get("earworm-bad", []); if (!b.includes(key)) b.push(key); store.set("earworm-bad", b); }
      this.set("err", bad ? L("This song won't play here. Skipping it…", "이 노래는 여기서 재생이 안 돼요. 다음 노래로 넘어갈게요…") : code === "offline" ? L("Couldn't reach YouTube. Check your internet connection.", "유튜브에 연결하지 못했어요. 인터넷 연결을 확인해 주세요.") : L("The song is taking too long to load.", "노래를 불러오는 데 너무 오래 걸려요."));
      if (bad) setTimeout(() => { if (S && S.g && S.stage === "play" && this.key === key && this.st === "err") act({ type: S.g.type === "split" ? "ssBad" : "tlBad", v: key }); }, 1200);
    }
  },
  halt() { this.ctok++; clearTimeout(this.t); if (this.p && !FAKE) { try { this.p.pauseVideo(); } catch (e) {} } if (this.st === "play") this.st = "ready"; },
  stop() { this.tok++; this.halt(); this.key = ""; this.id = ""; this.st = "idle"; },
  // play `secs` seconds from `start`, timed off the video clock so buffering never shortens a clip
  clip(start, secs) {
    if (this.st !== "ready" && this.st !== "play") return false;
    const tok = ++this.ctok; clearTimeout(this.t);
    start = Math.max(0, Math.round(start * 10) / 10);
    this.log.push({ key: this.key, start, secs });
    this.set("play");
    if (FAKE) { this.t = setTimeout(() => { if (tok === this.ctok) this.set("ready"); }, secs * 1000); return true; }
    const p = this.p, t0 = Date.now(), end = start + secs;
    try { p.seekTo(start, true); p.unMute(); p.setVolume(100); p.playVideo(); } catch (e) {}
    let began = false;
    const tick = () => {
      if (tok !== this.ctok) return;
      let t = 0, st = -1; try { t = p.getCurrentTime(); st = p.getPlayerState(); } catch (e) {}
      if (!began && st === 1 && t >= start - 1 && t < start + 1.5) began = true;
      if ((began && t >= end) || Date.now() - t0 > secs * 1000 + 10000) { try { p.pauseVideo(); p.mute(); } catch (e) {} this.set("ready"); return; }
      this.t = setTimeout(tick, 25);
    };
    tick();
    return true;
  }
};
function clipsFor(song, key) {
  const fix = store.get("earworm-times", {})[key];
  if (fix) return fix;
  if (song.c && song.c.length === 3) return song.c;
  const d = Tune.dur || 210, last = Math.max(0, d - 16);
  // the chorus usually lands about a third of the way in; then a later part, then the opening
  return [d * 0.31, d * 0.58, Math.max(6, d * 0.09)].map(x => Math.round(clamp(x, 0, last)));
}
function wantSong() {
  if (!S || S.stage !== "play" || !isHostDevice() || !S.g) return null;
  const g = S.g; if (g.qi >= g.q.length) return null;
  return { song: curSong(g), key: curKey(g) };
}
function syncTune() {
  const w = wantSong();
  if (!w) { if (Tune.key) Tune.stop(); }
  else if (w.key !== Tune.key) Tune.prepare(w.song, w.key);
  const box = $("#ytbox"); if (box) box.classList.toggle("on", !!w && Tune.st === "lock");
  // the answer is in: play the chorus for everyone
  const g = S && S.g;
  if (w && g && g.phase === "reveal" && U.autoPlayed !== w.key + g.n + g.turns && Tune.st === "ready") {
    U.autoPlayed = w.key + g.n + g.turns;
    if (U.longKey === w.key) return;              // a long clip already played it
    setTimeout(() => Tune.clip(clipsFor(w.song, w.key)[0], REVEAL_CLIP), 150);
  }
}

/* ================= networking =================
   Rooms are peer-to-peer (WebRTC via PeerJS). The host's phone holds the game;
   everyone else sends actions to it and receives the updated state.            */
const Net = { peer: null, conn: null, conns: new Map(), code: null, lost: false, retrying: false };

class Emitter { constructor() { this.h = {}; } on(e, f) { (this.h[e] = this.h[e] || []).push(f); return this; } emit(e, ...a) { (this.h[e] || []).forEach(f => f(...a)); } }
// Same-browser stand-in for PeerJS (?net=local): lets several tabs play a room with no internet.
const BUS = ("BroadcastChannel" in window) ? new BroadcastChannel("earworm-local-net") : null;
class FakeConn extends Emitter {
  constructor(peer, remote, cid) { super(); this.peer = peer; this.remote = remote; this.cid = cid; this.open = false; }
  send(d) { BUS.postMessage({ k: "d", to: this.remote, from: this.peer.id, cid: this.cid, d: JSON.parse(JSON.stringify(d)) }); }
  close() { if (!this.open) return; this.open = false; BUS.postMessage({ k: "x", to: this.remote, from: this.peer.id, cid: this.cid }); this.emit("close"); }
}
class FakePeer extends Emitter {
  constructor(id) {
    super(); this.id = typeof id === "string" ? id : "anon-" + uid(); this.conns = {};
    this.onmsg = ev => this.recv(ev.data); BUS.addEventListener("message", this.onmsg);
    setTimeout(() => this.emit("open", this.id), 20);
  }
  recv(m) {
    if (m.to !== this.id) return;
    const c = this.conns[m.cid];
    if (m.k === "c") {
      const nc = new FakeConn(this, m.from, m.cid); this.conns[m.cid] = nc; nc.open = true;
      this.emit("connection", nc); BUS.postMessage({ k: "a", to: m.from, from: this.id, cid: m.cid });
      setTimeout(() => nc.emit("open"), 0);
    } else if (m.k === "a" && c) { clearTimeout(c.t); c.open = true; c.emit("open"); }
    else if (m.k === "d" && c && c.open) c.emit("data", m.d);
    else if (m.k === "x" && c && c.open) { c.open = false; c.emit("close"); }
  }
  connect(id) {
    const cid = uid(), c = new FakeConn(this, id, cid); this.conns[cid] = c;
    BUS.postMessage({ k: "c", to: id, from: this.id, cid });
    c.t = setTimeout(() => this.emit("error", { type: "peer-unavailable" }), 1500);
    return c;
  }
  reconnect() {}
  destroy() { Object.values(this.conns).forEach(c => c.close()); BUS.removeEventListener("message", this.onmsg); }
}
/* ---- Relay rooms (default) ----
   Phones on different networks (wifi vs mobile data, guest wifi) often can't open a direct
   WebRTC link, so room messages go through public MQTT relays over secure websockets instead.
   Every phone connects to all the relays at once and messages are de-duplicated, so the room
   keeps working if one relay is down. Same peer/connection interface as PeerJS.               */
const RELAYS = params.get("relay") ? params.get("relay").split(",")
  : ["wss://broker.emqx.io:8084/mqtt", "wss://broker.hivemq.com:8884/mqtt", "wss://public:public@public.cloud.shiftr.io"];
const TOPIC = "ykbarros-party/v1/";
const enc = new TextEncoder(), dec = new TextDecoder();
const mqStr = s => { const b = enc.encode(s); return [b.length >> 8, b.length & 255, ...b]; };
function mqPacket(type, body) {
  const out = [type]; let n = body.length;
  do { let d = n % 128; n = Math.floor(n / 128); if (n) d |= 128; out.push(d); } while (n);
  return new Uint8Array([...out, ...body]);
}
// a minimal MQTT 3.1.1 client: connect, subscribe, publish (QoS 0), keepalive, auto-reconnect
class MqttLink {
  constructor(url, onMsg, onState) {
    const u = new URL(url);
    this.user = decodeURIComponent(u.username); this.pass = decodeURIComponent(u.password);
    u.username = ""; u.password = "";
    this.url = u.toString(); this.onMsg = onMsg; this.onState = onState;
    this.topics = new Set(); this.ready = false; this.dead = false; this.buf = new Uint8Array(0); this.pid = 1; this.wait = 1000;
    this.open();
  }
  open() {
    if (this.dead) return;
    let ws; try { ws = new WebSocket(this.url, "mqtt"); } catch (e) { return this.retry(); }
    this.ws = ws; ws.binaryType = "arraybuffer";
    ws.onopen = () => {
      const flags = 2 | (this.user ? 128 : 0) | (this.pass ? 64 : 0);
      const body = [...mqStr("MQTT"), 4, flags, 0, 45, ...mqStr("ew" + uid() + uid())];
      if (this.user) body.push(...mqStr(this.user));
      if (this.pass) body.push(...mqStr(this.pass));
      this.raw(mqPacket(0x10, body));
    };
    ws.onmessage = ev => this.feed(new Uint8Array(ev.data));
    ws.onclose = ws.onerror = () => {
      if (this.ws !== ws) return;
      this.ws = null; clearInterval(this.ping);
      if (this.ready) { this.ready = false; this.onState(); }
      this.retry();
    };
  }
  retry() { if (this.dead) return; clearTimeout(this.rt); this.rt = setTimeout(() => this.open(), this.wait); this.wait = Math.min(this.wait * 2, 8000); }
  raw(bytes) { try { if (this.ws && this.ws.readyState === 1) this.ws.send(bytes); } catch (e) {} }
  feed(chunk) {
    const b = new Uint8Array(this.buf.length + chunk.length); b.set(this.buf); b.set(chunk, this.buf.length);
    let i = 0;
    for (;;) {
      if (b.length - i < 2) break;
      let len = 0, mul = 1, j = i + 1, d;
      do { if (j >= b.length) { d = -1; break; } d = b[j++]; len += (d & 127) * mul; mul *= 128; } while (d & 128);
      if (d === -1 || j + len > b.length) break;
      this.packet(b[i] >> 4, b.subarray(j, j + len));
      i = j + len;
    }
    this.buf = b.slice(i);
  }
  packet(type, p) {
    if (type === 2) {                                          // CONNACK
      if (p[1] !== 0) { try { this.ws.close(); } catch (e) {} return; }
      this.wait = 1000;
      clearInterval(this.ping); this.ping = setInterval(() => this.raw(new Uint8Array([0xc0, 0])), 20000);
      if (this.topics.size) this.subscribe([...this.topics]); else { this.ready = true; this.onState(); }
    } else if (type === 9) {                                   // SUBACK
      if (!this.ready) { this.ready = true; this.onState(); }
    } else if (type === 3) {                                   // PUBLISH (QoS 0)
      const tl = (p[0] << 8) | p[1];
      try { this.onMsg(dec.decode(p.subarray(2 + tl))); } catch (e) {}
    }
  }
  subscribe(list) {
    const body = [this.pid >> 8, this.pid & 255]; this.pid = this.pid % 60000 + 1;
    list.forEach(t => body.push(...mqStr(t), 0));
    this.raw(mqPacket(0x82, body));
  }
  sub(t) { this.topics.add(t); if (this.ws && this.ws.readyState === 1) this.subscribe([t]); }
  pub(t, s) { if (this.ready) this.raw(mqPacket(0x30, [...mqStr(t), ...enc.encode(s)])); }
  close() { this.dead = true; clearTimeout(this.rt); clearInterval(this.ping); const ws = this.ws; this.ws = null; try { ws && ws.close(); } catch (e) {} }
}
class RelayConn extends Emitter {
  constructor(peer, remote, cid) {
    super(); this.peer = peer; this.remote = remote; this.cid = cid; this.open = false; this.seen = Date.now(); this.tick = Date.now();
    // keepalive: notice when the other phone has gone (no message for 15 seconds)
    this.hb = setInterval(() => {
      const now = Date.now();
      if (now - this.tick > 8000) this.seen = now;              // this phone was asleep; give the other side a fresh chance
      this.tick = now;
      if (!this.open) return;
      this.peer.post(this.remote, { k: "p", cid: this.cid });
      if (now - this.seen > 15000) this.close();
    }, 4000);
  }
  send(d) { this.peer.post(this.remote, { k: "d", cid: this.cid, d }); }
  close() {
    clearInterval(this.hb);
    if (!this.open) return; this.open = false;
    this.peer.post(this.remote, { k: "x", cid: this.cid });
    this.emit("close");
  }
}
class RelayPeer extends Emitter {
  constructor(id) {
    super();
    this.id = typeof id === "string" ? id : "anon-" + uid() + uid();
    this.host = typeof id === "string"; this.inst = uid(); this.conns = {}; this.opened = false; this.live = false; this.destroyed = false;
    this.seen = new Set(); this.order = [];
    this.links = RELAYS.map(u => new MqttLink(u, s => this.recv(s), () => this.state()));
    this.links.forEach(l => l.sub(TOPIC + this.id));
    this.failT = setTimeout(() => { if (!this.opened) this.emit("error", { type: "network" }); }, 10000);
  }
  state() {
    if (this.opened || this.destroyed || !this.links.some(l => l.ready)) return;
    this.opened = true; clearTimeout(this.failT);
    if (!this.host) { this.live = true; return this.emit("open", this.id); }
    // make sure nobody else is already hosting this room code
    this.post(this.id, { k: "who" });
    setTimeout(() => {
      if (this.destroyed) return;
      if (this.taken) this.emit("error", { type: "unavailable-id" });
      else { this.live = true; this.emit("open", this.id); }
    }, 1500);
  }
  post(to, m) {
    if (this.destroyed) return;
    m.to = to; m.from = this.id; m.inst = this.inst; m.mid = uid() + uid();
    const s = JSON.stringify(m);
    this.links.forEach(l => l.pub(TOPIC + to, s));
  }
  recv(s) {
    let m; try { m = JSON.parse(s); } catch (e) { return; }
    if (!m || m.to !== this.id || this.seen.has(m.mid)) return;
    this.seen.add(m.mid); this.order.push(m.mid);
    if (this.order.length > 600) this.seen.delete(this.order.shift());
    if (m.k === "who") { if (m.inst !== this.inst && this.live) this.post(this.id, { k: "taken", for: m.inst }); return; }
    if (m.k === "taken") { if (m.for === this.inst) this.taken = true; return; }
    if (m.from === this.id) return;
    const c = this.conns[m.cid];
    if (m.k === "c") {
      if (!this.live) return;
      if (c && c.open) { this.post(m.from, { k: "a", cid: m.cid }); return; }
      const nc = new RelayConn(this, m.from, m.cid); this.conns[m.cid] = nc; nc.open = true;
      this.emit("connection", nc); this.post(m.from, { k: "a", cid: m.cid });
      setTimeout(() => nc.emit("open"), 0);
      return;
    }
    if (!c) return;
    c.seen = Date.now();
    if (m.k === "a" && !c.open) { clearInterval(c.t); clearTimeout(c.t2); c.open = true; c.emit("open"); }
    else if (m.k === "d" && c.open) c.emit("data", m.d);
    else if (m.k === "x" && c.open) { c.open = false; clearInterval(c.hb); c.emit("close"); }
  }
  connect(id) {
    const cid = uid(), c = new RelayConn(this, id, cid); this.conns[cid] = c;
    const ask = () => this.post(id, { k: "c", cid });
    ask(); c.t = setInterval(ask, 1500);                       // repeat in case the first ask is missed
    c.t2 = setTimeout(() => { clearInterval(c.t); if (!c.open) clearInterval(c.hb); if (!c.open) this.emit("error", { type: "peer-unavailable" }); }, 9000);
    return c;
  }
  reconnect() {}
  destroy() {
    if (this.destroyed) return;
    Object.values(this.conns).forEach(c => { clearInterval(c.t); clearTimeout(c.t2); c.close(); });
    this.destroyed = true;
    setTimeout(() => this.links.forEach(l => l.close()), 300);  // let the goodbyes go out first
  }
}
async function loadPeer() {
  if (params.get("net") === "local" && BUS) return FakePeer;
  if (params.get("net") !== "p2p" && !params.get("peerhost")) return RelayPeer;   // ?net=p2p: direct WebRTC links via PeerJS
  if (window.Peer) return window.Peer;
  await new Promise((res, rej) => {
    const s = document.createElement("script");
    s.src = "https://cdn.jsdelivr.net/npm/peerjs@1.5.5/dist/peerjs.min.js";
    s.onload = res; s.onerror = () => rej(new Error(L("Couldn't load online rooms. Check your internet connection.", "방 기능을 불러오지 못했어요. 인터넷 연결을 확인해 주세요.")));
    document.head.appendChild(s);
  });
  return window.Peer;
}
function peerOpts() {
  const h = params.get("peerhost");               // for local testing against a self-hosted PeerServer
  if (!h) return { debug: 0 };
  const [host, port] = h.split(":");
  return { host, port: Number(port) || 9000, path: "/", secure: location.protocol === "https:", debug: 0 };
}
// hiccups talking to the room server (patchy wifi, phone waking up, busy server): worth another go
const FLAKY = ["network", "server-error", "socket-error", "socket-closed", "disconnected"];
const NO_SERVER = L("Couldn't reach the room server. Check this phone's internet connection (try switching between wifi and mobile data), then try again.", "방 서버에 연결하지 못했어요. 와이파이와 모바일 데이터를 바꿔 본 다음 다시 시도해 주세요.");
const retryWait = n => new Promise(r => setTimeout(r, 1200 * (n + 1)));
function hostRoom(code, keepCode, tries = 0, flaky = 0) {
  return loadPeer().then(P => new Promise((res, rej) => {
    let opened = false;
    const peer = new P(PREFIX + code, peerOpts());
    peer.on("open", () => { opened = true; Net.peer = peer; Net.code = code; res(code); });
    peer.on("error", e => {
      if (!opened) {
        try { peer.destroy(); } catch (x) {}
        if (e.type === "unavailable-id" && !keepCode) hostRoom(newCode()).then(res, rej);
        else if (e.type === "unavailable-id" && tries < 6) setTimeout(() => hostRoom(code, true, tries + 1).then(res, rej), 3000);
        else if (e.type === "unavailable-id") rej(new Error(L("Room " + code + " is still in use. Try again in a minute, or start a new room.", code + " 방을 아직 쓰는 중이에요. 1분 뒤에 다시 하거나 새 방을 만드세요.")));
        else if (FLAKY.includes(e.type) && flaky < 3) { U.net = L("Still trying to open a room…", "방을 여는 중이에요. 조금만 기다려 주세요…"); render(); retryWait(flaky).then(() => hostRoom(code, true, tries, flaky + 1)).then(res, rej); }
        else if (FLAKY.includes(e.type)) rej(new Error(NO_SERVER));
        else rej(new Error(e.type === "browser-incompatible" ? NO_RTC() : L("Couldn't open a room (", "방을 만들지 못했어요 (") + (e.type || e.message) + ")."));
      }
    });
    peer.on("disconnected", () => { setTimeout(() => { try { if (!peer.destroyed) peer.reconnect(); } catch (x) {} }, 1000); });
    peer.on("connection", conn => {
      conn.on("data", d => hostRecv(conn, d));
      conn.on("close", () => {
        if (conn.pid && Net.conns.get(conn.pid) === conn) {
          Net.conns.delete(conn.pid);
          const p = player(conn.pid); if (p) { p.on = false; commit(); }
        }
      });
      conn.on("error", () => {});
    });
  }));
}
function hostRecv(conn, d) {
  if (!S || !d || typeof d !== "object") return;
  if (d.t === "join") {
    const pid = String(d.pid || "").slice(0, 24) || uid();
    let p = player(pid);
    if (!p) {
      if (S.players.length >= 16) { conn.send({ t: "err", full: true, msg: "That room is full." }); return; }
      p = { id: pid, name: uniqueName(cleanName(d.name) || L("Player", "플레이어")), team: smallTeam(S.players), on: true };
      S.players.push(p);
    }
    p.on = true; conn.pid = pid;
    const old = Net.conns.get(pid);
    Net.conns.set(pid, conn);
    if (old && old !== conn) { try { old.close(); } catch (e) {} }
    conn.send({ t: "hello", pid });
    commit();
  } else if (d.t === "act" && conn.pid) { apply(d.a, conn.pid); commit(); }
  else if (d.t === "bye" && conn.pid) {
    if (S.stage === "lobby") S.players = S.players.filter(p => p.id !== conn.pid);
    else { const p = player(conn.pid); if (p) p.on = false; }
    Net.conns.delete(conn.pid); commit();
  }
}
function joinRoom(code, name, tries = 0) {
  return joinOnce(code, name).catch(e => {
    if (!e.flaky || tries >= (e.flaky === "soft" ? 1 : 3)) throw e;
    if (!S) { U.net = L(`Still trying to reach room ${code}…`, `${code} 방에 연결하는 중이에요. 조금만 기다려 주세요…`); render(); }
    return retryWait(tries).then(() => joinRoom(code, name, tries + 1));
  });
}
function joinOnce(code, name) {
  const pid = tabStore.get("earworm-pid-" + code) || uid();
  return loadPeer().then(P => new Promise((res, rej) => {
    let done = false;
    const peer = new P(peerOpts());
    const fail = (msg, flaky) => { if (done) return; done = true; clearTimeout(timer); try { peer.destroy(); } catch (e) {} const err = new Error(msg); err.flaky = flaky || false; rej(err); };
    const missing = L("Couldn't find room " + code + ". Check the code, and that the host has Earworm open on their screen.", code + " 방을 찾지 못했어요. 코드를 확인하고, 방장 폰에 Earworm이 켜져 있는지도 봐 주세요.");
    const timer = setTimeout(() => fail(missing, "soft"), 22000);
    peer.on("error", e => {
      if (e.type === "peer-unavailable") return fail(missing, "soft");
      if (!done) fail(e.type === "peer-unavailable" ? missing
        : e.type === "browser-incompatible" ? NO_RTC() : FLAKY.includes(e.type) ? NO_SERVER : L("Couldn't connect (", "연결하지 못했어요 (") + (e.type || e.message) + ").", FLAKY.includes(e.type));
    });
    peer.on("disconnected", () => { if (!done) fail(NO_SERVER, true); });
    peer.on("open", () => {
      const conn = peer.connect(PREFIX + code, { reliable: true });
      conn.on("open", () => conn.send({ t: "join", pid, name }));
      conn.on("data", d => {
        if (!d) return;
        if (d.t === "hello") {
          ME = d.pid; ROLE = "guest"; tabStore.set("earworm-pid-" + code, d.pid);
          if (!done) { done = true; clearTimeout(timer); if (Net.peer && Net.peer !== peer) { try { Net.peer.destroy(); } catch (e) {} } Net.peer = peer; Net.conn = conn; Net.code = code; Net.lost = false; res(); }
        } else if (d.t === "state") {
          if (S && S.code === d.S.code && (d.S.v || 0) < (S.v || 0)) return;   // relays can deliver an older copy late
          S = d.S; Net.lost = false; saveLocal(); render(); }
        else if (d.t === "err") fail(d.full ? L("That room is full.", "방이 꽉 찼어요.") : d.msg);
        else if (d.t === "kicked") { goHome(L("The host removed you from the room.", "방장이 나를 내보냈어요.")); }
        else if (d.t === "closed") { goHome(L("The host closed the room.", "방장이 방을 닫았어요.")); }
      });
      conn.on("close", () => {
        if (!done || Net.conn !== conn || ROLE !== "guest") return;
        Net.lost = true; render();
        if (!Net.retrying) { Net.retrying = true; setTimeout(() => { Net.retrying = false; if (Net.lost) reconnect(true); }, 1500); }
      });
    });
  }));
}
function reconnect(quiet) {
  if (ROLE !== "guest" || !Net.code) return;
  const me = player(ME);
  joinRoom(Net.code, me ? me.name : U.name).then(() => { if (!quiet) toast(L("Reconnected", "다시 연결됐어요")); render(); })
    .catch(e => { if (!quiet) toast(e.message); render(); });
}
function broadcast() {
  if (ROLE !== "host") return;
  for (const [, c] of Net.conns) { if (c.open) { try { c.send({ t: "state", S }); } catch (e) {} } }
}
function commit() {
  if (!S) return;
  S.v = (S.v || 0) + 1;
  saveLocal(); broadcast(); render();
}
function act(a) {
  if (ROLE === "guest") {
    if (Net.conn && Net.conn.open && !Net.lost) Net.conn.send({ t: "act", a });
    else toast(L("Not connected. Tap Reconnect.", "연결이 끊겼어요. 다시 연결을 눌러 주세요."));
    return;
  }
  apply(a, ME); commit();
}
function saveLocal() {
  if (!S) return;
  if (ROLE === "guest") store.set("earworm-save", { role: "guest", code: Net.code, mode: S.mode, t: Date.now() });
  else store.set("earworm-save", { role: ROLE, S, me: ME, t: Date.now() });
}
function teardown() {
  if (ROLE === "host") { for (const [, c] of Net.conns) { try { c.send({ t: "closed" }); } catch (e) {} } }
  if (ROLE === "guest" && Net.conn) { try { Net.conn.send({ t: "bye" }); } catch (e) {} }
  const p = Net.peer;
  setTimeout(() => { try { p && p.destroy(); } catch (e) {} }, 150);
  Net.peer = null; Net.conn = null; Net.conns = new Map(); Net.code = null; Net.lost = false;
}
function setRoomInUrl(code) {
  try { const u = new URL(location.href); if (code) u.searchParams.set("room", code); else u.searchParams.delete("room"); history.replaceState(null, "", u); } catch (e) {}
}
function goHome(msg) {
  teardown(); store.del("earworm-save");
  if (ROLE === "guest") { setRoomInUrl(""); U.joinCode = ""; }
  S = null; ME = null; ROLE = null; U.sheet = null; U.peek = false; U.screen = "home";
  render(); if (msg) toast(msg);
}

/* ================= views: pieces ================= */
const langCorner = () => `<div class="kblang corner" role="group" aria-label="Language / 언어">${langBtns()}</div>`;
const langTop = () => langCorner().replace("corner", "top");
const modeCard = k => {
  const m = MODES[k];
  return `<button class="mode" style="--mc:${m.color}" data-a="pick" data-v="${k}">
    <span class="swatch"></span><span class="blob"></span>
    <span class="name">${m.name}</span>
    <span class="pitch">${m.pitch}</span>
    <span class="ppl">${m.ppl}</span>
  </button>`;
};
const rulesBlock = k => `<ol class="rules">${MODES[k].rules.map(r => `<li><span>${r}</span></li>`).join("")}</ol>`;
const wait = t => `<div class="wait">${t}</div>`;
const hint = t => `<p class="hint">${t}</p>`;
const TEAM_BADGE = (p, a) => `<${a ? `button data-a="${a}" data-v="${p.id}"` : "span"} class="teambadge t${p.team || 0}">${teamName(p.team)}${a ? " ⇄" : ""}</${a ? "button" : "span"}>`;
const teamBar = canShuffle => `<div class="row"><span class="faint small grow">${L("Tap a team to switch sides.", "팀 이름을 누르면 상대 팀으로 옮겨요.")}</span>${canShuffle ? `<button class="ghost" data-a="shuffleTeams">${L("🔀 Shuffle", "🔀 섞기")}</button>` : ""}</div>`;
const teamsOn = (mode, set) => mode === "timeline" && set.play === "teams";
const count = n => n.toLocaleString("en-US");
const allReady = () => FAKE || !!U.key;
// shown on the phone that plays the music while it has no YouTube key
const keyNotice = (decks, eras) => { if (allReady()) return "";
  const sum = f => decks.reduce((n, d) => n + f(d, eras), 0);
  return `<button class="keynote" data-a="settings"><b>${L("Fewer songs without a YouTube key", "유튜브 키가 없어서 일부 노래만 나와요")}</b>
    <span>${L(`${count(sum(playableCount))} of ${count(sum(poolSize))} songs can play right now. Add a free key to unlock the rest.`, `지금은 ${count(sum(poolSize))}곡 중 ${count(sum(playableCount))}곡만 나와요. 무료 키를 넣으면 전부 들을 수 있어요.`)}</span></button>`; };
const deckPick = () => { const cur = U.sets.timeline.deck;
  return `<div class="decks" role="group" aria-label="${L("Songs", "노래")}">${Object.keys(DECKS).reverse().map(d => `<button data-a="deckPick" data-v="${d}" aria-pressed="${d === cur}"><b>${DECKS[d].name}</b><span>${L(`${count(playableCount(d))} songs`, `${count(playableCount(d))}곡`)}</span></button>`).join("")}</div>`; };
const seg = (k, opts, cur, editable, fmt) => `<div class="seg" role="group">${opts.map(o =>
  `<button data-a="set" data-k="${k}" data-v="${o}" aria-pressed="${String(o) === String(cur)}" ${editable ? "" : "disabled"}>${fmt ? fmt(o) : o}</button>`).join("")}</div>`;
function settingsBlock(mode, set, editable) {
  const r = [[L("Songs", "노래"), seg("deck", Object.keys(DECKS), set.deck, editable, o => DECKS[o].short)]];
  if (mode === "split") r.push([L("How many", "곡 수"), seg("songs", OPTS.songs, set.songs, editable)]);
  else {
    r.push([L("Play as", "방식"), seg("play", OPTS.play, set.play, editable, o => ({ solo: L("Versus", "개인전"), teams: L("Teams", "팀전"), coop: L("Co-op", "협동") })[o])]);
    r.push([L("Cards to win", "목표 카드 수"), seg("goal", OPTS.goal, set.goal, editable)]);
    if (set.play === "coop") r.push([L("Lives", "목숨"), seg("lives", OPTS.lives, set.lives, editable)]);
    r.push([L("Music", "노래 길이"), seg("clip", OPTS.clip, set.clip, editable, o => o ? L(`${o} sec`, `${o}초`) : L("Full song", "전곡"))]);
    r.push([L("Exact-year bonus", "연도 보너스"), seg("year", OPTS.year, set.year, editable, o => o === "on" ? L("On", "켜기") : L("Off", "끄기"))]);
  }
  const bonus = mode === "timeline" && set.year === "on" ? `<div class="faint small">${set.play === "coop" ? L("Guess the exact year in the right spot to win back a life.", "자리도 맞고 연도까지 정확하면 목숨을 하나 돌려받아요.") : L("Guess the exact year in the right spot to get a free card.", "자리도 맞고 연도까지 정확하면 카드를 한 장 더 받아요.")}</div>` : "";
  const eras = `<div class="stack" style="gap:8px"><span class="eyebrow">${L("Decades", "시대")}</span><div class="chips">${ERAS.map(([k]) => `<button class="chip ${set.eras.includes(k) ? "pick" : ""}" data-a="era" data-v="${k}" aria-pressed="${set.eras.includes(k)}" ${editable ? "" : "disabled"}>${eraName(k)}</button>`).join("")}</div></div>`;
  const total = poolSize(set.deck, set.eras);
  const note = `${bonus}${eras}<div class="faint small">${esc(DECKS[set.deck].blurb)}. ${L(`${count(total)} songs in these decades.`, `고른 시대에 ${count(total)}곡이 있어요.`)}</div>${isHostDevice() ? keyNotice([set.deck], set.eras) : ""}`;
  return `<div class="stack">${r.map(([l, c]) => `<div class="row wrap"><span class="eyebrow grow">${l}</span>${c}</div>`).join("")}${note}</div>`;
}
function topbar(info) {
  const bar = `<div class="gtop"><span class="mchip">${MODES[S.mode].name}</span><span class="info">${info}</span>
    <button class="icon-btn" data-a="rules" aria-label="${L(`Rules`, `규칙`)}">?</button><button class="icon-btn" data-a="menu" aria-label="${L(`Menu`, `메뉴`)}">⋯</button></div>`;
  return bar + netbar();
}
function netbar() {
  if (ROLE === "guest" && Net.lost) return `<div class="netbar"><span class="grow">${L(`Lost connection to the host.`, `방장과 연결이 끊겼어요.`)}</span><button class="ghost" data-a="reconnect">${L(`Reconnect`, `다시 연결`)}</button></div>`;
  if (ROLE === "host" && S.g) {
    const off = S.g.roster.filter(p => !online(p) && p !== ME);
    if (off.length) return `<div class="netbar"><span class="grow">${L(`${off.map(nm).map(esc).join(", ")} ${off.length > 1 ? "are" : "is"} offline. You can answer for them, or remove them in ⋯.`, `${off.map(nm).map(esc).join(", ")} 님의 연결이 끊겼어요. 대신 답해 주거나 ⋯에서 내보낼 수 있어요.`)}</span></div>`;
  }
  return "";
}
function handoff(to, sub, warn) {
  return `<div class="handoff"><div class="lbl">${sub || L("Pass the phone to", "폰을 넘겨주세요")}</div><div class="to">${esc(to)}</div>${warn ? `<div class="warn">${warn}</div>` : ""}</div>`;
}
const spectator = () => wait(L("You joined mid-game. You'll be in the next game.", "게임이 이미 시작됐어요. 다음 판부터 같이 해요."));
const inGame = () => ROLE === "pass" || S.g.roster.includes(ME);
const EQ = `<span class="eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span>`;
// the big play button (host's phone only)
function playBtn(action, label, sub, replay) {
  if (Tune.st === "play") return `<div class="player"><div class="playbtn busy" aria-live="polite">${EQ}<small>${L(`Playing`, `재생 중`)}</small></div>${action === "tlPlay" && S.g.clip !== 12 ? `<button class="ghost" data-a="tuneStop">${L(`■ Stop`, `■ 멈추기`)}</button>` : ""}</div>`;
  if (Tune.st === "err") return `<div class="player"><div class="playbtn busy"><span class="ic">⚠️</span></div><div class="err center">${esc(Tune.msg)}</div>
    <div class="row"><button class="ghost" data-a="tuneRetry">${L(`↻ Try again`, `↻ 다시 시도`)}</button><button class="ghost" data-a="tuneSkip">${L(`Skip this song`, `이 노래 넘기기`)}</button></div></div>`;
  if (Tune.st !== "ready") return `<div class="player"><div class="playbtn busy"><span class="ic">⏳</span><small>${Tune.st === "lock" ? L("Sound check", "소리 확인") : L("Loading song", "노래 불러오는 중")}</small></div></div>`;
  if (replay) return `<div class="row" style="justify-content:center"><button class="ghost" data-a="${action}">↻ ${label}</button></div>`;
  return `<div class="player"><button class="playbtn" data-a="${action}"><span class="ic">▶</span><b>${label}</b>${sub ? `<small>${sub}</small>` : ""}</button></div>`;
}
const scoreStrip = (ids, val, act, name = nm) => `<div class="scores">${ids.map(p => `<span class="sc-pill ${p === act ? "act" : ""}"><span class="tn">${esc(name(p))}</span><b>${val(p)}</b></span>`).join("")}</div>`;
const art = vid => vid ? `style="background-image:url('https://i.ytimg.com/vi/${esc(vid)}/hqdefault.jpg')"` : "";
const songCard = (song, vid) => `<div class="songcard"><div class="art" ${art(vid)}>${vid ? "" : "🎵"}</div><div class="grow" style="min-width:0">
  <div class="tt">${esc(showT(song))}</div><div class="ar">${esc(showA(song))}</div><div class="yr">${song.y}</div></div></div>`;

/* ================= views: screens ================= */
function homeView() {
  const sv = store.get("earworm-save", null);
  const resumable = sv && Date.now() - sv.t < 12 * 3600e3 && (sv.role === "guest" ? sv.code : sv.S);
  const resumeMode = resumable ? (sv.role === "guest" ? sv.mode : sv.S.mode) : null;
  return `<section class="screen">${langTop()}
    <div class="brand"><h1>Ear<i>worm</i></h1>
      <div class="ko">${L(`Name the hit from <b>one second</b> of it`, `<b>딱 1초</b> 듣고 노래 맞히기`)}</div></div>
    ${resumable ? `<button class="cta alt" data-a="resume">${L(`Resume ${MODES[resumeMode] ? MODES[resumeMode].name : ""} ${sv.role === "pass" ? "game" : "room"}`, `${sv.role === "pass" ? "하던 게임 이어 하기" : "방으로 돌아가기"} (${MODES[resumeMode] ? MODES[resumeMode].name : ""})`)}<span class="sub">${sv.role === "guest" ? L("Rejoin room ", "방 코드 ") + esc(sv.code) : sv.role === "host" ? L("Reopen your room ", "내 방 다시 열기 ") + esc(sv.S.code) : L("Pick up where you left off", "멈춘 곳부터 다시")}</span></button>` : ""}
    <div class="eyebrow">${L(`Pick your songs`, `노래 고르기`)}</div>
    ${deckPick()}${keyNotice(Object.keys(DECKS))}
    <div class="eyebrow">${L(`Pick a game`, `게임 고르기`)}</div>
    <div class="modes">${Object.keys(MODES).map(modeCard).join("")}</div>
    <div class="bottom"><button class="cta alt" data-a="goJoin">${L(`Join a room`, `방에 들어가기`)}<span class="sub">${L(`Got a 4-letter code from a friend?`, `친구에게 받은 알파벳 네 글자 코드가 있다면`)}</span></button>
      <button class="link" data-a="settings">${L(`⚙ YouTube settings`, `⚙ 유튜브 설정`)}</button></div>
  </section>`;
}
function modeView() {
  const k = U.pick, m = MODES[k];
  return `<section class="screen">${langCorner()}
    <button class="topback" data-a="home">${L(`← All games`, `← 게임 목록`)}</button>
    <div><div class="display" style="font-size:clamp(46px,15vw,76px);color:var(--accent)">${m.name}</div></div>
    <div class="dim" style="font-size:16px;line-height:1.4">${m.pitch}</div>
    <div class="card stack"><div class="eyebrow">${L(`How to play`, `게임 방법`)}</div>${rulesBlock(k)}</div>
    <div class="faint small">${L(`The music plays from one phone, so turn the volume up or connect a speaker.`, `음악은 폰 한 대에서만 나와요. 소리를 키우거나 스피커를 연결하세요.`)}</div>
    <div class="bottom">
      <button class="cta" data-a="goSetup">${L(`Play on one phone`, `폰 하나로 하기`)}<span class="sub">${L(`Pass it around the room`, `한 대를 돌려 가며 해요`)}</span></button>
      <button class="cta alt" data-a="goHost" ${RTC_OK ? "" : "disabled"}>${L(`Start a room`, `방 만들기`)}<span class="sub">${L(`Everyone answers on their own phone`, `각자 자기 폰으로 답해요`)}</span></button>
      ${RTC_OK ? "" : `<div class="faint small center">${NO_RTC()}</div>`}
    </div>
  </section>`;
}
function setupView() {
  const k = U.pick, m = MODES[k], set = U.sets[k], pp = U.pp;
  const prob = startProblem(k, set, pp), teams = teamsOn(k, set);
  return `<section class="screen">${langCorner()}
    <button class="topback" data-a="pick" data-v="${k}">${L(`← ${m.name} rules`, `← ${m.name} 규칙`)}</button>
    <div class="row"><h2 class="display grow" style="font-size:34px">${L(`Who's playing?`, `누가 하나요?`)}</h2></div>
    <div class="row"><input class="inp grow" id="newname" maxlength="16" placeholder="${L(`Add a name`, `이름 입력`)}" autocomplete="off" enterkeyhint="done" value="${esc(U.drafts.newname || "")}">
      <button class="ghost on" data-a="addName" style="padding:15px 18px">${L(`Add`, `추가`)}</button></div>
    <div class="plist">${pp.map(p => `<div class="p"><span class="nm">${esc(p.name)}</span>${teams ? TEAM_BADGE(p, "swapTeam") : ""}
      <button class="x" data-a="rmName" data-v="${p.id}" aria-label="${L(`Remove ${esc(p.name)}`, `${esc(p.name)} 님 빼기`)}">×</button></div>`).join("") || `<div class="faint small center">${L(`Add everyone who's playing. It works with 2 or more (or on your own for practice).`, `같이 할 사람을 모두 추가하세요. 혼자 연습할 수도 있어요.`)}</div>`}</div>
    ${teams && pp.length ? teamBar(true) : ""}
    <div class="card">${settingsBlock(k, set, true)}</div>
    <div class="bottom">
      ${prob && pp.length ? `<div class="err">${prob}.</div>` : ""}
      <button class="cta" data-a="startPass" ${prob ? "disabled" : ""}>${pp.length ? L("Start " + m.name, "시작하기") : L("Add a player", "참가자를 추가하세요")}</button>
    </div>
  </section>`;
}
function hostView() {
  const m = MODES[U.pick];
  return `<section class="screen">${langCorner()}
    <button class="topback" data-a="pick" data-v="${U.pick}">${L(`← ${m.name} rules`, `← ${m.name} 규칙`)}</button>
    <h2 class="display" style="font-size:38px">${L(`Start a room`, `방 만들기`)}</h2>
    <div class="dim">${L(`You'll get a 4-letter code. Friends open this page on their phones and type it in. Keep this screen open while you play: your phone runs the game and plays the music.`, `알파벳 네 글자 코드가 나와요. 친구들은 각자 폰에서 이 페이지를 열고 코드를 입력하면 돼요. 음악도 방장 폰에서 나오니까 끝날 때까지 이 화면을 켜 두세요.`)}</div>
    <div class="field"><label for="hostname">${L(`Your name`, `이름`)}</label><input class="inp" id="hostname" maxlength="16" autocomplete="off" value="${esc(U.drafts.hostname ?? U.name)}" placeholder="${L(`Your name`, `이름`)}"></div>
    ${U.err ? `<div class="err">${esc(U.err)}</div>` : ""}
    <div class="bottom"><button class="cta" data-a="createRoom">${L(`Create ${m.name} room`, `방 만들기`)}</button></div>
  </section>`;
}
function joinView() {
  return `<section class="screen">${langCorner()}
    <button class="topback" data-a="home">${L(`← Back`, `← 뒤로`)}</button>
    <h2 class="display" style="font-size:38px">${L(`Join a room`, `방에 들어가기`)}</h2>
    <div class="field"><label for="joincode">${L(`Room code`, `방 코드`)}</label><input class="inp code" id="joincode" maxlength="4" autocomplete="off" autocapitalize="characters" spellcheck="false" value="${esc(U.drafts.joincode ?? U.joinCode)}" placeholder="ABCD"></div>
    <div class="field"><label for="joinname">${L(`Your name`, `이름`)}</label><input class="inp" id="joinname" maxlength="16" autocomplete="off" value="${esc(U.drafts.joinname ?? U.name)}" placeholder="${L(`Your name`, `이름`)}"></div>
    ${U.err ? `<div class="err">${esc(U.err)}</div>` : ""}
    <div class="bottom">${RTC_OK ? "" : `<div class="err">${NO_RTC()}</div>`}<button class="cta" data-a="joinRoom" ${RTC_OK ? "" : "disabled"}>${L(`Join`, `들어가기`)}</button></div>
  </section>`;
}
function connectingView() {
  return `<section class="screen" style="justify-content:center">${wait(esc(U.net || L("Connecting…", "연결하는 중…")))}
    <button class="link" data-a="home">${L(`Cancel`, `취소`)}</button></section>`;
}
function lobbyView() {
  const m = MODES[S.mode], set = S.sets[S.mode], host = ROLE === "host";
  const n = S.players.length, prob = host ? startProblem(S.mode, set, S.players) : "", teams = teamsOn(S.mode, set);
  return `<section class="screen">
    <div class="gtop"><span class="eyebrow grow">${L(`Room code`, `방 코드`)}</span><button class="ghost" data-a="share">${L(`Share invite`, `초대하기`)}</button>${host ? `<button class="ghost" data-a="closeRoom">${L(`Close`, `닫기`)}</button>` : `<button class="ghost" data-a="leave">${L(`Leave`, `나가기`)}</button>`}</div>
    <div class="room-code">${esc(S.code)}</div>
    <div class="faint small center">${L(`Others join by opening this page and tapping <b>Join a room</b>.`, `친구들은 이 페이지에서 <b>방에 들어가기</b>를 누르면 돼요.`)}</div>
    ${netbar()}
    <div class="card tint stack">
      <div class="row"><div class="grow"><div class="eyebrow">${L(`Tonight's game`, `오늘의 게임`)}</div><div class="display" style="font-size:36px;color:var(--accent)">${m.name}</div></div>
        ${host ? `<button class="ghost" data-a="modePick">${L(`Change`, `바꾸기`)}</button>` : ""}</div>
      <div class="dim" style="line-height:1.4">${m.pitch}</div>
      <hr class="sep"><div class="eyebrow">${L(`Quick rules`, `간단 규칙`)}</div>${rulesBlock(S.mode)}
    </div>
    <div class="row"><span class="eyebrow grow">${L(`Players (${n})`, `참가자 ${n}명`)}</span></div>
    <div class="plist">${S.players.map(p => `<div class="p"><span class="dot ${p.on ? "" : "off"}"></span>
      <span class="nm">${esc(p.name)} ${p.id === S.hostId ? "👑" : ""} ${p.id === ME ? `<span class="you">${L(`(you)`, `(나)`)}</span>` : ""}</span>${teams ? TEAM_BADGE(p, host || p.id === ME ? "team" : "") : ""}
      ${host && p.id !== S.hostId ? `<button class="x" data-a="kick" data-v="${p.id}" aria-label="${L(`Remove ${esc(p.name)}`, `${esc(p.name)} 님 빼기`)}">×</button>` : ""}</div>`).join("")}</div>
    ${teams ? teamBar(host) : ""}
    <div class="card">${settingsBlock(S.mode, set, host)}</div>
    <div class="faint small center">${host ? L("The music plays from your phone. Turn it up!", "음악은 이 폰에서 나와요. 소리를 키우세요!") : L(`The music plays from ${esc(nm(S.hostId))}'s phone.`, `음악은 ${esc(nm(S.hostId))} 님 폰에서 나와요.`)}</div>
    <div class="bottom">
      ${prob ? `<div class="err">${prob}.</div>` : ""}
      ${host ? `<button class="cta" data-a="start" ${prob ? "disabled" : ""}>${L("Start " + m.name, "시작하기")}</button>`
             : wait(L(`Waiting for ${esc(nm(S.hostId))} to start`, `${esc(nm(S.hostId))} 님이 시작하길 기다리는 중`))}
    </div>
  ${langRow()}
  </section>`;
}

/* ---------- SPLIT SECOND ---------- */
const stageRow = g => `<div class="stage">${[1, 2, 3].map(s => `<span class="${s === g.stage ? "on" : s < g.stage ? "past" : ""}">${L(`${s} sec`, `${s}초`)}</span>`).join("")}</div>`;
function guessForm(g, pid) {
  const d = U.drafts, more = g.stage < 3
    ? L("Hear more", "더 듣고 답하기") + `<span class="sub">${L(`Next: ${g.stage + 1} seconds, ×${MULT[g.stage + 1]}`, `다음엔 ${g.stage + 1}초 · ×${MULT[g.stage + 1]}`)}</span>`
    : L("No idea", "모르겠어요");
  return `<div class="card gform">
    <div class="row"><span class="eyebrow grow">${ROLE === "pass" ? L(esc(nm(pid)) + "'s guess", esc(nm(pid)) + " 님의 답") : L("Your guess", "내 답")}</span><span class="pill">${L(`×${MULT[g.stage]} if right`, `맞히면 ×${MULT[g.stage]}`)}</span></div>
    <input class="inp" id="g-a" maxlength="60" autocomplete="off" autocapitalize="words" spellcheck="false" placeholder="${L(`Artist`, `가수`)}" value="${esc(d["g-a"] || "")}" enterkeyhint="next">
    <input class="inp" id="g-t" maxlength="60" autocomplete="off" autocapitalize="words" spellcheck="false" placeholder="${L(`Song title`, `노래 제목`)}" value="${esc(d["g-t"] || "")}" enterkeyhint="next">
    <div class="row"><input class="inp yr" id="g-y" inputmode="numeric" maxlength="4" autocomplete="off" placeholder="${L(`Year`, `연도`)}" value="${esc(d["g-y"] || "")}" enterkeyhint="done">
      <span class="faint small grow">${L(`Leave blank what you don't know.`, `모르는 칸은 비워 두세요.`)}</span></div>
    <div class="row"><button class="cta alt grow" data-a="ssMore" data-v="${pid}" style="padding:15px 10px;font-size:15px">${more}</button>
      <button class="cta grow" data-a="ssGuess" data-v="${pid}" style="padding:15px 10px;font-size:17px">${L(`Lock in`, `답 제출`)}</button></div>
  </div>`;
}
function statusChips(g) {
  return `<div class="chips">${g.roster.map(p => {
    const a = g.ans[p], w = g.more[p];
    return `<span class="chip ${a ? "done" : ""}">${a ? "🔒" : w ? "⏳" : "…"} ${esc(nm(p))}</span>`;
  }).join("")}</div>`;
}
function splitView() {
  const g = S.g, song = curSong(g), dev = isHostDevice();
  const lead = g.roster.slice().sort((a, b) => (g.score[b] || 0) - (g.score[a] || 0));
  let h = topbar(L(`Song ${g.n}/${g.songs} · ${DECKS[g.deck].short}`, `노래 ${g.n}/${g.songs} · ${DECKS[g.deck].short}`)) + scoreStrip(lead, p => half(g.score[p] || 0));
  if (g.phase === "guess") {
    h += stageRow(g);
    const label = L(`${g.stage} second${g.stage > 1 ? "s" : ""}`, `${g.stage}초`);
    if (!inGame()) return h + (dev ? playBtn("ssPlay", label, L("Play", "재생"), g.played > 0) : "") + spectator();
    if (ROLE === "pass") {
      if (!g.played) return h + playBtn("ssPlay", label, L("Everyone listen", "모두 들어 보세요")) + hint(g.stage === 1 ? L("One second of a big hit. Ready?", "히트곡을 딱 1초 들려드려요. 준비됐나요?") : L(`Nobody's sure yet. Here's <b>${label}</b> from a different part of the song.`, `아직 아무도 모르네요. 이번에는 다른 부분을 <b>${label}</b> 들어 보세요.`));
      const next = g.roster.find(p => !g.ans[p] && !g.more[p]);
      if (!U.peek) return h + handoff(nm(next), L("Pass the phone to", "폰을 넘겨주세요"), L("Everyone else, keep your guesses to yourself!", "나머지는 답을 말하지 마세요!"))
        + `<div class="bottom"><button class="cta" data-a="peek">${L(`Make my guess`, `답 적기`)}</button>${playBtn("ssPlay", L("Play it again", "다시 듣기"), "", true)}${statusChips(g)}</div>`;
      return h + guessForm(g, next) + playBtn("ssPlay", L("Play it again", "다시 듣기"), "", true);
    }
    // a room: the host's phone plays the music, everyone answers on their own phone
    if (dev) h += playBtn("ssPlay", label, g.played ? L("Play again", "다시 듣기") : L("Everyone listen", "모두 들어 보세요"), g.played > 0);
    if (!g.played) return h + (dev ? hint(g.stage === 1 ? L("Play the first second when everyone's listening.", "모두 준비되면 첫 1초를 틀어 주세요.") : L(`Nobody's sure yet. Play <b>${label}</b> from another part of the song.`, `아직 아무도 모르네요. 다른 부분을 <b>${label}</b> 틀어 주세요.`))
      : wait(L(`Listen to ${esc(nm(S.hostId))}'s phone`, `${esc(nm(S.hostId))} 님 폰에서 나오는 노래를 들으세요`))) + statusChips(g);
    const a = g.ans[ME];
    if (a) h += `<div class="banner neutral">${L(`<span class="big">Locked in</span>after ${a.at} second${a.at > 1 ? "s" : ""}`, `<span class="big">제출 완료</span>${a.at}초 듣고 제출`)}</div>`;
    else if (g.more[ME]) h += wait(L(`Waiting to hear ${g.stage + 1} seconds`, `${g.stage + 1}초를 들으려고 기다리는 중`));
    else h += guessForm(g, ME);
    return h + statusChips(g);
  }
  // reveal
  const host = ROLE === "pass" || ROLE === "host";
  h += songCard(song, g.vid);
  h += `<div class="res">${g.roster.map(p => {
    const a = g.ans[p], m = g.marks[p] || {}, pts = ssPts(g, p);
    if (!a || a.none) return `<div class="rw"><div class="hd"><span class="nm">${esc(nm(p))}</span><span class="at">${L(`no guess`, `답 없음`)}</span><b>0</b></div></div>`;
    const mk = (k, txt, cls) => host
      ? `<button class="mk ${cls}" data-a="ssMark" data-v="${p}" data-k="${k}" aria-label="${L(`Change mark`, `채점 바꾸기`)}"><span>${txt}</span></button>`
      : `<span class="mk ${cls}"><span>${txt}</span></span>`;
    const tick = ok => ok ? "✓" : "✗";
    return `<div class="rw"><div class="hd"><span class="nm">${esc(nm(p))}</span><span class="at">${L(`at ${a.at}s ×${MULT[a.at]}`, `${a.at}초 ×${MULT[a.at]}`)}</span><b>+${half(pts)}</b></div>
      <div class="mks">${mk("a", `${tick(m.a)} ${a.a ? esc(a.a) : "—"}`, a.a ? (m.a ? "ok" : "") : (m.a ? "ok" : "none"))}
      ${mk("t", `${tick(m.t)} ${a.t ? esc(a.t) : "—"}`, a.t ? (m.t ? "ok" : "") : (m.t ? "ok" : "none"))}
      ${mk("y", `${m.y === 1 ? "✓" : m.y ? "½" : "✗"} ${a.y ? esc(a.y) : "—"}`, m.y === 1 ? "ok" : m.y ? "half" : a.y ? "" : "none")}</div></div>`;
  }).join("")}</div>`;
  if (host) h += `<div class="faint small center">${L(`Tap a guess to mark it right or wrong if the checker got it wrong.`, `채점이 틀렸으면 답을 눌러 고치세요.`)}</div>`;
  const last = g.n >= g.songs || g.qi + 1 >= g.q.length;
  if (host) h += `<div class="bottom">${dev ? `<div class="linkrow"><button class="link" data-a="hearMore">${L(`▶ Play the chorus`, `▶ 후렴 듣기`)}</button><button class="link" data-a="fixClips">${L(`Clips sounded off?`, `듣는 구간이 이상했나요?`)}</button></div>` : ""}
    <button class="cta" data-a="ssNext">${last ? L("See the winner", "우승자 보기") : L("Next song", "다음 노래")}</button></div>`;
  else h += wait(L(`${esc(nm(S.hostId))} will start the next song`, `${esc(nm(S.hostId))} 님이 다음 노래로 넘길 거예요`));
  return h;
}

/* ---------- TIMELINE ---------- */
// the spot picked for this song, kept on this phone until it's locked in
const tlAim = g => U.aim && U.aim.k === g.turns + "|" + g.qi ? U.aim.i : null;
function tlList(g, p, placing, mark) {
  const line = lineSongs(g, p);
  let rows = `<div class="end">${L(`▲ Earlier`, `▲ 옛날 노래`)}</div>`;
  const aim = placing ? tlAim(g) : null;
  const gap = i => !placing ? "" : `<button class="gap ${aim === i ? "aim" : ""}" data-a="tlAim" data-v="${i}" aria-pressed="${aim === i}">${aim === i ? L(`♪ This song goes here`, `♪ 이 노래는 여기`) : L(`＋ Here`, `＋ 여기`)}</button>`;
  const newRow = (s, ok) => `<div class="slot new ${ok ? "ok" : "bad"}"><span class="nm">${esc(showT(s))}<small>${esc(showA(s))}</small></span><span class="val">${s.y}</span></div>`;
  line.forEach((s, i) => {
    rows += gap(i);
    if (mark && mark.pos === i) rows += newRow(mark.song, mark.ok);
    rows += `<div class="slot"><span class="nm">${esc(showT(s))}<small>${esc(showA(s))}</small></span><span class="val">${s.y}</span></div>`;
  });
  rows += gap(line.length);
  if (mark && mark.pos === line.length) rows += newRow(mark.song, mark.ok);
  rows += `<div class="end">${L(`▼ Later`, `▼ 최신 노래`)}</div>`;
  return `<div class="order tl">${rows}</div>`;
}
function timelineView() {
  const g = S.g, side = tlSide(g), cur = side.id, who1 = sideName(g, cur), coop = g.play === "coop", team = g.play === "teams", song = curSong(g), dev = isHostDevice();
  const me = ROLE !== "pass" && side.ids.includes(ME), canPlace = side.ids.some(mine);
  const len = g.clip ?? TL_CLIP, lenTxt = len ? L(`${len} seconds`, `${len}초`) : L("Full song", "전곡");
  let h = topbar(L(`First to ${g.goal} · ${DECKS[g.deck].short}`, `목표 ${g.goal}장 · ${DECKS[g.deck].short}`))
    + scoreStrip(tlSides(g).map(s => s.id), p => `${(g.lines[p] || []).length}${g.tokens[p] ? ` <span class="tokens">★${g.tokens[p]}</span>` : ""}${coop ? ` <span class="lives" aria-label="${L(`${g.lives} lives left`, `남은 목숨 ${g.lives}개`)}">${"♥".repeat(Math.max(0, g.lives))}</span>` : ""}`, cur, p => sideName(g, p));
  const eyebrow = coop ? L("Your timeline", "우리 타임라인") : team ? (me ? L("Your team's turn", "우리 팀 차례") : L(`${esc(who1)}'s turn`, `${esc(who1)} 차례`)) : me ? L("Your turn", "내 차례") : L(`${esc(who1)}'s turn`, `${esc(who1)} 님 차례`);
  const big = coop || team ? esc(who1) : me ? L("You", "나") : esc(who1);
  h += `<div class="capbar"><span class="crown" aria-hidden="true">🎧</span><div class="grow"><div class="eyebrow">${eyebrow}</div><div class="capname">${big}</div>${team ? `<div class="faint small">${side.ids.map(nm).map(esc).join(", ")}</div>` : ""}</div></div>`;
  if (g.phase === "listen") {
    if (dev) h += playBtn("tlPlay", lenTxt, g.played ? L("Play again", "다시 듣기") : L("Everyone listen", "모두 들어 보세요"), g.played > 0);
    if (!g.played) {
      h += dev ? hint(coop || me ? L("Play the song, then put it in your timeline.", "노래를 튼 다음 타임라인에 넣으세요.") : L(`Play the song, then <b>${esc(who1)}</b> puts it in their timeline.`, `노래를 틀어 주세요. <b>${esc(who1)}</b>${team ? "이" : " 님이"} 타임라인에 넣을 차례예요.`)) : wait(L(`Listen to ${esc(nm(S.hostId))}'s phone`, `${esc(nm(S.hostId))} 님 폰에서 나오는 노래를 들으세요`));
      return h + tlList(g, cur, false);
    }
    if (canPlace && inGame()) {
      const d = U.drafts;
      h += hint(L(`Where does it go? Name it too for a <b class="tokens">★</b> (optional).`, `어디에 들어갈까요? 가수와 제목도 맞히면 <b class="tokens">★</b>을 받아요. 안 적어도 돼요.`));
      h += `<div class="row"><input class="inp" id="tl-a" maxlength="60" autocomplete="off" autocapitalize="words" spellcheck="false" placeholder="${L(`Artist`, `가수`)}" value="${esc(d["tl-a"] || "")}">
        <input class="inp" id="tl-t" maxlength="60" autocomplete="off" autocapitalize="words" spellcheck="false" placeholder="${L(`Song`, `제목`)}" value="${esc(d["tl-t"] || "")}"></div>`;
      if (g.year) h += `<input class="inp" id="tl-y" maxlength="4" inputmode="numeric" autocomplete="off" placeholder="${coop ? L("Exact year, for an extra life", "정확한 연도 (목숨 +1)") : L("Exact year, for a free card", "정확한 연도 (카드 +1장)")}" value="${esc(d["tl-y"] || "")}">`;
      if (ROLE !== "pass" && side.ids.length > 1) h += `<div class="faint small center">${L("One of you locks in the answer for everyone.", "한 명만 확정하면 돼요. 같이 상의해서 고르세요.")}</div>`;
      h += tlList(g, cur, true);
      const aim = tlAim(g);
      h += `<div class="bottom stick"><button class="cta" data-a="tlPlace" ${aim == null ? "disabled" : ""}>${aim == null ? L(`Pick a spot`, `자리를 고르세요`) : L(`Lock in this spot`, `이 자리로 확정`)}</button>
        ${g.tokens[cur] > 0 ? `<button class="cta alt" data-a="tlSkip">${L(`Spend a ★ to skip this song`, `★ 하나 쓰고 이 노래 넘기기`)}</button>` : ""}</div>`;
      return h;
    }
    return h + wait(L(`${esc(who1)} is placing the song`, `${esc(who1)}${team ? "이" : " 님이"} 자리를 고르는 중`)) + tlList(g, cur, false);
  }
  // reveal
  const host = ROLE === "pass" || ROLE === "host";
  h += songCard(song, g.vid);
  h += `<div class="banner ${g.ok ? "good" : "bad"}"><span class="big">${g.ok ? L("Right spot!", "맞았어요!") : L("Not quite", "아쉬워요")}</span>${g.ok ? L("The card goes in the timeline.", "카드가 타임라인에 들어가요.") : coop ? L(`It's from ${song.y}. You lose a life.`, `${song.y}년 노래예요. 목숨을 하나 잃었어요.`) : L(`It's from ${song.y}, so the card is gone.`, `${song.y}년 노래예요. 카드를 잃었어요.`)}</div>`;
  if (g.exact) { const b = g.bonus != null && SONGS[g.deck][g.bonus];
    h += `<div class="banner good"><span class="big">${L(`Exactly ${song.y}!`, `${song.y}년 정답!`)}</span>${coop ? L("You win back a life.", "목숨을 하나 돌려받아요.") : b ? L(`Free card: ${esc(showT(b))} (${b.y})`, `보너스 카드: ${esc(showT(b))} (${b.y})`) : L("Your timeline is full.", "타임라인이 다 찼어요.")}</div>`; }
  if (g.guess.a || g.guess.t) {
    const txt = `${g.named ? "✓" : "✗"} ${esc(g.guess.a || "—")} · ${esc(g.guess.t || "—")}`;
    h += `<div class="row" style="justify-content:center">${host ? `<button class="mk ${g.named ? "ok" : ""}" data-a="tlMark" aria-label="${L(`Change mark`, `채점 바꾸기`)}"><span>${txt}</span></button>` : `<span class="mk ${g.named ? "ok" : ""}"><span>${txt}</span></span>`}
      <span class="small ${g.named ? "tokens" : "faint"}">${g.named ? "+1 ★" : L("no ★", "★ 없음")}</span></div>`;
  }
  h += tlList(g, cur, false, { pos: g.pos, song, ok: g.ok });
  const willWin = (g.lines[cur] || []).length + (g.ok ? 1 : 0) + (g.bonus != null ? 1 : 0) >= g.goal, willLose = coop && !g.ok && g.lives <= 1;
  if (host || canPlace) h += `<div class="bottom">${dev ? `<div class="linkrow"><button class="link" data-a="hearMore">${L(`▶ Play the chorus`, `▶ 후렴 듣기`)}</button><button class="link" data-a="fixClips">${L(`Clip sounded off?`, `듣는 구간이 이상했나요?`)}</button></div>` : ""}
    <button class="cta" data-a="tlNext">${willWin || willLose ? (coop ? L("See the result", "결과 보기") : L("See the winner", "우승자 보기")) : coop ? L("Next song", "다음 노래") : L("Next turn", "다음 차례")}</button></div>`;
  else { const nx = sideName(g, tlSides(g)[(g.at + 1) % tlSides(g).length].id); h += wait(L(`Next up: ${esc(nx)}`, `다음 차례: ${esc(nx)}${team ? "" : " 님"}`)); }
  return h;
}

/* ---------- game over ---------- */
function overView() {
  const g = S.g, m = MODES[S.mode];
  let head = "", sub = "", list = "";
  if (g.type === "split") {
    const ids = g.roster.slice().sort((a, b) => (g.score[b] || 0) - (g.score[a] || 0));
    const top = ids.length ? g.score[ids[0]] || 0 : 0, winners = ids.filter(p => (g.score[p] || 0) === top);
    head = ids.length === 1 ? L(`${half(top)} points`, `${half(top)}점`) : winners.length > 1 ? L("It's a tie!", "비겼어요!") : L(`${nm(winners[0])} wins!`, `${nm(winners[0])} 승리!`);
    sub = ids.length === 1 ? L(`${g.got[ids[0]] || 0} of ${g.songs} songs scored`, `${g.songs}곡 중 ${g.got[ids[0]] || 0}곡에서 점수를 냈어요`) : winners.length > 1 ? L(winners.map(nm).join(" & ") + ` on ${half(top)}`, winners.map(nm).join(", ") + ` ${half(top)}점`) : L(`${half(top)} points from ${g.songs} songs`, `${g.songs}곡에서 ${half(top)}점`);
    list = ids.map((p, i) => `<div class="slot"><span class="n">${i + 1}</span><span class="nm">${esc(nm(p))}</span><span class="val">${half(g.score[p] || 0)}</span></div>`).join("");
  } else {
    const ids = tlSides(g).map(s => s.id).sort((a, b) => (g.lines[b] || []).length - (g.lines[a] || []).length || (g.tokens[b] || 0) - (g.tokens[a] || 0));
    const w = g.winner && ids.includes(g.winner) ? g.winner : "", one = ids.length === 1, best = one ? (g.lines[ids[0]] || []).length : 0;
    head = g.lost ? L("Out of lives!", "목숨을 다 잃었어요!") : !w ? L("Out of songs!", "노래가 다 떨어졌어요!") : one ? L("Timeline complete!", "타임라인 완성!") : g.play === "teams" ? L(`${sideName(g, w)} wins!`, `${sideName(g, w)} 우승!`) : L(`${nm(w)} wins!`, `${nm(w)} 승리!`);
    sub = w ? L(`${g.goal} cards in ${g.turns} turns`, `${g.turns}번 만에 카드 ${g.goal}장`) : one ? L(`You placed ${best} of ${g.goal} cards`, `카드 ${g.goal}장 중 ${best}장을 모았어요`) : L("Most cards wins", "카드가 가장 많은 쪽이 이겨요");
    list = ids.map((p, i) => `<div class="slot"><span class="n">${i + 1}</span><span class="nm">${esc(sideName(g, p))}</span><span class="val">${(g.lines[p] || []).length} 🃏</span></div>`).join("");
  }
  const host = isHostDevice();
  return `<section class="screen" style="justify-content:center">
    <div class="center"><span class="mchip">${m.name}</span></div>
    <div class="banner good"><span class="big">${esc(head)}</span>${esc(sub)}</div>
    <div class="stand">${list}</div>
    <div class="bottom">
      ${host ? `<button class="cta" data-a="again">${L(`Play ${m.name} again`, `한 판 더`)}</button>
                <button class="cta alt" data-a="${ROLE === "pass" ? "changeGame" : "lobby"}">${ROLE === "pass" ? L("Pick another game", "다른 게임 고르기") : L("Back to the lobby", "대기실로")}</button>`
             : wait(L(`Waiting for ${esc(nm(S.hostId))} to pick what's next`, `${esc(nm(S.hostId))} 님이 다음 게임을 고르는 중`))}
      ${ROLE === "guest" ? `<button class="link" data-a="leave">${L(`Leave room`, `방 나가기`)}</button>` : ""}
    </div>
  ${langRow()}
  </section>`;
}

/* ---------- sheets ---------- */
function sheetView() {
  const s = U.sheet; if (!s) return "";
  let inner = "";
  if (s.k === "rules") {
    const k = s.mode;
    inner = `<div class="row"><div class="display grow" style="font-size:34px;color:${MODES[k].color}">${MODES[k].name}</div></div>
      ${rulesBlock(k)}<button class="cta" data-a="close">${L(`Got it`, `알겠어요`)}</button>`;
  } else if (s.k === "menu") {
    const off = ROLE === "host" && S && S.g && S.stage === "play" ? S.g.roster.filter(p => p !== ME) : [];
    inner = `<div class="eyebrow">${L(`Menu`, `메뉴`)}</div>
      <button class="cta alt" data-a="rules">${L(`How to play ${MODES[S.mode].name}`, `게임 방법`)}</button>
      ${S.play === "room" ? `<button class="cta alt" data-a="share">${L(`Share invite link (${esc(S.code)})`, `초대 링크 보내기 (${esc(S.code)})`)}</button>` : ""}
      ${off.length ? `<div class="eyebrow">${L(`Remove a player from this game`, `이번 게임에서 내보내기`)}</div><div class="chips">${off.map(p => `<button class="chip" data-a="drop" data-v="${p}">${online(p) ? "" : "⚪ "}${esc(nm(p))}</button>`).join("")}</div>` : ""}
      ${ROLE === "pass" ? `<button class="cta alt" data-a="endPass">${L(`End game`, `게임 끝내기`)}</button>` : ""}
      ${ROLE === "host" ? `<button class="cta alt" data-a="lobby">${L(`End game, back to lobby`, `게임 끝내고 대기실로`)}</button><button class="cta alt" data-a="closeRoom">${L(`Close the room`, `방 닫기`)}</button>` : ""}
      ${ROLE === "guest" ? `<button class="cta alt" data-a="leave">${L(`Leave room`, `방 나가기`)}</button>` : ""}
      ${langRow()}
      <button class="link" data-a="close">${L(`Close`, `닫기`)}</button>`;
  } else if (s.k === "modes") {
    inner = `<div class="eyebrow">${L(`Pick a game`, `게임 고르기`)}</div><div class="modes">${Object.keys(MODES).map(k => modeCard(k).replace('data-a="pick"', 'data-a="setMode"')).join("")}</div>
      <button class="link" data-a="close">${L(`Cancel`, `취소`)}</button>`;
  } else if (s.k === "ask") {
    inner = `<div class="q" style="font-size:22px;font-weight:800">${esc(s.text)}</div>
      <button class="cta" data-a="${s.then}" ${s.v ? `data-v="${esc(s.v)}"` : ""}>${esc(s.yes)}</button>
      <button class="cta alt" data-a="close">${L(`Cancel`, `취소`)}</button>`;
  } else if (s.k === "settings") {
    const fixes = Object.keys(store.get("earworm-times", {})).length, bad = store.get("earworm-bad", []).length;
    inner = `<div class="display" style="font-size:30px">${L(`YouTube settings`, `유튜브 설정`)}</div>
      <div class="note">${L(`Earworm plays songs through YouTube on the phone that runs the game. A <b>YouTube Data API key</b> is optional: with one, Earworm checks each video and finds another upload when a song won't play, and it can play the songs that don't have a video saved yet.`, `Earworm은 게임을 진행하는 폰에서 유튜브로 노래를 틀어요. <b>YouTube Data API 키</b>는 없어도 돼요. 키를 넣으면 재생이 안 되는 노래는 다른 영상을 찾아 주고, 아직 영상이 없는 노래도 들을 수 있어요.`)} ${allReady() ? "" : L(`Without a key, ${count(playableCount("kpop"))} K-pop and ${count(playableCount("usa"))} American songs can play. With one, it's ${count(SONGS.kpop.length)} and ${count(SONGS.usa.length)}.`, `키가 없으면 K-pop ${count(playableCount("kpop"))}곡과 미국 히트곡 ${count(playableCount("usa"))}곡, 키가 있으면 K-pop ${count(SONGS.kpop.length)}곡과 미국 히트곡 ${count(SONGS.usa.length)}곡이 나와요.`)}</div>
      <div class="note">${L("YouTube lets one key look up about 100 new songs a day. Songs you've already played don't count. A key saved in Rewind on this phone works here too.", "키 하나로 하루에 새 노래를 100곡쯤 찾을 수 있어요. 한 번 튼 노래는 다시 세지 않아요. 이 폰의 Rewind에 넣어 둔 키는 여기서도 바로 쓸 수 있어요.")}</div>
      <div class="field"><label for="ytkey">${L(`API key`, `API 키`)}</label><input class="inp" id="ytkey" autocomplete="off" spellcheck="false" placeholder="AIza…" value="${esc(U.drafts.ytkey ?? U.key)}"></div>
      <div class="note">${L(`Saved on this phone only, never in the page. In Google Cloud, restrict the key to your website's address so nobody else can use it.`, `키는 이 폰에만 저장돼요. 다른 사람이 쓰지 못하게 Google Cloud에서 내 웹사이트 주소로 사용을 제한하세요.`)}</div>
      <button class="cta" data-a="saveKey">${L(`Save`, `저장`)}</button>
      <hr class="sep">
      <div class="row"><span class="grow note">${L(`Clip times you've fixed: <b>${fixes}</b>`, `직접 고친 구간: <b>${fixes}</b>개`)}</span><button class="ghost" data-a="copyFixes" ${fixes ? "" : "disabled"}>${L(`Copy`, `복사`)}</button></div>
      <div class="row"><span class="grow note">${L(`Songs that wouldn't play: <b>${bad}</b>`, `재생이 안 된 노래: <b>${bad}</b>곡`)}</span><button class="ghost" data-a="resetBad" ${bad ? "" : "disabled"}>${L(`Try again`, `다시 시도`)}</button></div>
      ${langRow()}
      <button class="link" data-a="close">${L(`Close`, `닫기`)}</button>`;
  } else if (s.k === "fix") {
    const g = S && S.g; if (!g) return "";
    const song = curSong(g), key = curKey(g), c = clipsFor(song, key);
    const rows = (g.type === "split" ? [0, 1, 2] : [0]).map(i => {
      const len = g.type === "split" ? i + 1 : TL_CLIP;
      return `<div class="fixrow"><span class="eyebrow">${L(`${len} sec`, `${len}초`)}</span><span class="tm">${mmss(c[i])}</span>
        <span class="btns"><button class="ghost" data-a="nudgeClip" data-v="${i}:-5">−5</button><button class="ghost" data-a="nudgeClip" data-v="${i}:-1">−1</button>
        <button class="ghost" data-a="nudgeClip" data-v="${i}:1">+1</button><button class="ghost" data-a="nudgeClip" data-v="${i}:5">+5</button>
        <button class="ghost on" data-a="testClip" data-v="${i}" aria-label="${L(`Play this clip`, `이 구간 듣기`)}">▶</button></span></div>`;
    }).join("");
    inner = `<div class="display" style="font-size:28px">${L(`Fix the clips`, `듣는 구간 고치기`)}</div>
      <div class="note">${L(`${esc(showT(song))} · ${esc(showA(song))}. Move where each clip starts, tap ▶ to check it, and it's saved on this phone for next time.`, `${esc(showT(song))} · ${esc(showA(song))}. 시작 지점을 옮기고 ▶를 눌러 확인하세요. 이 폰에 저장돼서 다음에도 그대로 나와요.`)}</div>
      ${rows}
      <div class="row"><button class="ghost" data-a="resetClip">${L(`Reset`, `되돌리기`)}</button><span class="grow"></span><button class="cta" data-a="close" style="width:auto;padding:14px 24px">${L(`Done`, `완료`)}</button></div>`;
  }
  return `<div class="sheet" data-a="scrim"><div class="in" role="dialog" aria-modal="true">${inner}</div></div>`;
}

/* ================= render ================= */
function view() {
  if (!S) return ({ home: homeView, mode: modeView, setup: setupView, host: hostView, join: joinView, connecting: connectingView }[U.screen] || homeView)();
  if (S.stage === "lobby") return lobbyView();
  if (S.stage === "over") return overView();
  const v = { split: splitView, timeline: timelineView }[S.mode]();
  return `<section class="screen">${v}</section>`;
}
/* Korean typing: a redraw replaces the input box, which would cut a syllable off half-typed.
   While someone is mid-syllable, hold redraws that come from other phones for a moment. */
const Ime = {
  on: false, last: 0, since: 0, timer: 0,
  hold(redraw) {
    const el = document.activeElement, now = Date.now();
    if (!el || el.tagName !== "INPUT" || !/[\u3131-\u318e\uac00-\ud7a3]/.test(el.value) || !(this.on || now - this.last < 1000)) { this.since = 0; return false; }
    if (!this.since) this.since = now;
    if (now - this.since > 5000) { this.since = 0; return false; }
    clearTimeout(this.timer); this.timer = setTimeout(redraw, 250);
    return true;
  },
  done() { this.on = false; this.last = 0; this.since = 0; }
};
document.addEventListener("compositionstart", () => { Ime.on = true; });
document.addEventListener("compositionend", () => { Ime.on = false; });
document.addEventListener("input", () => { Ime.last = Date.now(); }, true);
document.addEventListener("click", () => Ime.done(), true);
// Room codes are A to Z. With the keyboard left in Korean, read each Hangul letter as the key it sits on: ㅂㅈㄷㄱ is QWER.
const HANGUL_KEYS = Object.fromEntries("ㅂQ ㅃQ ㅈW ㅉW ㄷE ㄸE ㄱR ㄲR ㅅT ㅆT ㅛY ㅕU ㅑI ㅐO ㅒO ㅔP ㅖP ㅁA ㄴS ㅇD ㄹF ㅎG ㅗH ㅓJ ㅏK ㅣL ㅋZ ㅌX ㅊC ㅍV ㅠB ㅜN ㅡM ㅘHK ㅙHO ㅚHL ㅝNJ ㅞNP ㅟNL ㅢML ㄳRT ㄵSW ㄶSG ㄺFR ㄻFA ㄼFQ ㄽFT ㄾFX ㄿFV ㅀFG ㅄQT".split(" ").map(x => [x[0], x.slice(1)]));
const roomCode = s => String(s).replace(/[가-힣]/g, c => {
  const n = c.charCodeAt(0) - 0xac00;
  return "ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ"[Math.floor(n / 588)] + "ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ"[Math.floor(n % 588 / 28)] + ("ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ"[n % 28 - 1] || "");
}).replace(/[ㄱ-ㅣ]/g, c => HANGUL_KEYS[c] || "").toUpperCase().replace(/[^A-Z]/g, "").slice(0, 4);
document.addEventListener("compositionend", e => { if (e.target.id === "joincode") { e.target.value = roomCode(e.target.value); U.drafts.joincode = e.target.value; } });

let lastKey = "";
function render() {
  if (Ime.hold(render)) return;
  const mode = (S && S.mode) || (U.screen !== "home" && U.screen !== "join" ? U.pick : "") || "";
  document.body.dataset.mode = mode;
  const ae = document.activeElement;
  const keep = ae && ae.id && ae.tagName === "INPUT" ? { id: ae.id, s: ae.selectionStart, e: ae.selectionEnd } : null;
  const g = S && S.g;
  // only animate the screen when the "page" actually changes
  const key = S ? [S.stage, g && g.phase, g && (g.n || g.turns), g && g.qi, g && g.stage, g && g.played > 0, U.peek,
    g && g.type === "split" && g.phase === "guess" ? Object.keys(g.ans).length + "-" + Object.keys(g.more).length : ""].join("|") : U.screen + U.pick;
  app.innerHTML = view();
  if (key === lastKey) app.querySelectorAll(".screen").forEach(el => el.style.animation = "none");
  lastKey = key;
  if (keep) { const el = document.getElementById(keep.id); if (el) { el.focus({ preventScroll: true }); try { el.setSelectionRange(keep.s, keep.e); } catch (e) {} } }
  layer.innerHTML = sheetView();
  if (S && S.stage === "over" && !U.cele) { U.cele = true; confetti(); }
  if (!S || S.stage !== "over") U.cele = false;
  syncTune();
}

/* ================= toast + confetti ================= */
let toastT;
function toast(msg) {
  const old = document.querySelector(".toast"); if (old) old.remove();
  const t = document.createElement("div"); t.className = "toast"; t.textContent = msg; document.body.appendChild(t);
  clearTimeout(toastT); toastT = setTimeout(() => t.remove(), 2600);
}
function confetti() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const c = document.createElement("canvas"); c.className = "confetti"; document.body.appendChild(c);
  const x = c.getContext("2d"), W = c.width = innerWidth, H = c.height = innerHeight;
  const cols = ["#ff4f7b", "#2ee6c9", "#ffb000", "#25c281", "#9b6bff"];
  const P = Array.from({ length: 140 }, () => ({ x: W / 2 + (Math.random() - .5) * 80, y: H * .35, vx: (Math.random() - .5) * 14, vy: -Math.random() * 14 - 4, s: 5 + Math.random() * 6, r: Math.random() * 6, c: cols[rnd(5)] }));
  let f = 0;
  (function tick() {
    x.clearRect(0, 0, W, H);
    P.forEach(p => { p.vy += .35; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.r += .15; x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.fillStyle = p.c; x.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); x.restore(); });
    if (++f < 150) requestAnimationFrame(tick); else c.remove();
  })();
}

/* ================= input handling ================= */
function inviteLink() {
  const u = new URL(location.href); u.search = ""; u.hash = "";
  u.searchParams.set("room", S.code);
  ["net", "peerhost"].forEach(k => { if (params.get(k)) u.searchParams.set(k, params.get(k)); });
  return u.toString();
}
async function share() {
  const url = inviteLink();
  try {
    if (navigator.share) { await navigator.share({ title: document.title, text: L(`Join my Earworm room: ${S.code}`, `Earworm 같이 해요! 방 코드: ${S.code}`), url }); return; }
  } catch (e) { if (e && e.name === "AbortError") return; }
  try { await navigator.clipboard.writeText(url); toast(L("Invite link copied", "초대 링크를 복사했어요")); }
  catch (e) { prompt(L("Copy this link:", "이 링크를 복사하세요:"), url); }
}
function addName() {
  const n = cleanName(U.drafts.newname);
  if (!n) return;
  if (U.pp.some(p => p.name.toLowerCase() === n.toLowerCase())) { toast(L(n + " is already playing", n + " 님은 이미 있어요")); return; }
  U.pp.push({ id: uid(), name: n });
  U.drafts.newname = ""; render();
  const el = $("#newname"); if (el) el.focus();
}
async function createRoom() {
  const name = cleanName(U.drafts.hostname ?? U.name);
  if (!name) { U.err = L("Enter your name first.", "이름을 먼저 입력하세요."); render(); return; }
  U.name = name; store.set("earworm-name", name);
  U.err = ""; U.net = L("Opening a room…", "방 만드는 중…"); U.screen = "connecting"; render();
  const tok = U.conn = (U.conn || 0) + 1;
  try {
    const code = await hostRoom(newCode());
    if (tok !== U.conn) { try { Net.peer.destroy(); } catch (e) {} Net.peer = null; return; }
    ROLE = "host"; ME = uid();
    S = { v: 0, play: "room", code, mode: U.pick, hostId: ME, stage: "lobby", sets: JSON.parse(JSON.stringify(U.sets)),
          players: [{ id: ME, name, team: 0, on: true }], g: null };
    commit();
  } catch (e) { if (tok !== U.conn) return; U.screen = "host"; U.err = e.message; render(); }
}
async function doJoin(code, name) {
  U.err = ""; U.net = L(`Joining room ${code}…`, `${code} 방에 들어가는 중…`); U.screen = "connecting"; render();
  const tok = U.conn = (U.conn || 0) + 1;
  try {
    await joinRoom(code, name);
    if (tok !== U.conn) { goHome(); return; }
    ROLE = "guest"; U.screen = "home";
    setRoomInUrl(code);   // so a reload slips straight back in
    store.set("earworm-save", { role: "guest", code, mode: S && S.mode, t: Date.now() });
    render();
  } catch (e) { if (tok !== U.conn) return; U.screen = "join"; U.err = e.message; render(); }
}
async function resume() {
  const sv = store.get("earworm-save", null); if (!sv) return;
  if (sv.role === "pass") { ROLE = "pass"; ME = null; S = sv.S; fillSets(S.sets); render(); return; }
  if (sv.role === "guest") { U.joinCode = sv.code; return doJoin(sv.code, U.name || L("Player", "플레이어")); }
  U.net = L(`Reopening room ${sv.S.code}…`, `${sv.S.code} 방을 다시 여는 중…`); U.screen = "connecting"; render();
  try {
    await hostRoom(sv.S.code, true);
    ROLE = "host"; ME = sv.me; S = sv.S; fillSets(S.sets);
    S.players.forEach(p => p.on = p.id === ME);
    commit();
  } catch (e) { U.screen = "home"; render(); toast(e.message); }
}
function submitGuess(pid) {
  const val = { a: U.drafts["g-a"] || "", t: U.drafts["g-t"] || "", y: U.drafts["g-y"] || "" };
  if (!val.a.trim() && !val.t.trim() && !val.y.trim()) { toast(L("Type at least one guess, or wait for more", "한 칸이라도 적거나, 기다렸다가 더 들으세요")); return; }
  if (val.y.trim() && !/^\d{4}$/.test(val.y.trim())) { toast(L("Years have 4 digits, like 1999", "연도는 1999처럼 네 자리로 적어 주세요")); return; }
  ["g-a", "g-t", "g-y"].forEach(k => delete U.drafts[k]);
  U.peek = false;
  act({ type: "ssGuess", v: pid, val });
  scrollTo(0, 0);
}
function setClip(i, val) {
  const g = S.g, key = curKey(g), c = clipsFor(curSong(g), key).slice(), all = store.get("earworm-times", {});
  const d = Tune.dur || 600;
  c[i] = clamp(Math.round(val), 0, Math.max(0, d - 3));
  all[key] = c; store.set("earworm-times", all); render();
}

document.addEventListener("input", e => {
  const t = e.target; if (!t.id) return;
  if (t.id === "joincode" && !(e.isComposing && /[ㄱ-ㅣ가-힣]/.test(t.value))) t.value = roomCode(t.value);
  if (t.id === "g-y" || t.id === "tl-y") t.value = t.value.replace(/\D/g, "").slice(0, 4);
  U.drafts[t.id] = t.value;
});
document.addEventListener("keydown", e => {
  if (e.key !== "Enter" || !e.target.id || e.keyCode === 229) return;   // 229: the keyboard used that Enter to finish a syllable. The Done key on phones sends 13 and should submit.
  Ime.done();
  const id = e.target.id;
  if (id === "newname") addName();
  else if (id === "hostname") createRoom();
  else if (id === "joincode" || id === "joinname") handle("joinRoom");
  else if (id === "g-a") $("#g-t") && $("#g-t").focus();
  else if (id === "g-t") $("#g-y") && $("#g-y").focus();
  else if (id === "g-y") { const b = document.querySelector('[data-a="ssGuess"]'); if (b) handle("ssGuess", b.dataset.v); }
  else if (id === "tl-a") $("#tl-t") && $("#tl-t").focus();
  else if (id === "tl-t" || id === "tl-y" || id === "ytkey") e.target.blur();
});
document.addEventListener("click", e => {
  const el = e.target.closest("[data-a]"); if (!el || el.disabled) return;
  if (el.dataset.a === "scrim" && e.target !== el) return;
  handle(el.dataset.a, el.dataset.v, el);
});
document.addEventListener("keydown", e => { if (e.key === "Escape" && U.sheet) { U.sheet = null; render(); } });

function ask(text, yes, then, v) { U.sheet = { k: "ask", text, yes, then, v }; render(); }
function handle(a, v, el) {
  switch (a) {
    /* ---- local navigation ---- */
    case "home": U.conn = (U.conn || 0) + 1; U.screen = "home"; U.err = ""; render(); scrollTo(0, 0); return;
    case "pick": U.pick = v; U.screen = "mode"; U.err = ""; render(); scrollTo(0, 0); return;
    case "goSetup": U.screen = "setup"; render(); scrollTo(0, 0); return;
    case "goHost": U.screen = "host"; U.err = ""; render(); scrollTo(0, 0); return;
    case "goJoin": U.screen = "join"; U.err = ""; render(); return;
    case "addName": addName(); return;
    case "rmName": U.pp = U.pp.filter(p => p.id !== v); render(); return;
    case "startPass": {
      if (startProblem(U.pick, U.sets[U.pick], U.pp)) return;
      ROLE = "pass"; ME = null;
      S = { v: 0, play: "pass", code: null, mode: U.pick, hostId: null, stage: "lobby", sets: JSON.parse(JSON.stringify(U.sets)),
            players: U.pp.map(p => ({ id: p.id, name: p.name, team: p.team || 0, on: true })), g: null };
      startGame(); commit(); scrollTo(0, 0); return;
    }
    case "createRoom": createRoom(); return;
    case "joinRoom": {
      const code = roomCode(U.drafts.joincode ?? U.joinCode), name = cleanName(U.drafts.joinname ?? U.name);
      if (code.length !== 4) { U.err = L("Room codes are 4 letters.", "방 코드는 알파벳 네 글자예요."); render(); return; }
      if (!name) { U.err = L("Enter your name.", "이름을 입력하세요."); render(); return; }
      U.joinCode = code; U.name = name; store.set("earworm-name", name);
      doJoin(code, name); return;
    }
    case "resume": resume(); return;
    case "reconnect": reconnect(false); return;
    case "share": share(); return;
    case "rules": U.sheet = { k: "rules", mode: (S && S.mode) || U.pick }; render(); return;
    case "menu": U.sheet = { k: "menu" }; render(); return;
    case "modePick": U.sheet = { k: "modes" }; render(); return;
    case "settings": U.sheet = { k: "settings" }; render(); return;
    case "close": case "scrim": U.sheet = null; render(); return;
    case "peek": U.peek = true; render(); { const f = $("#g-a"); if (f) f.focus(); } return;
    case "leave": ask(L("Leave this room?", "방에서 나갈까요?"), L("Leave", "나가기"), "yesLeave"); return;
    case "closeRoom": ask(L("Close the room for everyone?", "방을 닫을까요? 모두 나가게 돼요."), L("Close room", "방 닫기"), "yesClose"); return;
    case "endPass": ask(L("End this game?", "게임을 끝낼까요?"), L("End game", "게임 끝내기"), "yesEnd"); return;
    case "yesLeave": case "yesClose": goHome(); return;
    case "yesEnd": { const k = S.mode; goHome(); U.pick = k; U.screen = "mode"; render(); return; }
    case "changeGame": { goHome(); return; }

    /* ---- settings ---- */
    case "saveKey": {
      U.key = String(U.drafts.ytkey ?? U.key).trim(); delete U.drafts.ytkey;
      store.set("earworm-ytkey", U.key); U.sheet = null; render(); toast(U.key ? L("Key saved on this phone", "이 폰에 키를 저장했어요") : L("Key removed", "키를 지웠어요")); return;
    }
    case "copyFixes": {
      const txt = JSON.stringify(store.get("earworm-times", {}), null, 1);
      navigator.clipboard.writeText(txt).then(() => toast(L("Copied. Send it over to make the fixes permanent.", "복사했어요. 게임 만든 사람에게 보내면 모두에게 적용돼요.")), () => prompt(L("Copy this:", "이 내용을 복사하세요:"), txt));
      return;
    }
    case "resetBad": store.del("earworm-bad"); store.del("earworm-vid"); render(); toast(L("Those songs are back in the deck", "그 노래들을 다시 넣었어요")); return;

    /* ---- music (this phone only) ---- */
    case "ssPlay": {
      const g = S.g; if (!g || g.phase !== "guess") return;
      if (Tune.clip(clipsFor(curSong(g), curKey(g))[g.stage - 1], g.stage)) act({ type: "ssPlayed", val: Tune.id });
      return;
    }
    case "tlPlay": {
      const g = S.g; if (!g || g.phase !== "listen") return;
      const len = g.clip ?? TL_CLIP, d = Tune.dur || 210, c = clipsFor(curSong(g), curKey(g))[0];
      U.longKey = len === TL_CLIP ? "" : curKey(g);
      if (Tune.clip(!len ? 0 : Math.max(0, Math.min(c, d - len - 1)), len || Math.max(10, d - 1))) act({ type: "tlPlayed", val: Tune.id });
      return;
    }
    case "hearMore": { const g = S.g; Tune.clip(clipsFor(curSong(g), curKey(g))[0], 30); return; }
    case "tuneStop": Tune.halt(); render(); return;
    case "tuneRetry": { const w = wantSong(); if (w) Tune.prepare(w.song, w.key); return; }
    case "tuneSkip": { const g = S.g; if (g) act({ type: g.type === "split" ? "ssBad" : "tlBad", v: curKey(g) }); return; }
    case "unlock": Tune.unlocked = true; return;
    case "fixClips": U.sheet = { k: "fix" }; render(); return;
    case "nudgeClip": { const [i, d] = v.split(":").map(Number), g = S.g; setClip(i, clipsFor(curSong(g), curKey(g))[i] + d); return; }
    case "testClip": { const i = Number(v), g = S.g; Tune.clip(clipsFor(curSong(g), curKey(g))[i], g.type === "split" ? i + 1 : TL_CLIP); return; }
    case "resetClip": { const all = store.get("earworm-times", {}); delete all[curKey(S.g)]; store.set("earworm-times", all); render(); return; }

    /* ---- pass-mode settings before a game exists ---- */
    case "set":
      if (!S) {
        const k = el.dataset.k, val = coerce(k, v); if (val === undefined) return;
        U.sets[U.pick][k] = val;
        store.set("earworm-sets", U.sets); render(); return;
      }
      act({ type: "set", k: el.dataset.k, v }); return;

    case "era":
      if (!S) { toggleEra(U.sets[U.pick], v); store.set("earworm-sets", U.sets); render(); return; }
      act({ type: "era", v }); return;
    case "deckPick": for (const k in U.sets) if (U.sets[k].deck && DECKS[v]) U.sets[k].deck = v; store.set("earworm-sets", U.sets); render(); return;
    case "swapTeam": { const p = U.pp.find(p => p.id === v); if (p) p.team = p.team ? 0 : 1; render(); return; }
    case "shuffleTeams": if (!S) { splitTeams(U.pp); render(); } else act({ type: "shuffleTeams" }); return;

    /* ---- game actions (go through the host) ---- */
    case "setMode": U.sheet = null; act({ type: "setMode", v }); return;
    case "ssGuess": submitGuess(v); return;
    case "ssMore": ["g-a", "g-t", "g-y"].forEach(k => delete U.drafts[k]); U.peek = false; act({ type: "ssMore", v }); scrollTo(0, 0); return;
    case "ssMark": act({ type: "ssMark", v, k: el.dataset.k }); return;
    case "tlAim": { const g = S.g, y = scrollY; U.aim = { k: g.turns + "|" + g.qi, i: Number(v) }; render(); scrollTo(0, y); return; }
    case "tlPlace": {
      const at = tlAim(S.g); if (at == null) return;
      const val = { a: U.drafts["tl-a"] || "", t: U.drafts["tl-t"] || "", y: U.drafts["tl-y"] || "" };
      if (val.y.trim() && !/^\d{4}$/.test(val.y.trim())) { toast(L("Years have 4 digits, like 1999", "연도는 1999처럼 네 자리로 적어 주세요")); return; }
      delete U.drafts["tl-y"]; delete U.drafts["tl-a"]; delete U.drafts["tl-t"];
      U.aim = null; act({ type: "tlPlace", v: at, val }); scrollTo(0, 0); return;
    }
    case "drop": ask(L(`Remove ${nm(v)} from this game?`, `${nm(v)} 님을 이번 게임에서 내보낼까요?`), L("Remove", "내보내기"), "yesDrop", v); return;
    case "yesDrop": U.sheet = null; act({ type: "drop", v }); return;
    case "lobby": U.sheet = null; act({ type: "lobby" }); return;
    case "ssNext": case "tlNext":
      U.peek = false; Tune.halt(); act({ type: a, v }); scrollTo(0, 0); return;
    default: act({ type: a, v });
  }
}

/* ================= boot ================= */
// the sound-check box sits outside the redrawn screen, so swap its text by hand
const paintBox = () => document.querySelectorAll("#ytbox [data-ko]").forEach(el => { el.dataset.en = el.dataset.en || el.textContent; el.textContent = L(el.dataset.en, el.dataset.ko); });
paintBox();
langHooks.push(paintBox, render);
// test hook: lets automated checks read state (harmless in normal play)
window.__earworm = { get S() { return S; }, get ME() { return ME; }, get ROLE() { return ROLE; }, Tune, SONGS, matchList, autoMark, makeQueue, get U() { return U; } };
render();
// reloaded a tab that was already in this room? slip straight back in
if (U.joinCode && tabStore.get("earworm-pid-" + U.joinCode) && U.name) doJoin(U.joinCode, U.name);
})();
