// Desenhos das cartas, feitos em SVG (sem imagens externas).
const ceu = <rect width="200" height="130" fill="#dff1f4" />;
const chao = (cor = '#8fbf6a') => <path d="M0 100h200v30H0z" fill={cor} />;
const predio = (x, y, w, h, cor) => (
  <g>
    <rect x={x} y={y} width={w} height={h} fill={cor} />
    {[0, 1].map((l) => [0, 1, 2].map((c) => (
      <rect key={`${l}${c}`} x={x + 6 + c * ((w - 12) / 3)} y={y + 8 + l * 18} width={(w - 12) / 3 - 5} height="10" fill="#fff8" />
    )))}
  </g>
);
const arvore = (x, y, r = 16) => (
  <g>
    <rect x={x - 3} y={y} width="6" height="22" fill="#6b4226" />
    <circle cx={x} cy={y - 4} r={r} fill="#2f8f57" />
    <circle cx={x + r * 0.5} cy={y + 2} r={r * 0.6} fill="#3aa866" />
  </g>
);
const gota = (x, y, cor = '#2f86c6', s = 1) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M0-14C6-5 10 0 10 6a10 10 0 01-20 0c0-6 4-11 10-20z" fill={cor} />
);
const aviso = (x, y) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M0-22L24 18H-24z" fill="#f4b731" stroke="#3b2a1a" strokeWidth="3" strokeLinejoin="round" />
    <path d="M0-8v13M0 11v1" stroke="#3b2a1a" strokeWidth="5" strokeLinecap="round" />
  </g>
);
const pessoa = (x, y, cor, pele = '#8a5a3b') => (
  <g>
    <circle cx={x} cy={y} r="9" fill={pele} />
    <path d={`M${x - 12} ${y + 36}v-14a12 12 0 0124 0v14z`} fill={cor} />
  </g>
);

const desenhos = {
  escola: <>{ceu}{chao()}{predio(55, 48, 90, 54, '#e2813b')}<path d="M48 50L100 20l52 30z" fill="#9c3f2b" /><rect x="90" y="78" width="20" height="24" fill="#5a3a22" />{arvore(28, 82)}{arvore(174, 82)}</>,
  onibus: <>{ceu}{chao('#6b6f76')}{arvore(175, 78)}<rect x="30" y="48" width="125" height="52" rx="10" fill="#f4b731" />{[42, 72, 102].map((x) => <rect key={x} x={x} y="58" width="24" height="18" rx="3" fill="#bfe3f0" />)}<rect x="132" y="58" width="14" height="36" fill="#bfe3f0" /><circle cx="60" cy="101" r="11" fill="#222" /><circle cx="130" cy="101" r="11" fill="#222" /><path d="M10 115h180" stroke="#fff" strokeWidth="3" strokeDasharray="14 10" /></>,
  arvores: <>{ceu}<circle cx="100" cy="28" r="16" fill="#f8c63d" />{chao()}<path d="M80 130l14-55h12l14 55z" fill="#b9b2a4" />{arvore(28, 72, 24)}{arvore(62, 80, 17)}{arvore(140, 80, 17)}{arvore(172, 72, 24)}</>,
  coleta: <>{ceu}{chao('#6b6f76')}<rect x="30" y="52" width="80" height="48" rx="6" fill="#2f8f57" /><path d="M110 64h28l16 20v16h-44z" fill="#3aa866" /><circle cx="55" cy="102" r="11" fill="#222" /><circle cx="132" cy="102" r="11" fill="#222" />{['#2f86c6', '#d9483b', '#f4b731'].map((c, i) => <rect key={c} x={38 + i * 22} y="62" width="18" height="26" rx="3" fill={c} />)}{pessoa(175, 62, '#e2813b')}</>,
  buraco: <>{ceu}{chao('#6b6f76')}<ellipse cx="90" cy="112" rx="34" ry="10" fill="#3b2a1a" />{pessoa(45, 56, '#f4b731')}{pessoa(145, 56, '#f4b731', '#c68a62')}<path d="M55 78l30 30" stroke="#5a3a22" strokeWidth="5" />{aviso(178, 90)}</>,
  torneira: <>{ceu}<path d="M20 34h80a22 22 0 0122 22v12h-22V58H20z" fill="#7d8894" /><rect x="62" y="16" width="10" height="20" fill="#7d8894" /><rect x="48" y="12" width="38" height="9" rx="4" fill="#d9483b" />{gota(111, 90)}{chao('#c9b28f')}<path d="M62 100h98l-10 24H72z" fill="#e2813b" /></>,
  chuveiro: <>{ceu}<path d="M160 130V30a14 14 0 00-14-14h-32v14" fill="none" stroke="#7d8894" strokeWidth="8" /><path d="M94 40a20 12 0 0140 0z" fill="#7d8894" />{[96, 108, 120, 132].map((x) => <path key={x} d={`M${x} 46l-6 40`} stroke="#2f86c6" strokeWidth="3" strokeDasharray="8 6" />)}{pessoa(100, 92, '#2f8f57')}{gota(40, 68, '#2f86c6', 1.6)}</>,
  bairro: <>{ceu}{chao()}{predio(28, 55, 48, 47, '#6fa8c9')}{predio(88, 38, 44, 64, '#e8b04a')}{predio(144, 58, 40, 44, '#c96f6f')}{arvore(12, 82, 12)}{arvore(137, 84, 11)}</>,
  drenagem: <>{ceu}{chao('#6b6f76')}<path d="M0 60h90v40H0z" fill="#9aa3ab" />{[18, 45, 72].map((x) => <g key={x}><circle cx={x} cy="80" r="11" fill="#2b333b" /><path d={`M${x} 82v34`} stroke="#2f86c6" strokeWidth="9" /></g>)}<path d="M0 112h100v18H0z" fill="#2f86c6" />{arvore(130, 78)}{arvore(170, 78)}</>,
  carteira: <>{ceu}<rect x="42" y="38" width="116" height="70" rx="10" fill="#7a4a2b" /><rect x="112" y="60" width="52" height="28" rx="8" fill="#5a3418" /><circle cx="126" cy="74" r="6" fill="#d9b26a" /><path d="M60 52l30 26M90 52L60 78M75 48v34M56 65h40" stroke="#fff9" strokeWidth="1.5" /></>,
  lixo: <>{ceu}{chao('#a68a64')}<path d="M20 108q20-55 52-30 14-34 44-12 34-6 40 42z" fill="#5d5347" />{[[55, 88, '#2b333b'], [96, 80, '#d9483b'], [122, 94, '#2f86c6']].map(([x, y, c]) => <circle key={c} cx={x} cy={y} r="12" fill={c} />)}<g stroke="#8c2f1d" strokeWidth="4" fill="none" strokeLinecap="round"><path d="M140 112h26q16-2 12-22-3-10-12-6" /><path d="M146 112l-6 9M154 112l-2 10M162 112l4 9" /></g></>,
  premio: <>{ceu}{chao()}<rect x="62" y="62" width="76" height="46" fill="#d9483b" /><rect x="56" y="50" width="88" height="16" fill="#b8362b" /><path d="M94 50h12v58H94z" fill="#f4b731" /><path d="M100 50q-30-30-30-8 4 10 30 8zm0 0q30-30 30-8-4 10-30 8z" fill="#f4b731" />{[[25, 30], [50, 16], [160, 24], [178, 56], [30, 70]].map(([x, y], i) => <rect key={x} x={x} y={y} width="8" height="8" transform={`rotate(30 ${x} ${y})`} fill={['#2f86c6', '#f4b731', '#2f8f57'][i % 3]} />)}</>,
  encosta: <>{ceu}<path d="M0 130V18l70 20 90 92z" fill="#8fbf6a" /><path d="M40 30l34 14 70 70-20 16-56-50z" fill="#8a5a3b" />{chao('#6b6f76')}{[[120, 100, 12], [142, 110, 9], [104, 112, 7]].map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} fill="#5a3a22" />)}{aviso(172, 80)}</>,
  alerta: <>{ceu}<path d="M0 130V60l80-20 60 90z" fill="#a68a64" /><g transform="rotate(-8 58 45)">{predio(36, 24, 46, 40, '#e8b04a')}</g><path d="M78 52l-6 20 12 14-8 26" fill="none" stroke="#3b2a1a" strokeWidth="3" />{aviso(160, 76)}<path d="M118 108h82" stroke="#d9483b" strokeWidth="8" strokeDasharray="14 7" /></>,
  industria: <><rect width="200" height="130" fill="#f6dcc0" /><circle cx="166" cy="30" r="18" fill="#e8622c" />{chao('#a68a64')}<path d="M20 102V60l30 16V60l30 16V60l30 16v26z" fill="#7d8894" /><path d="M24 62V28h12v40M62 62V20h12v46" stroke="#7d8894" strokeWidth="12" fill="none" />{[[38, 18, 11], [56, 12, 9], [82, 10, 12], [102, 16, 9]].map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} fill="#8d8a86" opacity=".8" />)}{pessoa(150, 66, '#d9483b')}{gota(166, 62, '#2f86c6', 0.45)}</>,
  doente: <>{ceu}<rect x="20" y="86" width="160" height="20" fill="#5a7d9a" /><path d="M20 70v55M180 92v33" stroke="#5a3a22" strokeWidth="8" /><rect x="28" y="70" width="40" height="16" rx="8" fill="#fff" /><circle cx="54" cy="66" r="13" fill="#8a5a3b" /><path d="M66 86q10-30 60-18t54 18z" fill="#d9483b" /><path d="M100 46l38-20" stroke="#aaa" strokeWidth="6" strokeLinecap="round" /><circle cx="100" cy="46" r="5" fill="#d9483b" /></>,
  protesto: <>{ceu}{chao()}<rect x="36" y="20" width="128" height="30" rx="4" fill="#fff" stroke="#3b2a1a" strokeWidth="3" /><path d="M50 35h100" stroke="#3b2a1a" strokeWidth="5" strokeDasharray="22 7" /><path d="M45 50v38M155 50v38" stroke="#5a3a22" strokeWidth="4" />{pessoa(45, 72, '#d9483b')}{pessoa(82, 68, '#2f86c6', '#c68a62')}{pessoa(118, 72, '#2f8f57', '#5c3a26')}{pessoa(155, 68, '#e2813b')}</>,
  esgoto: <>{ceu}{chao('#a68a64')}<path d="M0 46h58v26H0z" fill="#9aa3ab" /><path d="M58 52q30 4 30 48H64q0-24-6-28z" fill="#6f7f3a" /><path d="M20 130q20-36 90-30t90 30z" fill="#6f7f3a" /><g fill="#55504a"><ellipse cx="146" cy="96" rx="22" ry="12" /><circle cx="168" cy="92" r="8" /></g><path d="M125 98q-20 4-14-14" stroke="#c99" strokeWidth="3" fill="none" /></>,
  alagamento: <><rect width="200" height="130" fill="#c3d0da" />{[20, 50, 80, 110, 140, 170].map((x) => <path key={x} d={`M${x} 8l-10 34`} stroke="#2f86c6" strokeWidth="3" strokeDasharray="9 7" />)}{predio(40, 62, 50, 50, '#e8b04a')}<path d="M34 64l31-22 31 22z" fill="#9c3f2b" />{predio(122, 52, 44, 60, '#8d99a6')}<path d="M0 96q25-10 50 0t50 0 50 0 50 0v34H0z" fill="#4a86a8" /></>,
};

export const DESENHOS = Object.keys(desenhos);

export function Ilustracao({ nome }) {
  return (
    <svg viewBox="0 0 200 130" className="ilustra" aria-hidden="true">
      {desenhos[nome] ?? desenhos.escola}
    </svg>
  );
}
