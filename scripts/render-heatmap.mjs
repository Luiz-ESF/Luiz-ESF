// Gera contrib-heatmap.svg: grade 53x7 com revelação diagonal animada (uma vez só)
import { readFileSync, writeFileSync } from 'node:fs';

const data = JSON.parse(readFileSync('data/contributions.json', 'utf8'));
const PALETTE = ['#161b22', '#0e4429', '#006d32', '#26a641', '#39d353', '#69f0a0'];
const W = 860, CELL = 12, GAP = 3, STEP = CELL + GAP;
const LEFT = 40, TOP = 58, RIGHT = W - 24;
const MESES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
const max = Math.max(1, ...data.days.map(d => d.count));
const level = c => (c === 0 ? 0 : Math.min(5, 1 + Math.floor((c / max) * 4.999)));

const first = new Date(data.days[0].date + 'T00:00:00Z');
const offset = first.getUTCDay();
let cells = '', monthLabels = '', lastMonth = -1;
data.days.forEach((d, idx) => {
  const pos = idx + offset, week = Math.floor(pos / 7), dow = pos % 7;
  const x = LEFT + week * STEP, y = TOP + dow * STEP;
  const delay = ((week + dow) * 18).toFixed(0);
  const lv = level(d.count);
  cells += `<rect class="c${lv > 0 ? ' on' : ''}" x="${x}" y="${y}" width="${CELL}" height="${CELL}" rx="2.5" fill="${PALETTE[lv]}" style="animation-delay:${delay}ms"><title>${d.count} em ${d.date}</title></rect>`;
  const m = new Date(d.date + 'T00:00:00Z').getUTCMonth();
  if (dow === 0 && m !== lastMonth && Number(d.date.slice(8)) <= 7 && week < 52) {
    monthLabels += `<text x="${x}" y="${TOP - 8}" class="lbl">${MESES[m]}</text>`;
    lastMonth = m;
  }
});
const weeks = Math.ceil((data.days.length + offset) / 7);
const gridBottom = TOP + 7 * STEP;
const dias = [['seg', 1], ['qua', 3], ['sex', 5]]
  .map(([t, r]) => `<text x="${LEFT - 8}" y="${TOP + r * STEP + 10}" class="lbl" text-anchor="end">${t}</text>`).join('');
const legendX = LEFT + weeks * STEP - (PALETTE.length * STEP) - 40;
const legend = `<text x="${legendX - 8}" y="${gridBottom + 22}" class="lbl" text-anchor="end">menos</text>` +
  PALETTE.map((c, i) => `<rect x="${legendX + i * STEP}" y="${gridBottom + 12}" width="${CELL}" height="${CELL}" rx="2.5" fill="${c}"/>`).join('') +
  `<text x="${legendX + PALETTE.length * STEP + 4}" y="${gridBottom + 22}" class="lbl">mais</text>`;
const fmt = s => s.split('-').reverse().join('/');
const H = gridBottom + 80;
const stats = [
  ['contribuições no último ano', data.total],
  ['sequência atual', `${data.currentStreak} dia${data.currentStreak === 1 ? '' : 's'}`],
  ['maior sequência', `${data.longestStreak} dia${data.longestStreak === 1 ? '' : 's'}`],
  ['melhor dia', data.bestDay.count ? `${data.bestDay.count} em ${fmt(data.bestDay.date)}` : '—']
];
const colW = (RIGHT - LEFT) / stats.length;
const statsSvg = stats.map(([k, v], i) =>
  `<g class="st" style="animation-delay:${1400 + i * 150}ms"><text x="${LEFT + i * colW}" y="${H - 30}" class="val">${v}</text><text x="${LEFT + i * colW}" y="${H - 14}" class="lbl">${k}</text></g>`).join('');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Gráfico de contribuições de ${data.user}: ${data.total} no último ano">
<style>
  .bg{fill:#0d1117;stroke:#30363d}
  text{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,'Liberation Mono',monospace}
  .lbl{fill:#7d8590;font-size:11px}
  .ttl{fill:#e6edf3;font-size:14px;font-weight:600}
  .val{fill:#39d353;font-size:15px;font-weight:700}
  .c{opacity:0;transform-box:fill-box;transform-origin:center;animation:drop .5s cubic-bezier(.2,.8,.3,1.2) forwards}
  .on{filter:drop-shadow(0 0 2px rgba(57,211,83,.45))}
  .st{opacity:0;animation:fade .6s ease-out forwards}
  @keyframes drop{from{opacity:0;transform:translateY(-10px) scale(.4)}to{opacity:1;transform:none}}
  @keyframes fade{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
</style>
<rect class="bg" x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="10"/>
<text x="${LEFT}" y="28" class="ttl">${data.user} · atividade no GitHub</text>
<text x="${RIGHT}" y="28" class="lbl" text-anchor="end">atualizado em ${fmt(data.updated.slice(0, 10))}</text>
${monthLabels}${dias}${cells}${legend}
<line x1="${LEFT}" x2="${RIGHT}" y1="${H - 56}" y2="${H - 56}" stroke="#21262d"/>
${statsSvg}
</svg>`;
writeFileSync('contrib-heatmap.svg', svg);
console.log('OK: contrib-heatmap.svg');
