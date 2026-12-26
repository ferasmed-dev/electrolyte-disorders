// Schematic: what sodium and potassium do. A body filled like a glass with intracellular, interstitial and plasma
// water; a brain inside a fixed skull that swells or shrinks with intracellular volume (and lights the pons when
// a too-fast correction risks osmotic demyelination); one cell with water arrows crossing its membrane according
// to plasma osmolality; the collecting duct with ADH-driven aquaporin-2; and a live ECG redrawn from serum K⁺ and
// QRS width. The site of the selected entity is highlighted. Built once per entity and language, then updated.
import { stage, set, txt, show, place, hot, clamp, esc } from './kit.js';

const BODY = 'M120 22C134 22 140 33 139 46C138 57 133 64 129 68V78C136 84 150 84 158 90C168 97 169 112 170 128C172 150 175 172 177 196C177 206 169 208 167 199C164 178 160 158 156 138C155 152 155 164 156 178C158 200 156 226 152 250C150 280 148 300 147 322C147 332 128 332 128 322C127 290 125 250 121 214H119C115 250 113 290 112 322C112 332 93 332 93 322C92 300 90 280 88 250C84 226 82 200 84 178C85 164 85 152 84 138C80 158 76 178 73 199C71 208 63 206 63 196C65 172 68 150 70 128C71 112 72 97 82 90C90 84 104 84 111 78V68C107 64 102 57 101 46C100 33 106 22 120 22Z';
const TOP = 70, BOT = 330; // fillable height of the body

function build(e, tr) {
  const L = (k) => esc(tr(`schem.${k}`));
  const arrows = (dir) => [0, 1, 2, 3].map((i) => {
    const a = (i / 4) * Math.PI * 2 + 0.4, cx = 380, cy = 300;
    const x1 = cx + Math.cos(a) * 62, y1 = cy + Math.sin(a) * 38, x2 = cx + Math.cos(a) * 40, y2 = cy + Math.sin(a) * 24;
    return dir === 'in' ? `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="var(--s1)" stroke-width="3" marker-end="url(#wa)"/>` : `<path d="M${x2} ${y2} L${x1} ${y1}" stroke="var(--s1)" stroke-width="3" marker-end="url(#wa)"/>`;
  }).join('');
  return `<svg viewBox="0 0 720 420" role="img" aria-label="${L('aria')}">
  <defs>
    <clipPath id="bodyClip"><path d="${BODY}"/></clipPath>
    <marker id="wa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="var(--s1)"/></marker>
  </defs>
  <text data-r="nak" x="360" y="28" text-anchor="middle" class="big"></text>
  <text x="360" y="44" text-anchor="middle" class="small muted">mEq/L</text>
  <!-- body water -->
  <g clip-path="url(#bodyClip)">
    <rect x="60" y="0" width="120" height="400" fill="url(#gSkn)"/>
    <rect data-r="wIcf" x="60" y="${BOT}" width="120" height="0" fill="var(--cyst)"/>
    <rect data-r="wIsf" x="60" y="${BOT}" width="120" height="0" fill="var(--band)" style="fill: color-mix(in srgb, var(--s1) 22%, var(--cyst))"/>
    <rect data-r="wPl" x="60" y="${BOT}" width="120" height="0" fill="#D9483B" opacity=".7"/>
  </g>
  <path d="${BODY}" fill="url(#gSkn)" opacity=".28"/><path data-r="bodyOut" d="${BODY}" fill="none" stroke="#BD8763" stroke-width="3.4" filter="url(#rel)"/>
  <g class="small">
    <text data-r="tIcf" x="184" y="300" class="small"></text>
    <text data-r="tIsf" x="184" y="200" class="small"></text>
    <text data-r="tPl" x="184" y="160" class="small"></text>
  </g>
  <!-- brain in a fixed skull -->
  <path d="M286 150 C 286 92 328 58 386 58 C 444 58 486 92 486 150 C 486 186 468 206 446 214 H 326 C 304 206 286 186 286 150 Z" fill="url(#gBon)" stroke="#A08A58" stroke-width="5" filter="url(#rel)"/><path d="M297 150C297 100 336 69 386 69C436 69 475 100 475 150C475 180 460 196 442 203H330C312 196 297 180 297 150Z" fill="#CFE6F2"/>
  <g data-r="brain" style="transform: translate(386px, 146px) scale(.9)">
    <path data-r="brainP" d="M-88 0 C -88 -50 -50 -76 0 -76 C 50 -76 88 -50 88 0 C 88 34 66 54 40 60 H -40 C -66 54 -88 34 -88 0 Z" fill="url(#gBrn)" stroke="#8E5A50" stroke-width="2" vector-effect="non-scaling-stroke" filter="url(#relB)"/>
    <path d="M0 -76V-34M-20 -73C-24-60-14-54-20-42M-42 -65C-48-54-34-46-40-34M-62 -50C-64-40-50-34-54-24M-79 -28C-74-20-62-22-60-12M-87 -4C-76-4-72 6-60 4M-84 22C-72 18-66 28-54 22M-66 44C-60 34-50 40-42 30M-40 60C-38 48-30 50-26 40M20 -73C24-60 14-54 20-42M42 -65C48-54 34-46 40-34M62 -50C64-40 50-34 54-24M79 -28C74-20 62-22 60-12M87 -4C76-4 72 6 60 4M84 22C72 18 66 28 54 22M66 44C60 34 50 40 42 30M40 60C38 48 30 50 26 40" fill="none" stroke="#8E5A50" stroke-width="2.2" stroke-linecap="round" vector-effect="non-scaling-stroke"/><path d="M-4 -30C-22-34-34-20-28-4C-20-10-10-12-4-8ZM4 -30C22-34 34-20 28-4C20-10 10-12 4-8Z" fill="#BFE0EE" stroke="#6E93A8" vector-effect="non-scaling-stroke"/><path d="M-30 6C-26 24-10 28-6 14M30 6C26 24 10 28 6 14" fill="none" stroke="#A47A6E" stroke-width="5" stroke-linecap="round" vector-effect="non-scaling-stroke"/>
  </g>
  <rect data-r="pons" x="370" y="196" width="32" height="18" rx="7" fill="#F2C94C" stroke="#8A5E14" opacity="0"/>
  <text data-r="ponsT" x="410" y="232" class="small" opacity="0" style="fill:var(--hot);font-weight:700">${L('ods')}</text>
  <text data-r="brainT" x="386" y="232" text-anchor="middle" class="small">${L('cerebro')}</text>
  <!-- one cell, water crossing the membrane -->
  <ellipse data-r="cell" cx="380" cy="300" rx="34" ry="21" fill="url(#gCel)" stroke="#A8604E" stroke-width="2.5" filter="url(#rel)"/>
  <g data-r="win" opacity="0">${arrows('in')}</g>
  <g data-r="wout" opacity="0">${arrows('out')}</g>
  <text data-r="posm" x="362" y="360" text-anchor="middle" class="val"></text>
  <text data-r="cellT" x="380" y="306" text-anchor="middle" class="small" style="fill:#3E1E18;font-weight:600">${L('neurona')}</text>
  <!-- collecting duct with AQP2 -->
  <g data-r="cd">
    <rect x="504" y="60" width="200" height="86" rx="12" fill="url(#gCel)" stroke="#A8604E" stroke-width="1.5" filter="url(#rel)"/><path d="M554 86V146M604 86V146M654 86V146" stroke="#C98A78" stroke-width="1.6"/>${[529,579,629,679].map((x)=>`<circle cx="${x}" cy="134" r="7" fill="url(#gNuc)"/>`).join('')}
    <text x="514" y="80" class="small" style="fill:#3E1E18;font-weight:600">${L('colector')}</text>
  </g>
  ${Array.from({ length: 8 }, (_, i) => `<rect data-r="aq${i}" x="${516 + i * 23}" y="94" width="12" height="30" rx="5" fill="url(#gPrB)" stroke="#1F4472" opacity=".12"/>`).join('')}
  <text data-r="adh" x="604" y="166" text-anchor="middle" class="val"></text>
  <!-- ECG -->
  <g data-r="ecgBox"><rect x="440" y="250" width="270" height="150" rx="12" fill="var(--surface)" stroke="var(--ring)"/>
    <text x="452" y="270" class="small">${L('ecg')}</text></g>
  <path d="M452 340 H 698" stroke="var(--grid)"/>
  <path data-r="ecg" d="" fill="none" stroke="var(--s1)" stroke-width="2.2" stroke-linejoin="round"/>
  <text data-r="qrs" x="698" y="390" text-anchor="end" class="val"></text>
</svg>`;
}

function beat(x0, k, qrs) {
  const tH = clamp(14 + (k - 4.2) * 16, 6, 62);
  const uH = k < 3.5 ? Math.min(16, (3.5 - k) * 11) : 0;
  const w = clamp(qrs / 10, 6, 22);
  const peaked = k > 5.5;
  return `M${x0} 340 h8 q5 -7 10 0 h8 l${w / 3} 7 l${w / 3} -48 l${w / 3} 56 l4 -15 h12 q${peaked ? 5 : 12} ${-tH} ${peaked ? 10 : 24} 0 h4 ${uH ? `q6 ${-uH} 12 0` : 'h12'} h12`;
}

export function drawSchematic(box, e, pt, tr) {
  const R = stage(box, `${e.key}|${tr('schem.aria')}`, () => build(e, tr));
  const g = pt.g;
  txt(R.nak, `Na⁺ ${Math.round(g.na)} · K⁺ ${g.k.toFixed(1)}`);
  // body water: the body holds ≈ 42 L when full
  const vic = clamp(g.vic ?? 25, 15, 34), vec = clamp(g.vec ?? 15, 6, 28);
  const isf = vec * 2 / 3, pl = vec / 3;
  const per = (BOT - TOP) / 46;
  const hI = vic * per, hS = isf * per, hP = pl * per;
  set(R.wIcf, { y: BOT - hI, height: hI });
  set(R.wIsf, { y: BOT - hI - hS, height: hS });
  set(R.wPl, { y: BOT - hI - hS - hP, height: hP });
  txt(R.tIcf, `${tr('schem.lic')} ${vic.toFixed(1)} L`); set(R.tIcf, { y: BOT - hI / 2 + 4 });
  txt(R.tIsf, `${tr('schem.intersticial')} ${isf.toFixed(1)} L`); set(R.tIsf, { y: BOT - hI - hS / 2 + 4 });
  txt(R.tPl, `${tr('schem.plasma')} ${pl.toFixed(1)} L`); set(R.tPl, { y: BOT - hI - hS - hP - 6 });
  hot(R.bodyOut, e.loc === 'vec'); hot(R.tIsf, e.loc === 'vec'); hot(R.tPl, e.loc === 'vec');
  // brain and the cell swell with intracellular water; ODS lights the pons
  const sw = Math.cbrt(vic / 25);
  // exaggerated on purpose: a few litres of cell water is what squeezes the brain against the skull
  place(R.brain, 386, 146, clamp(0.86 + (vic - 25) * 0.035, 0.7, 1));
  hot(R.brainP, e.loc === 'cerebro' && (g.cerebro || 0) > 0.5); hot(R.brainT, e.loc === 'cerebro');
  const ods = (g.ods || 0) > 0.2;
  show(R.pons, ods, 0.9); show(R.ponsT, ods);
  show(R.brainT, !ods);
  set(R.cell, { rx: 34 * sw, ry: 21 * sw });
  const posm = g.posm ?? 285;
  show(R.win, posm < 278); show(R.wout, posm > 292);
  txt(R.posm, `Posm ${Math.round(posm)} mOsm/kg`);
  // collecting duct
  hot(R.cd.querySelector('rect'), e.loc === 'colector'); hot(R.cd.querySelector('text'), e.loc === 'colector');
  const aqp = Math.round((g.adh ?? 0.4) * 8);
  for (let i = 0; i < 8; i++) set(R[`aq${i}`], { opacity: i < aqp ? 0.9 : 0.12 });
  txt(R.adh, `ADH ${Math.round((g.adh ?? 0) * 100)} % · AQP2`);
  // ECG from potassium and QRS width
  const k = g.k, qrs = g.qrs || 90;
  set(R.ecg, { d: `${beat(452, k, qrs)} ${beat(536, k, qrs)} ${beat(620, k, qrs)}`, stroke: k > 5.5 || k < 3.5 ? 'var(--hot)' : 'var(--s1)' });
  hot(R.ecgBox.querySelector('rect'), e.loc === 'corazon'); hot(R.ecgBox.querySelector('text'), e.loc === 'corazon');
  txt(R.qrs, `QRS ${Math.round(qrs)} ms`);
}
