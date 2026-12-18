import React from 'react';
import { styles as defaultStyles } from '../styles/gameStyles';

export function BoardScreen({
  styles = defaultStyles,
  jogadores,
  turnoAtual,
  cartaAtiva,
  totalCasas,
  avisoTurno,
  onPuxarCarta,
  onEncerrarPartida,
}) {
  return (
    <div>
      {/* Alerta de Turno Extra ou Jogador Bloqueado */}
      {avisoTurno && (
        <div
          style={{
            backgroundColor: '#fef9c3',
            border: '1px solid #fde047',
            color: '#854d0e',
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
        <div>
          <span style={styles.badgeTurn}>Vez de jogar:</span>
          <strong style={{ fontSize: '1.2rem', marginLeft: '8px' }}>
            {jogadores[turnoAtual].nome}
          </strong>
          <span
            style={{
              ...styles.territoryTag,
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

        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <button
            onClick={onPuxarCarta}
            disabled={cartaAtiva !== null}
            style={styles.btnAction}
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

      {/* Tabuleiro Visual */}
      <div style={styles.board}>
        {jogadores.map((jogador, idx) => (
          <div
            key={jogador.id}
            style={{
              ...styles.trackRow,
              borderLeft:
                jogador.territorio === 'nobre'
                  ? '6px solid #2563eb'
                  : '6px solid #dc2626',
              backgroundColor: idx === turnoAtual ? '#f0fdf4' : '#ffffff',
            }}
          >
            <div style={styles.playerInfo}>
              <div>
                <strong>{jogador.nome}</strong>
                {jogador.turnosBloqueados > 0 && (
                  <span
                    style={{
                      marginLeft: '8px',
                      fontSize: '0.78rem',
                      color: '#dc2626',
                      fontWeight: 'bold',
                    }}
                  >
                    (⏸ {jogador.turnosBloqueados} rodada(s) bloqueada)
                  </span>
                )}
              </div>
              <small style={{ color: '#555' }}>
                {jogador.territorio === 'nobre'
                  ? 'Área Nobre'
                  : 'Área Periférica'}{' '}
                • Casa {jogador.posicao}/{totalCasas}
              </small>
            </div>

            <div style={styles.cellsContainer}>
              {Array.from({ length: totalCasas + 1 }).map((_, casaIndex) => (
                <div
                  key={casaIndex}
                  style={{
                    ...styles.cell,
                    backgroundColor:
                      casaIndex === totalCasas ? '#fef08a' : '#f1f5f9',
                    borderColor:
                      jogador.posicao === casaIndex ? '#16a34a' : '#cbd5e1',
                  }}
                >
                  {jogador.posicao === casaIndex
                    ? '📍'
                    : casaIndex === totalCasas
                    ? '🏁'
                    : casaIndex}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
