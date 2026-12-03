// Gera assets/header.svg: capa animada do perfil (gradiente, grade, nome e tags)
import { writeFileSync, mkdirSync } from 'node:fs';

const STATIC = process.env.STATIC === '1';
const W = 900, H = 240;
const tags = ['Eng. da Computação · PUC Goiás', 'Suporte & Infra', 'Desenvolvimento', 'Banco de Dados', 'IA & Automação'];
const COLORS = ['#58a6ff', '#39d353', '#e3b341', '#ff7b72', '#bc8cff'];
const charW = 7.4;
let x = 0;
const widths = tags.map(t => t.length * charW + 28);
const total = widths.reduce((a, b) => a + b, 0) + (tags.length - 1) * 10;
x = (W - total) / 2;
const pills = tags.map((t, i) => {
  const w = widths[i], px = x; x += w + 10;
  return `<g class="in" style="animation-delay:${1.3 + i * 0.15}s"><rect x="${px}" y="170" width="${w}" height="28" rx="14" fill="${COLORS[i]}" fill-opacity=".12" stroke="${COLORS[i]}" stroke-opacity=".55"/><text x="${px + w / 2}" y="188.5" text-anchor="middle" class="tag" fill="${COLORS[i]}">${t.replace(/&/g, "&amp;")}</text></g>`;
}).join('');

let grid = '';
for (let gx = 0; gx <= W; gx += 30) grid += `<line x1="${gx}" y1="0" x2="${gx}" y2="${H}"/>`;
for (let gy = 0; gy <= H; gy += 30) grid += `<line x1="0" y1="${gy}" x2="${W}" y2="${gy}"/>`;

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Luiz Eduardo S. Farias — Engenharia da Computação, Infraestrutura de TI, Suporte e Desenvolvimento Web">
<defs>
  <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0d1117"/><stop offset=".55" stop-color="#0f1b2d"/><stop offset="1" stop-color="#0b2a1c"/></linearGradient>
  <linearGradient id="name" x1="0" x2="1"><stop offset="0" stop-color="#39d353"/><stop offset=".5" stop-color="#58a6ff"/><stop offset="1" stop-color="#bc8cff"/></linearGradient>
  <radialGradient id="glow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#39d353" stop-opacity=".35"/><stop offset="1" stop-color="#39d353" stop-opacity="0"/></radialGradient>
  <radialGradient id="glow2" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#58a6ff" stop-opacity=".3"/><stop offset="1" stop-color="#58a6ff" stop-opacity="0"/></radialGradient>
  <clipPath id="card"><rect width="${W}" height="${H}" rx="14"/></clipPath>
</defs>
<style>
  text{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,'Liberation Mono',monospace}
  .grid line{stroke:#30363d;stroke-opacity:.35;stroke-width:1}
  .nm{font-size:40px;font-weight:800;letter-spacing:.5px}
  .sub{font-size:14px;fill:#8b949e}
  .tag{font-size:12px;font-weight:600}
  .pr{font-size:13px;fill:#7d8590}
  ${STATIC ? '' : `.in{opacity:0;animation:up .6s ease-out forwards}
  @keyframes up{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
  .cur{animation:blink 1s steps(1) infinite}@keyframes blink{50%{opacity:0}}
  .orb{animation:drift 9s ease-in-out infinite alternate}.orb2{animation:drift 11s ease-in-out infinite alternate-reverse}
  @keyframes drift{from{transform:translate(0,0)}to{transform:translate(60px,-18px)}}`}
</style>
<g clip-path="url(#card)">
  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  <g class="grid">${grid}</g>
  <circle class="orb" cx="140" cy="200" r="170" fill="url(#glow)"/>
  <circle class="orb2" cx="780" cy="40" r="180" fill="url(#glow2)"/>
  <text x="28" y="34" class="pr in" style="animation-delay:.1s">luiz@github:~$ <tspan fill="#e6edf3">./apresentacao.sh</tspan><tspan class="cur" fill="#39d353"> ▍</tspan></text>
  <text x="${W / 2}" y="108" text-anchor="middle" class="nm in" fill="url(#name)" style="animation-delay:.4s">Luiz Eduardo S. Farias</text>
  <text x="${W / 2}" y="140" text-anchor="middle" class="sub in" style="animation-delay:.8s">do servidor ao banco de dados, da API à interface</text>
  ${pills}
</g>
<rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="14" fill="none" stroke="#30363d"/>
</svg>`;
mkdirSync('assets', { recursive: true });
writeFileSync('assets/header.svg', svg);
console.log('OK: assets/header.svg');
