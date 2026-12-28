// Zistí zoznam hárkov plánovacej tabuľky (názov + gid) a uloží ho do plan-sheets.json.
// ID tabuľky je v repozitárovom secrete PLAN_DOC_ID, do súboru sa ukladajú len názvy a gid.
// Spúšťa ho GitHub Actions raz denne. Nič v tabuľke nemení, len ju číta.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';

const ID = (process.env.PLAN_DOC_ID || '').trim().match(/([A-Za-z0-9_-]{20,})/)?.[1];
if (!ID) { console.log('PLAN_DOC_ID nie je nastavené, preskakujem'); process.exit(0); }

const dec = s => { try { return JSON.parse('"' + s + '"'); } catch { return s; } };
const txt = s => s.replace(/<[^>]*>/g, '').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ');

function parse(h) {
  const out = new Map();
  // 1) items.push({name: "...", pageUrl: "...gid=123", ...})
  for (const x of h.matchAll(/items\.push\(\{\s*name:\s*"((?:[^"\\]|\\.)*)"\s*,\s*pageUrl:\s*"((?:[^"\\]|\\.)*)"/g)) {
    const g = dec(x[2]).match(/gid=(\d+)/);
    if (g) out.set(g[1], dec(x[1]));
  }
  // 2) <li id="sheet-button-123"> ... <a ...>Názov</a>
  if (!out.size) for (const x of h.matchAll(/id="sheet-button-(\d+)"[^>]*>([\s\S]*?)<\/li>/g)) {
    const t = txt(x[2]).trim();
    if (t) out.set(x[1], t);
  }
  return out;
}

let found = new Map(), last = '';
for (const u of [`https://docs.google.com/spreadsheets/d/${ID}/htmlview`, `https://docs.google.com/spreadsheets/d/${ID}/pubhtml`]) {
  try {
    const r = await fetch(u, { headers: { 'user-agent': 'Mozilla/5.0' } });
    if (!r.ok) { last = `${r.status} pri ${u.split('/').pop()}`; continue; }
    found = parse(await r.text());
    if (found.size) break;
    last = `Zoznam hárkov sa na stránke ${u.split('/').pop()} nenašiel`;
  } catch (e) { last = String(e.message || e); }
}
if (found.size < 2) fail(last || 'Našlo sa príliš málo hárkov');

const sheets = [...found].map(([gid, name]) => [name, Number(gid)]);
const next = JSON.stringify({ sheets }) + '\n';
const prev = existsSync('plan-sheets.json') ? readFileSync('plan-sheets.json', 'utf8') : '';
if (next !== prev) writeFileSync('plan-sheets.json', next);
if (existsSync('plan-sheets-error.txt')) writeFileSync('plan-sheets-error.txt', '');
console.log('Hárkov:', sheets.length);

function fail(msg) {
  console.log('CHYBA:', msg);
  const prev = existsSync('plan-sheets-error.txt') ? readFileSync('plan-sheets-error.txt', 'utf8') : '';
  const text = msg + '\n';
  if (prev !== text) writeFileSync('plan-sheets-error.txt', text);
  process.exit(0);
}
