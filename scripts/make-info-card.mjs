// Gera info-card.svg: cartão estilo "neofetch" com entrada escalonada das linhas
import { writeFileSync } from 'node:fs';

const STATIC = process.env.STATIC === '1';
const W = 490, X = 22;
const rows = [
  ['Nome', 'Luiz Eduardo S. Farias'],
  ['Formação', 'Eng. da Computação · PUC Goiás'],
  ['Período', '8º período · em andamento'],
  ['Atuação', 'Analista de Suporte · LADFOOD'],
  ['Na TI', 'desde 2023 · suporte, redes e dados'],
  null,
  ['Back-end', 'Node.js · Python · PHP/Laravel · Rails'],
  ['Front-end', 'React · Next.js · Vue.js · TypeScript'],
  ['Dados', 'PostgreSQL · MySQL · SQLite'],
  ['IA', 'LLMs (API Claude) · RAG · Prompt'],
  null,
  ['Infra', 'Redes · MikroTik · Switches · Windows'],
  ['Destaque', 'atende-ai-triagem-inteligente'],
  ['Buscando', 'Estágio em TI'],
  ['LinkedIn', 'in/luiz-eduardo-santana-farias']
];
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
let y = 84, i = 0, lines = '';
for (const r of rows) {
  if (!r) { y += 10; continue; }
  const d = (0.5 + i * 0.12).toFixed(2);
  lines += `<g class="ln" style="animation-delay:${d}s"><text x="${X}" y="${y}"><tspan class="k">${esc(r[0])}</tspan><tspan class="m">:</tspan></text><text x="${X + 96}" y="${y}" class="v">${esc(r[1])}</text></g>`;
  y += 19; i++;
}
const COLORS = ['#ff7b72', '#ffa657', '#e3b341', '#3fb950', '#39d353', '#58a6ff', '#bc8cff', '#f778ba'];
const barDelay = (0.5 + i * 0.12 + 0.1).toFixed(2);
const bar = `<g class="ln" style="animation-delay:${barDelay}s">${COLORS.map((c, k) => `<rect x="${X + k * 26}" y="${y + 4}" width="22" height="12" rx="2" fill="${c}"/>`).join('')}</g>`;
const H = y + 36;
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Informações de Luiz Eduardo S. Farias">
<style>
  text{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,'Liberation Mono',monospace;font-size:13px}
  .k{fill:#39d353;font-weight:700}.m{fill:#7d8590}.v{fill:#e6edf3}
  .u{fill:#58a6ff;font-weight:700}.at{fill:#7d8590}
  ${STATIC ? '' : '.ln{opacity:0;animation:in .45s ease-out forwards}@keyframes in{from{opacity:0;transform:translateX(-12px)}to{opacity:1;transform:none}}'}
</style>
<rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="10" fill="#0d1117" stroke="#30363d"/>
<path d="M.5 10.5a10 10 0 0 1 10-10h${W - 21}a10 10 0 0 1 10 10v22H.5z" fill="#161b22"/>
<circle cx="20" cy="17" r="5.5" fill="#ff5f57"/><circle cx="38" cy="17" r="5.5" fill="#febc2e"/><circle cx="56" cy="17" r="5.5" fill="#28c840"/>
<text x="${W / 2}" y="21" fill="#7d8590" font-size="11" text-anchor="middle">luiz@github: ~</text>
<text x="${X}" y="54"><tspan class="u">luiz</tspan><tspan class="at">@</tspan><tspan class="u">github</tspan></text>
<line x1="${X}" x2="${X + 92}" y1="63" y2="63" stroke="#30363d"/>
${lines}${bar}
</svg>`;
writeFileSync('assets/info-card.svg', svg);
console.log('OK: assets/info-card.svg');
