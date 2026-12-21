import React from 'react';
import { styles as defaultStyles } from '../styles/gameStyles';

export function CardModal({
  styles = defaultStyles,
  darkMode = false,
  cartaAtiva,
  mostrarDadoReal,
  onToggleDadoReal,
  onAplicarEfeito,
}) {
  if (!cartaAtiva) return null;

  return (
    <div style={styles.modalOverlay}>
      <div style={styles.modal}>
        <span
          style={{
            ...styles.territoryTag,
            marginLeft: 0,
            backgroundColor:
              cartaAtiva.tipo === 'coringa' ? '#fef08a' : '#e2e8f0',
            color: '#1e293b',
          }}
        >
          {cartaAtiva.tipo === 'coringa'
            ? '★ CARTA CORINGA ★'
            : `Território: ${cartaAtiva.territorio.toUpperCase()}`}
        </span>
        <h3
          style={{
            marginTop: '12px',
            color: darkMode ? '#f8fafc' : '#0f172a',
          }}
        >
          {cartaAtiva.titulo}
        </h3>
        <p
          style={{
            lineHeight: '1.5',
            color: darkMode ? '#cbd5e1' : '#334155',
          }}
        >
          {cartaAtiva.descricao}
        </p>

        <div style={styles.effectBox}>
          <strong>Consequência no Tabuleiro: </strong>
          {cartaAtiva.efeitoCasas > 0 && (
            <span
              style={{
                color: darkMode ? '#4ade80' : '#16a34a',
                fontWeight: 'bold',
              }}
            >
              Avance {cartaAtiva.efeitoCasas} casa(s)
            </span>
          )}
          {cartaAtiva.efeitoCasas < 0 && (
            <span
              style={{
                color: darkMode ? '#fca5a5' : '#dc2626',
                fontWeight: 'bold',
              }}
            >
              Volte {Math.abs(cartaAtiva.efeitoCasas)} casa(s)
            </span>
          )}
          {cartaAtiva.efeitoCasas === 0 &&
            !cartaAtiva.pularTurnos &&
            !cartaAtiva.mudarTerritorio && <span>Mantém posição atual</span>}

          {/* Penalidade de Pular Rodadas */}
          {cartaAtiva.pularTurnos > 0 && (
            <div
              style={{
                color: darkMode ? '#fca5a5' : '#dc2626',
                marginTop: '4px',
                fontWeight: 'bold',
              }}
            >
              ⏸ Fique {cartaAtiva.pularTurnos} rodada(s) sem jogar!
            </div>
          )}

          {/* Bônus de Jogar Novamente */}
          {cartaAtiva.jogarNovamente && (
            <div
              style={{
                color: darkMode ? '#4ade80' : '#16a34a',
                marginTop: '4px',
                fontWeight: 'bold',
              }}
            >
              🎲 Bônus: Jogue novamente!
            </div>
          )}

          {/* Mobilidade das Cartas Coringas */}
          {cartaAtiva.mudarTerritorio && (
            <div
              style={{
                color:
                  cartaAtiva.mudarTerritorio === 'nobre'
                    ? darkMode
                      ? '#93c5fd'
                      : '#2563eb'
                    : darkMode
                    ? '#fca5a5'
                    : '#dc2626',
                marginTop: '4px',
                fontWeight: 'bold',
              }}
            >
              {cartaAtiva.mudarTerritorio === 'nobre'
                ? '➔ Migra para a trilha da Área Nobre!'
                : '➔ Migra para a trilha da Área Periférica!'}
            </div>
          )}
        </div>

        <div style={{ marginTop: '12px' }}>
          <button
            onClick={onToggleDadoReal}
            style={{
              ...styles.btnLink,
              color: darkMode ? '#60a5fa' : '#2563eb',
            }}
          >
            {mostrarDadoReal
              ? 'Ocultar Dado Real'
              : '📊 Ver Dado Real / Base Científica'}
          </button>
          {mostrarDadoReal && (
            <div style={styles.realDataBox}>{cartaAtiva.dadoReal}</div>
          )}
        </div>

        <button
          onClick={onAplicarEfeito}
          style={{ ...styles.btnPrimary, width: '100%', marginTop: '16px' }}
        >
          Aplicar Efeito e Continuar
        </button>
      </div>
    </div>
  );
}
