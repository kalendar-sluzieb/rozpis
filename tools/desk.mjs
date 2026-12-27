// Prečíta 24kový rozpis a uloží z neho len zoznam funkcií po dňoch do desk.json (bez ID tabuľky).
// ID tabuľky je v tajnom údaji repozitára DESK_DOC_ID. Tabuľku iba číta.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { makeDesk } from './desk-lib.mjs';

const ID = (process.env.DESK_DOC_ID || '').trim();
if (!ID) { fail('Chýba tajný údaj DESK_DOC_ID (Settings → Secrets and variables → Actions)'); }

const D = makeDesk();
const dec = s => { try { return JSON.parse('"' + s + '"'); } catch { return s; } };
const txt = s => s.replace(/<[^>]*>/g, '').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ');
function parseSheets(h) {
  const out = new Map();
  for (const x of h.matchAll(/items\.push\(\{\s*name:\s*"((?:[^"\\]|\\.)*)"\s*,\s*pageUrl:\s*"((?:[^"\\]|\\.)*)"/g)) {
    const g = dec(x[2]).match(/gid=(\d+)/); if (g) out.set(g[1], dec(x[1]));
  }
  if (!out.size) for (const x of h.matchAll(/id="sheet-button-(\d+)"[^>]*>([\s\S]*?)<\/li>/g)) {
    const t = txt(x[2]).trim(); if (t) out.set(x[1], t);
  }
  return out;
}
function parseCSV(t) {
  const rows = []; let row = [], f = '', q = false;
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (q) { if (c === '"') { if (t[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; }
    else if (c === '"') q = true;
    else if (c === ',') { row.push(f); f = ''; }
    else if (c === '\n' || c === '\r') { if (c === '\r' && t[i + 1] === '\n') i++; row.push(f); rows.push(row); row = []; f = ''; }
    else f += c;
  }
  if (f !== '' || row.length) { row.push(f); rows.push(row); }
  return rows;
}
const csv = async (gid, range) => {
  const r = await fetch(`https://docs.google.com/spreadsheets/d/${ID}/gviz/tq?tqx=out:csv&gid=${gid}&range=${range}&headers=0`);
  if (!r.ok) throw new Error('HTTP ' + r.status);
  return parseCSV(await r.text());
};

let sheets = new Map(), last = '';
for (const p of ['htmlview', 'pubhtml']) {
  try {
    const r = await fetch(`https://docs.google.com/spreadsheets/d/${ID}/${p}`, { headers: { 'user-agent': 'Mozilla/5.0' } });
    if (!r.ok) { last = `${r.status} pri ${p}`; continue; }
    sheets = parseSheets(await r.text());
    if (sheets.size) break;
    last = `Zoznam hárkov sa nenašiel (${p})`;
  } catch (e) { last = String(e.message || e).replaceAll(ID, '…'); }
}
if (!sheets.size) fail(last || 'Zoznam hárkov sa nenašiel');

// mesiace: minulý, aktuálny a nasledujúce 3
const now = new Date(), want = new Set();
for (let i = -1; i <= 3; i++) { const t = new Date(now.getFullYear(), now.getMonth() + i, 1); want.add(t.getFullYear() + '-' + String(t.getMonth() + 1).padStart(2, '0')); }
const fold = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();

try {
  const team = [...sheets].find(([, n]) => fold(n).includes('tim joj 24'));
  if (team) D.setTeam(D.dkTeam(await csv(team[0], 'A1:L60')));
} catch (e) { console.log('Tím sa nenačítal, pokračujem'); }

const months = {};
for (const [gid, name] of sheets) {
  const meta = D.parseMonthTitle(name);
  if (!meta || !want.has(meta.key) || months[meta.key]) continue;
  try {
    const m = D.dkBuild(await csv(gid, 'A1:AR75'), { ...meta, title: name });
    // do verejného súboru idú len priezviská (appka ukazuje tiež len priezviská)
    for (const d of Object.values(m)) for (const k of Object.keys(d)) if (!k.endsWith('#')) d[k] = d[k].map(D.dkIni);
    months[meta.key] = m;
  }
  catch (e) { console.log('Mesiac', meta.key, 'sa nepodarilo prečítať:', String(e.message || e).replaceAll(ID, '…')); }
}
if (!Object.keys(months).length) fail('Nepodarilo sa prečítať žiadny mesiac');

// uchovať staršie mesiace, ktoré sa teraz nepodarilo načítať
let prev = {};
try { prev = JSON.parse(readFileSync('desk.json', 'utf8')); } catch {}
const merged = { ...(prev.months || {}), ...months };
for (const k of Object.keys(merged)) if (!want.has(k)) delete merged[k];
const same = JSON.stringify(prev.months || {}) === JSON.stringify(merged);
if (!same) writeFileSync('desk.json', JSON.stringify({ updated: new Date().toISOString(), months: merged }) + '\n');
if (existsSync('desk-error.txt') && readFileSync('desk-error.txt', 'utf8')) writeFileSync('desk-error.txt', '');
console.log('Mesiacov:', Object.keys(merged).length, same ? '(bez zmeny)' : '(uložené)');

function fail(msg) {
  console.log('CHYBA:', msg);
  const p = existsSync('desk-error.txt') ? readFileSync('desk-error.txt', 'utf8') : '';
  if (p !== msg + '\n') writeFileSync('desk-error.txt', msg + '\n');
  process.exit(0);
}
