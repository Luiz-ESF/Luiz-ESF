// Gera ascii-banner.svg: "LUIZ / ESF" em estilo ASCII (ANSI Shadow) desenhado com formas,
// para não depender da fonte do visitante. Cada linha "digita" da esquerda p/ direita com cursor.
import { writeFileSync } from 'node:fs';

const STATIC = process.env.STATIC === '1';
const G = {
  L: ['██╗     ', '██║     ', '██║     ', '██║     ', '███████╗', '╚══════╝'],
  U: ['██╗   ██╗', '██║   ██║', '██║   ██║', '██║   ██║', '╚██████╔╝', ' ╚═════╝ '],
  I: ['██╗', '██║', '██║', '██║', '██║', '╚═╝'],
  Z: ['███████╗', '╚══███╔╝', '  ███╔╝ ', ' ███╔╝  ', '███████╗', '╚══════╝'],
  E: ['███████╗', '██╔════╝', '█████╗  ', '██╔══╝  ', '███████╗', '╚══════╝'],
  S: ['███████╗', '██╔════╝', '███████╗', '╚════██║', '███████║', '╚══════╝'],
  F: ['███████╗', '██╔════╝', '█████╗  ', '██╔══╝  ', '██║     ', '╚═╝     ']
};
const word = w => G[w[0]].map((_, r) => [...w].map(ch => G[ch][r]).join(''));
const blocks = [{ rows: word('LUIZ'), color: '#39d353' }, { rows: word('ESF'), color: '#58a6ff' }];

const W = 370, H = Number(process.env.BANNER_H || 387), CW = 9, CH = 16, X0 = 22;
const t = 1.6; // espessura das linhas duplas
function glyph(ch, x, y, color) {
  const s = `fill="${color}"`, sh = `fill="${color}" opacity=".45"`;
  const a = CW * 0.3, b = CW * 0.62, top = CH * 0.28, bot = CH * 0.62; // trilhos duplos
  const H2 = (x1, x2) => `<rect x="${x + x1}" y="${y + top}" width="${x2 - x1}" height="${t}" ${sh}/><rect x="${x + x1}" y="${y + bot}" width="${x2 - x1}" height="${t}" ${sh}/>`;
  const V2 = (y1, y2) => `<rect x="${x + a}" y="${y + y1}" width="${t}" height="${y2 - y1}" ${sh}/><rect x="${x + b}" y="${y + y1}" width="${t}" height="${y2 - y1}" ${sh}/>`;
  switch (ch) {
    case '█': return `<rect x="${x}" y="${y}" width="${CW + .3}" height="${CH + .3}" ${s}/>`;
    case '═': return H2(0, CW);
    case '║': return V2(0, CH);
    case '╗': return `<rect x="${x}" y="${y + top}" width="${b + t}" height="${t}" ${sh}/><rect x="${x}" y="${y + bot}" width="${a + t}" height="${t}" ${sh}/><rect x="${x + b}" y="${y + top}" width="${t}" height="${CH - top}" ${sh}/><rect x="${x + a}" y="${y + bot}" width="${t}" height="${CH - bot}" ${sh}/>`;
    case '╔': return `<rect x="${x + a}" y="${y + top}" width="${CW - a}" height="${t}" ${sh}/><rect x="${x + b}" y="${y + bot}" width="${CW - b}" height="${t}" ${sh}/><rect x="${x + a}" y="${y + top}" width="${t}" height="${CH - top}" ${sh}/><rect x="${x + b}" y="${y + bot}" width="${t}" height="${CH - bot}" ${sh}/>`;
    case '╝': return `<rect x="${x}" y="${y + top}" width="${a + t}" height="${t}" ${sh}/><rect x="${x}" y="${y + bot}" width="${b + t}" height="${t}" ${sh}/><rect x="${x + a}" y="${y}" width="${t}" height="${top}" ${sh}/><rect x="${x + b}" y="${y}" width="${t}" height="${bot}" ${sh}/>`;
    case '╚': return `<rect x="${x + b}" y="${y + top}" width="${CW - b}" height="${t}" ${sh}/><rect x="${x + a}" y="${y + bot}" width="${CW - a}" height="${t}" ${sh}/><rect x="${x + b}" y="${y}" width="${t}" height="${top}" ${sh}/><rect x="${x + a}" y="${y}" width="${t}" height="${bot}" ${sh}/>`;
    default: return '';
  }
}

let body = "", defs = "", row = 0, y = 88;
for (const blk of blocks) {
  for (const line of blk.rows) {
    const w = [...line].length * CW + 4;
    const begin = (0.4 + row * 0.16).toFixed(2), dur = 0.55;
    defs += `<clipPath id="r${row}"><rect x="${X0 - 2}" y="${y}" height="${CH + 1}" width="${STATIC ? w : 0}">${STATIC ? '' : `<animate attributeName="width" from="0" to="${w}" begin="${begin}s" dur="${dur}s" fill="freeze"/>`}</rect></clipPath>`;
    let g = '';
    [...line].forEach((ch, i) => { g += glyph(ch, X0 + i * CW, y, blk.color); });
    body += `<g clip-path="url(#r${row})">${g}</g>`;
    if (!STATIC) body += `<rect x="${X0}" y="${y}" width="${CW}" height="${CH}" fill="#e6edf3" opacity="0"><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.05;.95;1" begin="${begin}s" dur="${dur}s"/><animate attributeName="x" from="${X0}" to="${X0 + w - CW}" begin="${begin}s" dur="${dur}s" fill="freeze"/></rect>`;
    y += CH; row++;
  }
  y += 14;
}
const end = (0.4 + row * 0.16 + 0.6).toFixed(2);
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="LUIZ ESF em arte ASCII">
<style>text{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,'Liberation Mono',monospace}</style>
<defs>${defs}</defs>
<rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="10" fill="#0d1117" stroke="#30363d"/>
<path d="M.5 10.5a10 10 0 0 1 10-10h${W - 21}a10 10 0 0 1 10 10v22H.5z" fill="#161b22"/>
<circle cx="20" cy="17" r="5.5" fill="#ff5f57"/><circle cx="38" cy="17" r="5.5" fill="#febc2e"/><circle cx="56" cy="17" r="5.5" fill="#28c840"/>
<text x="${W / 2}" y="21" fill="#7d8590" font-size="11" text-anchor="middle">banner.sh</text>
<text x="${X0}" y="54" fill="#7d8590" font-size="12">$ cat banner.txt</text>
${body}
<text x="${X0}" y="${H - 20}" fill="#7d8590" font-size="12" opacity="${STATIC ? 1 : 0}">// eng. da computação · dev web${STATIC ? '' : `<animate attributeName="opacity" from="0" to="1" begin="${end}s" dur=".5s" fill="freeze"/>`}</text>
</svg>`;
writeFileSync('assets/ascii-banner.svg', svg);
console.log('OK: assets/ascii-banner.svg');
