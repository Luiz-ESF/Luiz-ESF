// Busca o calendário público de contribuições (sem token) e salva em data/contributions.json
import { writeFileSync, mkdirSync } from 'node:fs';

const USER = process.env.GH_USER || 'Luiz-ESF';
const res = await fetch(`https://github.com/users/${USER}/contributions`, {
  headers: { 'User-Agent': 'profile-readme-bot' }
});
if (!res.ok) throw new Error(`HTTP ${res.status}`);
const html = await res.text();

// id -> quantidade (vem dos tooltips "N contributions on ...")
const counts = {};
for (const m of html.matchAll(/<tool-tip[^>]*for="([^"]+)"[^>]*>([^<]*)<\/tool-tip>/g)) {
  const n = m[2].match(/^(\d+) contribution/);
  counts[m[1]] = n ? Number(n[1]) : 0;
}

const days = [];
for (const m of html.matchAll(/<td[^>]*class="ContributionCalendar-day"[^>]*>/g)) {
  const tag = m[0];
  const date = tag.match(/data-date="([^"]+)"/)?.[1];
  const id = tag.match(/id="([^"]+)"/)?.[1];
  const level = Number(tag.match(/data-level="(\d)"/)?.[1] ?? 0);
  if (date) days.push({ date, count: counts[id] ?? 0, level });
}
days.sort((a, b) => a.date.localeCompare(b.date));
if (days.length < 300) throw new Error(`Calendário incompleto (${days.length} dias)`);

const total = days.reduce((s, d) => s + d.count, 0);
let longest = 0, run = 0;
for (const d of days) { run = d.count > 0 ? run + 1 : 0; longest = Math.max(longest, run); }
let current = 0;
let i = days.length - 1;
if (days[i].count === 0) i--; // hoje ainda sem contribuição não quebra a sequência
for (; i >= 0 && days[i].count > 0; i--) current++;
const best = days.reduce((b, d) => (d.count > b.count ? d : b), days[0]);
const months = {};
for (const d of days) months[d.date.slice(0, 7)] = (months[d.date.slice(0, 7)] || 0) + d.count;

mkdirSync('data', { recursive: true });
writeFileSync('data/contributions.json', JSON.stringify({
  user: USER, updated: new Date().toISOString(), total,
  currentStreak: current, longestStreak: longest, bestDay: best, months, days
}, null, 2));
console.log(`OK: ${days.length} dias, ${total} contribuições`);
