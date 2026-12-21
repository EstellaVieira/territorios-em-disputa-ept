import React from 'react';
import { styles as defaultStyles } from '../styles/gameStyles';

// Cores distintas para os pinos das 6 equipes
const CORES_PINOS = [
  '#ea580c', // Equipe 1 - Laranja
  '#eab308', // Equipe 2 - Amarelo
  '#16a34a', // Equipe 3 - Verde
  '#06b6d4', // Equipe 4 - Ciano
  '#8b5cf6', // Equipe 5 - Roxo
  '#ec4899', // Equipe 6 - Rosa
];

// Coordenadas exatas (x%, y%) mapeadas sobre a imagem do seu tabuleiro (Página 1)
const COORDENADAS_TRILHA = {
  0: { x: 11.5, y: 24.5 }, // START
  1: { x: 24.0, y: 25.0 }, // Casa 1
  2: { x: 35.5, y: 24.5 }, // Casa 2
  3: { x: 47.0, y: 22.0 }, // Casa 3
  4: { x: 58.0, y: 20.5 }, // Casa 4
  5: { x: 69.5, y: 21.5 }, // Casa 5
  6: { x: 79.0, y: 49.0 }, // Casa 6 (curva direita)
  7: { x: 68.5, y: 54.5 }, // Casa 7
  8: { x: 58.5, y: 55.0 }, // Casa 8
  9: { x: 20.0, y: 54.0 }, // Casa 9 (curva esquerda)
  10: { x: 14.0, y: 69.5 }, // Casa 10
  11: { x: 51.0, y: 80.5 }, // Casa 11
  12: { x: 62.5, y: 80.5 }, // Casa 12
  13: { x: 76.5, y: 79.0 }, // FINISH (Chegada na escola)
};

export function BoardScreen({
  styles = defaultStyles,
  darkMode = false,
  modoTema = 'claro',
  jogadores,
  turnoAtual,
  cartaAtiva,
  totalCasas,
  avisoTurno,
  onPuxarCarta,
  onEncerrarPartida,
}) {
  const ehAltoContraste = modoTema === 'altoContraste';
  return (
    <div>
      {/* Alerta de Turno Extra ou Jogador Bloqueado */}
      {avisoTurno && (
        <div
          style={{
            backgroundColor: darkMode ? '#422006' : '#fef9c3',
            border: `1px solid ${darkMode ? '#a16207' : '#fde047'}`,
            color: darkMode ? '#fef08a' : '#854d0e',
            padding: '10px 14px',
            borderRadius: '8px',
            marginBottom: '12px',
            fontSize: '0.9rem',
            fontWeight: 'bold',
          }}
        >
          {avisoTurno}
        </div>
      )}

      {/* Painel de Turno Atual */}
      <div style={styles.turnBar}>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '6px',
            flex: '1 1 auto',
          }}
        >
          <span style={styles.badgeTurn}>Vez de jogar:</span>
          <strong style={{ fontSize: '1.1rem' }}>
            {jogadores[turnoAtual].nome}
          </strong>
          <span
            style={{
              ...styles.territoryTag,
              marginLeft: 0,
              backgroundColor:
                jogadores[turnoAtual].territorio === 'nobre'
                  ? '#dbeafe'
                  : '#fee2e2',
              color:
                jogadores[turnoAtual].territorio === 'nobre'
                  ? '#1e40af'
                  : '#991b1b',
            }}
          >
            {jogadores[turnoAtual].territorio === 'nobre'
              ? 'Área Nobre'
              : 'Área Periférica'}
          </span>
        </div>

        <div
          style={{
            display: 'flex',
            gap: '8px',
            alignItems: 'center',
            flex: '1 1 auto',
            justifyContent: 'center',
          }}
        >
          <button
            onClick={onPuxarCarta}
            disabled={cartaAtiva !== null}
            style={{ ...styles.btnAction, flex: 1 }}
          >
            Puxar Carta
          </button>
          <button
            onClick={onEncerrarPartida}
            style={styles.btnSecondary}
            title="Voltar para a tela inicial"
          >
            Sair
          </button>
        </div>
      </div>

      {/* Tabuleiro Visual com Pinos Animados */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '920px',
          margin: '0 auto 16px',
          borderRadius: '14px',
          overflow: 'hidden',
          border: `3px solid ${darkMode ? '#334155' : '#cbd5e1'}`,
          boxShadow: '0 10px 25px rgba(0,0,0,0.18)',
          backgroundColor: '#ffffff',
        }}
      >
        <img
          src="/tabuleiro.jpg"
          alt="Tabuleiro Territórios em Disputa"
          style={{
            width: '100%',
            height: 'auto',
            display: 'block',
            userSelect: 'none',
          }}
        />

        {/* Pinos das Equipes */}
        {jogadores.map((jogador, idx) => {
          const posSegura = Math.min(Math.max(jogador.posicao, 0), 13);
          const coord = COORDENADAS_TRILHA[posSegura];
          const ehVezDele = idx === turnoAtual;

          // Espalhamento proporcional em % (funciona igual no PC e no celular)
          const deslocamentoX = ((idx % 3) - 1) * 1.6;
          const deslocamentoY = (Math.floor(idx / 3) - 0.5) * 2.2;

          return (
            <div
              key={jogador.id}
              title={`${jogador.nome} (${jogador.territorio === 'nobre' ? 'Área Nobre' : 'Área Periférica'
                }) - Casa ${jogador.posicao}`}
              style={{
                position: 'absolute',
                left: `${coord.x + deslocamentoX}%`,
                top: `${coord.y + deslocamentoY}%`,
                transform: ehVezDele
                  ? 'translate(-50%, -50%) scale(1.2)'
                  : 'translate(-50%, -50%)',
                width: 'clamp(16px, 3.2vw, 26px)',
                height: 'clamp(16px, 3.2vw, 26px)',
                borderRadius: '50%',
                backgroundColor: CORES_PINOS[idx % CORES_PINOS.length],
                border: '2px solid #ffffff',
                color: '#ffffff',
                fontWeight: 'bold',
                fontSize: 'clamp(9px, 1.8vw, 12px)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: ehVezDele
                  ? '0 0 0 2px #16a34a, 0 3px 8px rgba(0,0,0,0.5)'
                  : '0 2px 5px rgba(0,0,0,0.45)',
                transition: 'all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)',
                zIndex: ehVezDele ? 20 : 10,
                cursor: 'pointer',
              }}
            >
              {idx + 1}
            </div>
          );
        })}
      </div>

      {/* Legenda / Placar Compacto das Equipes */}
      {/* Ranking das Equipes (Ordenado pela posição no tabuleiro) */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
        }}
      >
        {jogadores
          .map((jogador, indiceOriginal) => ({ ...jogador, indiceOriginal }))
          .sort((a, b) => b.posicao - a.posicao)
          .map((jogador, posicaoRanking) => {
            const idx = jogador.indiceOriginal;
            const ehVezDele = idx === turnoAtual;

            const bordaNormal = ehAltoContraste
              ? '1px solid #facc15'
              : `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`;
            const bordaAtiva = ehAltoContraste
              ? '3px solid #facc15'
              : '2px solid #16a34a';
            const fundoCartao = ehAltoContraste
              ? '#000000'
              : ehVezDele
                ? darkMode
                  ? '#052e16'
                  : '#f0fdf4'
                : darkMode
                  ? '#1e293b'
                  : '#ffffff';

            return (
              <div
                key={jogador.id}
                style={{
                  backgroundColor: fundoCartao,
                  borderTop: ehVezDele ? bordaAtiva : bordaNormal,
                  borderRight: ehVezDele ? bordaAtiva : bordaNormal,
                  borderBottom: ehVezDele ? bordaAtiva : bordaNormal,
                  borderLeft: ehAltoContraste
                    ? '6px solid #facc15'
                    : jogador.territorio === 'nobre'
                      ? '6px solid #2563eb'
                      : '6px solid #dc2626',
                  borderRadius: '8px',
                  padding: '10px 14px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '10px',
                }}
              >
                {/* Lado Esquerdo: Posição no Ranking + Pino + Nome + Território */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    minWidth: 0,
                  }}
                >
                  <span
                    style={{
                      fontWeight: 'bold',
                      fontSize: '0.95rem',
                      color: ehAltoContraste
                        ? '#facc15'
                        : darkMode
                          ? '#94a3b8'
                          : '#64748b',
                      minWidth: '24px',
                    }}
                  >
                    {posicaoRanking + 1}º
                  </span>

                  <span
                    style={{
                      width: '24px',
                      height: '24px',
                      borderRadius: '50%',
                      backgroundColor: CORES_PINOS[idx % CORES_PINOS.length],
                      color: '#fff',
                      fontSize: '12px',
                      fontWeight: 'bold',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    {idx + 1}
                  </span>

                  <div style={{ textAlign: 'left', overflow: 'hidden' }}>
                    <strong
                      style={{
                        fontSize: '0.95rem',
                        color: ehAltoContraste
                          ? ehVezDele
                            ? '#facc15'
                            : '#ffffff'
                          : undefined,
                        display: 'block',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {jogador.nome}
                    </strong>
                    <small
                      style={{
                        color: ehAltoContraste
                          ? '#facc15'
                          : darkMode
                            ? '#94a3b8'
                            : '#64748b',
                        display: 'block',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {jogador.territorio === 'nobre'
                        ? 'Área Nobre'
                        : 'Área Periférica'}
                    </small>
                  </div>
                </div>

                {/* Lado Direito: Casa Atual + Badge de Bloqueio */}
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-end',
                    gap: '4px',
                    flexShrink: 0,
                  }}
                >
                  <span
                    style={{
                      fontWeight: 'bold',
                      fontSize: '0.85rem',
                      color: ehAltoContraste
                        ? ehVezDele
                          ? '#facc15'
                          : '#ffffff'
                        : darkMode
                          ? '#e2e8f0'
                          : '#334155',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {jogador.posicao === 0
                      ? 'START'
                      : jogador.posicao >= totalCasas
                        ? 'FINISH 🏁'
                        : `Casa ${jogador.posicao}/${totalCasas - 1}`}
                  </span>

                  {jogador.turnosBloqueados > 0 && (
                    <span
                      style={{
                        backgroundColor: ehAltoContraste
                          ? '#facc15'
                          : darkMode
                            ? '#450a0a'
                            : '#fee2e2',
                        color: ehAltoContraste
                          ? '#000000'
                          : darkMode
                            ? '#fca5a5'
                            : '#dc2626',
                        padding: '2px 7px',
                        borderRadius: '6px',
                        fontSize: '0.75rem',
                        fontWeight: 'bold',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      ⏸ {jogador.turnosBloqueados} rod.
                    </span>
                  )}
                </div>
              </div>
            );
          })}
      </div>
    </div>
  );
}