// Tabuleiro desenhado em código, com o mesmo percurso em S do jogo físico.
const CASAS = [
    [88, 125], [232, 125], [358, 125], [484, 125], [610, 125], [736, 125],
    [808, 320], [654, 320], [500, 320], [346, 320],
    [236, 515], [392, 515], [548, 515], [760, 515],
  ];
  const TRILHA = 'M88 125H780C935 125 935 320 780 320H210C55 320 55 515 210 515H760';
  const PINOS = [[-34, -34], [0, -34], [34, -34], [-34, 34], [0, 34], [34, 34]];
  
  const arvore = (x, y, s = 1) => (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-4" y="0" width="8" height="24" fill="#6b4226" />
      <circle cy="-6" r="20" fill="#1f7a48" />
      <circle cx="10" cy="3" r="12" fill="#2f9c5e" />
    </g>
  );
  
  export function Tabuleiro({ times, idDaVez }) {
    return (
      <svg className="tabuleiro" viewBox="0 0 1000 620" role="img" aria-label="Tabuleiro com saída, 12 casas e chegada">
        <rect width="1000" height="620" rx="26" fill="#ffc15a" />
        <path d="M0 26Q0 0 26 0h290q-60 90-180 70T0 180z" fill="#22b866" />
        <path d="M320 0h330q-20 90-170 66T320 0z" fill="#59d3d6" />
        <path d="M660 0h314q26 0 26 26v190q-120 30-190-60T660 0z" fill="#f58a3c" />
        <path d="M0 250q140-30 180 60t-60 150T0 470z" fill="#d9593b" />
        <path d="M260 620q40-190 230-150t150-90 200-60 160 80v194q0 26-26 26z" fill="#e2763f" />
        <path d="M640 620q60-120 200-90t160-60v124q0 26-26 26z" fill="#59d3d6" />
        <path d="M0 500q110-20 130 60t100 60H26Q0 620 0 594z" fill="#22b866" />
  
        <path d={TRILHA} fill="none" stroke="#4d2f1b" strokeWidth="92" strokeLinecap="round" strokeLinejoin="round" transform="translate(0 7)" />
        <path d={TRILHA} fill="none" stroke="#ffe9bd" strokeWidth="84" strokeLinecap="round" strokeLinejoin="round" />
  
        {/* encosta com poste */}
        <g transform="translate(892 62)">
          <path d="M-58 30h112l-18 56-22-22-16 40-20-42-22 18z" fill="#6b4226" />
          <path d="M-64 30q60-24 124 0z" fill="#3aa866" />
          <path d="M-22 24v-58M-40-24h36M-36-14h28" stroke="#3b2a1a" strokeWidth="5" />
          <path d="M14 22V-2l18-14 18 14v24z" fill="#fff4dc" />
        </g>
        {/* efluente */}
        <g transform="translate(46 226)">
          <path d="M-46-22h58v30h-58z" fill="#8d99a6" />
          <path d="M12-7q30 4 34 36t40 22q-40 30-76 8t2-66z" fill="#7d8b34" />
        </g>
        {/* parque */}
        {arvore(96, 40, 0.9)}{arvore(540, 218, 0.95)}{arvore(585, 228, 0.7)}{arvore(245, 222, 0.8)}{arvore(940, 300)}
        {/* indústria */}
        <g transform="translate(372 200)">
          <path d="M0 48V14l24 13V14l24 13V14l24 13v21z" fill="#6f7b87" />
          <path d="M6 16v-34h11v40" fill="#6f7b87" />
          <circle cx="20" cy="-28" r="11" fill="#fff8" /><circle cx="38" cy="-34" r="14" fill="#fff8" />
        </g>
        {/* lixo */}
        <g transform="translate(470 420)">
          <path d="M-70 30q12-48 48-28 18-30 44-4 40-6 46 32z" fill="#55504a" />
          <circle cx="-30" cy="18" r="13" fill="#222" /><circle cx="12" cy="10" r="12" fill="#2f86c6" /><circle cx="42" cy="22" r="10" fill="#d9483b" />
        </g>
        {/* casa alagada */}
        <g transform="translate(660 420)">
          <path d="M-34 14v-24L0-34l34 24v24z" fill="#fff4dc" /><path d="M-40-8L0-38l40 30z" fill="#9c3f2b" />
          <path d="M-62 12q16-12 31 0t31 0 31 0 31 0v18H-62z" fill="#2f86c6" />
        </g>
        {/* escola */}
        <g transform="translate(908 500)">
          <path d="M-62 70v-80h124v80z" fill="#e2813b" /><path d="M-72-8L0-56 72-8z" fill="#9c3f2b" />
          <circle cy="-24" r="10" fill="#fff" />
          {[-48, -20, 20, 48].map((x) => <rect key={x} x={x - 8} y="6" width="16" height="20" fill="#bfe3f0" />)}
          <rect x="-11" y="38" width="22" height="32" fill="#5a3a22" />
        </g>
  
        {CASAS.map(([x, y], i) => {
          const ponta = i === 0 || i === CASAS.length - 1;
          const w = ponta ? 124 : 112;
          return (
            <g key={i}>
              <rect x={x - w / 2} y={y - 36} width={w} height="72" rx="12"
                fill={ponta ? '#1d6fb8' : i % 2 ? '#ffb52e' : '#47b7e8'} stroke="#4d2f1b" strokeWidth="3" />
              <text x={x} y={y + (ponta ? 9 : 15)} textAnchor="middle" className={ponta ? 'casa-ponta' : 'casa-num'}>
                {i === 0 ? 'SAÍDA' : i === CASAS.length - 1 ? 'CHEGADA' : i}
              </text>
            </g>
          );
        })}
  
        {times.map((t) => {
          const [x, y] = CASAS[t.pos];
          const [dx, dy] = PINOS[t.id];
          const vez = t.id === idDaVez;
          return (
            <g key={t.id} className="pino" style={{ transform: `translate(${x + dx}px, ${y + dy}px)` }}>
              {vez && <circle className="pulso" r="21" fill="none" stroke="#1c1c1c" strokeWidth="3" />}
              <circle r="16" fill={t.area === 'nobre' ? '#14589c' : '#2c7a1f'} stroke="#fff" strokeWidth="3" />
              <text textAnchor="middle" y="6" className="pino-num">{t.numero}</text>
              <title>{t.nome}</title>
            </g>
          );
        })}
      </svg>
    );
  }
  