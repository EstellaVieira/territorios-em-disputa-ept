import React, { useState, useEffect } from 'react';
import { styles as defaultStyles } from '../styles/gameStyles';

export function CardModal({
  styles = defaultStyles,
  darkMode = false,
  cartaAtiva,
  mostrarDadoReal,
  onToggleDadoReal,
  onAplicarEfeito,
}) {
  const [opcaoSelecionada, setOpcaoSelecionada] = useState(null);
  const [respondeu, setRespondeu] = useState(false);

  // Reseta a pergunta toda vez que uma nova carta é aberta
  useEffect(() => {
    setOpcaoSelecionada(null);
    setRespondeu(false);
  }, [cartaAtiva]);

  if (!cartaAtiva) return null;

  const temPergunta = Boolean(cartaAtiva.pergunta);
  const acertou =
    temPergunta && opcaoSelecionada === cartaAtiva.pergunta.respostaCorreta;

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

        <h3 style={{ marginTop: '12px', color: darkMode ? '#f8fafc' : '#0f172a' }}>
          {cartaAtiva.titulo}
        </h3>
        <p style={{ lineHeight: '1.5', color: darkMode ? '#cbd5e1' : '#334155' }}>
          {cartaAtiva.descricao}
        </p>

        {/* Bloco da Pergunta Técnica (Modelo B) */}
        {temPergunta && (
          <div
            style={{
              marginTop: '14px',
              padding: '14px',
              borderRadius: '10px',
              backgroundColor: darkMode ? '#0f172a' : '#f1f5f9',
              border: `1px solid ${darkMode ? '#334155' : '#cbd5e1'}`,
            }}
          >
            <strong
              style={{
                display: 'block',
                fontSize: '0.9rem',
                color: darkMode ? '#4ade80' : '#15803d',
                marginBottom: '6px',
              }}
            >
              🔬 Intervenção Técnica (Meio Ambiente):
            </strong>
            <p
              style={{
                margin: '0 0 10px 0',
                fontSize: '0.92rem',
                fontWeight: '600',
                color: darkMode ? '#f1f5f9' : '#0f172a',
              }}
            >
              {cartaAtiva.pergunta.enunciado}
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {cartaAtiva.pergunta.opcoes.map((opcao, idx) => {
                const selecionada = opcaoSelecionada === idx;
                const ehCorreta = idx === cartaAtiva.pergunta.respostaCorreta;

                let borda = `1px solid ${darkMode ? '#334155' : '#cbd5e1'}`;
                let fundo = darkMode ? '#1e293b' : '#ffffff';

                if (respondeu) {
                  if (ehCorreta) {
                    borda = '2px solid #16a34a';
                    fundo = darkMode ? '#052e16' : '#dcfce7';
                  } else if (selecionada && !ehCorreta) {
                    borda = '2px solid #dc2626';
                    fundo = darkMode ? '#450a0a' : '#fee2e2';
                  }
                } else if (selecionada) {
                  borda = '2px solid #2563eb';
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={respondeu}
                    onClick={() => setOpcaoSelecionada(idx)}
                    style={{
                      textAlign: 'left',
                      padding: '8px 12px',
                      borderRadius: '8px',
                      border: borda,
                      backgroundColor: fundo,
                      color: darkMode ? '#f1f5f9' : '#1e293b',
                      fontSize: '0.88rem',
                      cursor: respondeu ? 'default' : 'pointer',
                    }}
                  >
                    {opcao}
                  </button>
                );
              })}
            </div>

            {!respondeu ? (
              <button
                type="button"
                disabled={opcaoSelecionada === null}
                onClick={() => setRespondeu(true)}
                style={{
                  ...styles.btnAction,
                  marginTop: '10px',
                  width: '100%',
                  opacity: opcaoSelecionada === null ? 0.5 : 1,
                }}
              >
                Confirmar Decisão Técnica
              </button>
            ) : (
              <div
                style={{
                  marginTop: '10px',
                  padding: '10px',
                  borderRadius: '8px',
                  fontSize: '0.86rem',
                  backgroundColor: acertou
                    ? darkMode
                      ? '#052e16'
                      : '#dcfce7'
                    : darkMode
                    ? '#450a0a'
                    : '#fee2e2',
                  color: acertou
                    ? darkMode
                      ? '#86efac'
                      : '#166534'
                    : darkMode
                    ? '#fca5a5'
                    : '#991b1b',
                }}
              >
                <strong>
                  {acertou
                    ? '✅ Decisão correta! Impacto mitigado.'
                    : '❌ Decisão incorreta. A consequência original será aplicada.'}
                </strong>
                <p style={{ margin: '4px 0 0', lineHeight: '1.4' }}>
                  {cartaAtiva.pergunta.explicacao}
                </p>
              </div>
            )}
          </div>
        )}

        {/* Resumo do Efeito (mostra após responder ou se não houver pergunta) */}
        {(!temPergunta || respondeu) && (
          <>
            <div style={styles.effectBox}>
              <strong>Consequência Aplicada: </strong>
              {cartaAtiva.efeitoCasas > 0 && (
                <span style={{ color: darkMode ? '#4ade80' : '#16a34a', fontWeight: 'bold' }}>
                  Avance {acertou ? cartaAtiva.efeitoCasas + 1 : cartaAtiva.efeitoCasas} casa(s)
                  {acertou && ' (inclui +1 bônus técnico)'}
                </span>
              )}
              {cartaAtiva.efeitoCasas < 0 && (
                <span style={{ color: darkMode ? '#fca5a5' : '#dc2626', fontWeight: 'bold' }}>
                  {acertou && cartaAtiva.efeitoCasas === -1
                    ? 'Impacto mitigado: mantém posição atual!'
                    : `Volte ${Math.abs(acertou ? cartaAtiva.efeitoCasas + 1 : cartaAtiva.efeitoCasas)} casa(s)`}
                </span>
              )}
              {cartaAtiva.pularTurnos > 0 && (
                <div style={{ color: darkMode ? '#fca5a5' : '#dc2626', marginTop: '4px', fontWeight: 'bold' }}>
                  {acertou && cartaAtiva.pularTurnos === 1
                    ? '⏸ Bloqueio evitado pela ação técnica!'
                    : `⏸ Fique ${acertou ? cartaAtiva.pularTurnos - 1 : cartaAtiva.pularTurnos} rodada(s) sem jogar!`}
                </div>
              )}
              {cartaAtiva.jogarNovamente && (
                <div style={{ color: darkMode ? '#4ade80' : '#16a34a', marginTop: '4px', fontWeight: 'bold' }}>
                  🎲 Bônus: Jogue novamente!
                </div>
              )}
              {cartaAtiva.mudarTerritorio && (
                <div
                  style={{
                    color:
                      cartaAtiva.mudarTerritorio === 'nobre'
                        ? darkMode ? '#93c5fd' : '#2563eb'
                        : darkMode ? '#fca5a5' : '#dc2626',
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
              onClick={() => onAplicarEfeito(acertou)}
              style={{ ...styles.btnPrimary, width: '100%', marginTop: '16px' }}
            >
              Aplicar Efeito e Continuar
            </button>
          </>
        )}
      </div>
    </div>
  );
}