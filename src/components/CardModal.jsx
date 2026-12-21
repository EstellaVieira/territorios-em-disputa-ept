import React, { useState, useEffect } from 'react';
import { styles as defaultStyles } from '../styles/gameStyles';

export function CardModal({
  styles = defaultStyles,
  darkMode = false,
  modoTema = 'claro',
  cartaAtiva,
  mostrarDadoReal,
  onToggleDadoReal,
  onAplicarEfeito,
}) {
  const [opcaoSelecionada, setOpcaoSelecionada] = useState(null);
  const [respondeu, setRespondeu] = useState(false);
  const [falando, setFalando] = useState(false);

  const ehAltoContraste = modoTema === 'altoContraste';

  // Reseta a pergunta e para a leitura toda vez que uma nova carta abre ou fecha
  useEffect(() => {
    setOpcaoSelecionada(null);
    setRespondeu(false);
    window.speechSynthesis?.cancel();
    setFalando(false);
    return () => window.speechSynthesis?.cancel();
  }, [cartaAtiva]);

  if (!cartaAtiva) return null;

  const temPergunta = Boolean(cartaAtiva.pergunta);
  const acertou =
    temPergunta && opcaoSelecionada === cartaAtiva.pergunta.respostaCorreta;

  // Cores auxiliares adaptadas para Claro, Escuro e Alto Contraste
  const corPositiva = ehAltoContraste
    ? '#facc15'
    : darkMode
      ? '#4ade80'
      : '#16a34a';
  const corNegativa = ehAltoContraste
    ? '#ffffff'
    : darkMode
      ? '#fca5a5'
      : '#dc2626';

  const alternarLeituraCarta = () => {
    if (!('speechSynthesis' in window)) {
      alert('Seu navegador não suporta leitura por voz.');
      return;
    }

    if (falando) {
      window.speechSynthesis.cancel();
      setFalando(false);
      return;
    }

    const partesTexto = [
      cartaAtiva.tipo === 'coringa'
        ? 'Carta Coringa.'
        : `Território ${cartaAtiva.territorio}.`,
      `${cartaAtiva.titulo}.`,
      cartaAtiva.descricao,
    ];

    if (temPergunta) {
      partesTexto.push(
        `Intervenção Técnica: ${cartaAtiva.pergunta.enunciado}`,
        ...cartaAtiva.pergunta.opcoes
      );
      if (respondeu) {
        partesTexto.push(
          acertou ? 'Decisão correta! Impacto mitigado.' : 'Decisão incorreta.',
          cartaAtiva.pergunta.explicacao
        );
      }
    }

    if ((!temPergunta || respondeu) && mostrarDadoReal) {
      partesTexto.push(`Dado real: ${cartaAtiva.dadoReal}`);
    }

    const fala = new SpeechSynthesisUtterance(partesTexto.join(' '));
    fala.lang = 'pt-BR';
    fala.rate = 1.05;
    fala.onend = () => setFalando(false);
    fala.onerror = () => setFalando(false);

    window.speechSynthesis.cancel();
    setFalando(true);
    window.speechSynthesis.speak(fala);
  };

  return (
    <div style={styles.modalOverlay}>
      <div style={styles.modal}>
        {/* Cabeçalho com Território e Botão de Áudio */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '8px',
            flexWrap: 'wrap',
          }}
        >
          <span
            style={{
              ...styles.territoryTag,
              marginLeft: 0,
              backgroundColor: ehAltoContraste
                ? '#facc15'
                : cartaAtiva.tipo === 'coringa'
                  ? '#fef08a'
                  : '#e2e8f0',
              color: ehAltoContraste ? '#000000' : '#1e293b',
            }}
          >
            {cartaAtiva.tipo === 'coringa'
              ? '★ CARTA CORINGA ★'
              : `Território: ${cartaAtiva.territorio.toUpperCase()}`}
          </span>

          <button
            type="button"
            onClick={alternarLeituraCarta}
            style={{
              ...styles.btnSecondary,
              fontSize: '0.8rem',
              padding: '6px 10px',
            }}
            aria-pressed={falando}
          >
            {falando ? '⏹ Parar Áudio' : '🔊 Ouvir Carta'}
          </button>
        </div>

        <h3
          style={{
            marginTop: '12px',
            color: ehAltoContraste
              ? '#facc15'
              : darkMode
                ? '#f8fafc'
                : '#0f172a',
          }}
        >
          {cartaAtiva.titulo}
        </h3>
        <p
          style={{
            lineHeight: '1.5',
            color: ehAltoContraste
              ? '#ffffff'
              : darkMode
                ? '#cbd5e1'
                : '#334155',
          }}
        >
          {cartaAtiva.descricao}
        </p>

        {/* Bloco da Pergunta Técnica (Modelo B) */}
        {temPergunta && (
          <div
            style={
              ehAltoContraste
                ? {
                  marginTop: '14px',
                  padding: '14px',
                  borderRadius: '10px',
                  backgroundColor: '#000000',
                  border: '2px solid #facc15',
                }
                : {
                  marginTop: '14px',
                  padding: '14px',
                  borderRadius: '10px',
                  backgroundColor: darkMode ? '#0f172a' : '#f1f5f9',
                  border: `1px solid ${darkMode ? '#334155' : '#cbd5e1'}`,
                }
            }
          >
            <strong
              style={{
                display: 'block',
                fontSize: '0.9rem',
                color: ehAltoContraste
                  ? '#facc15'
                  : darkMode
                    ? '#4ade80'
                    : '#15803d',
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
                color: ehAltoContraste
                  ? '#ffffff'
                  : darkMode
                    ? '#f1f5f9'
                    : '#0f172a',
              }}
            >
              {cartaAtiva.pergunta.enunciado}
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {cartaAtiva.pergunta.opcoes.map((opcao, idx) => {
                const selecionada = opcaoSelecionada === idx;
                const ehCorreta = idx === cartaAtiva.pergunta.respostaCorreta;

                let borda = ehAltoContraste
                  ? '2px solid #facc15'
                  : `1px solid ${darkMode ? '#334155' : '#cbd5e1'}`;
                let fundo = ehAltoContraste
                  ? '#000000'
                  : darkMode
                    ? '#1e293b'
                    : '#ffffff';
                let texto = ehAltoContraste
                  ? '#ffffff'
                  : darkMode
                    ? '#f1f5f9'
                    : '#1e293b';

                if (ehAltoContraste) {
                  if (respondeu) {
                    if (ehCorreta) {
                      fundo = '#facc15';
                      texto = '#000000';
                    } else if (selecionada && !ehCorreta) {
                      borda = '2px dashed #ffffff';
                    }
                  } else if (selecionada) {
                    fundo = '#facc15';
                    texto = '#000000';
                  }
                } else {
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
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={respondeu}
                    onClick={() => setOpcaoSelecionada(idx)}
                    style={{
                      textAlign: 'left',
                      padding: '10px 12px',
                      borderRadius: '8px',
                      border: borda,
                      backgroundColor: fundo,
                      color: texto,
                      fontWeight:
                        selecionada || (respondeu && ehCorreta)
                          ? 'bold'
                          : 'normal',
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
                  marginTop: '12px',
                  width: '100%',
                  opacity: opcaoSelecionada === null ? 0.5 : 1,
                }}
              >
                Confirmar Decisão Técnica
              </button>
            ) : (
              <div
                style={
                  ehAltoContraste
                    ? {
                      marginTop: '12px',
                      padding: '10px',
                      borderRadius: '8px',
                      fontSize: '0.86rem',
                      backgroundColor: '#000000',
                      border: '2px solid #facc15',
                      color: '#ffffff',
                    }
                    : {
                      marginTop: '12px',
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
                    }
                }
              >
                <strong
                  style={{ color: ehAltoContraste ? '#facc15' : undefined }}
                >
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
                <span style={{ color: corPositiva, fontWeight: 'bold' }}>
                  Avance{' '}
                  {acertou
                    ? cartaAtiva.efeitoCasas + 1
                    : cartaAtiva.efeitoCasas}{' '}
                  casa(s)
                  {acertou && ' (inclui +1 bônus técnico)'}
                </span>
              )}
              {cartaAtiva.efeitoCasas < 0 && (
                <span style={{ color: corNegativa, fontWeight: 'bold' }}>
                  {acertou && cartaAtiva.efeitoCasas === -1
                    ? 'Impacto mitigado: mantém posição atual!'
                    : `Volte ${Math.abs(
                      acertou
                        ? cartaAtiva.efeitoCasas + 1
                        : cartaAtiva.efeitoCasas
                    )} casa(s)`}
                </span>
              )}
              {cartaAtiva.pularTurnos > 0 && (
                <div
                  style={{
                    color: corNegativa,
                    marginTop: '4px',
                    fontWeight: 'bold',
                  }}
                >
                  {acertou && cartaAtiva.pularTurnos === 1
                    ? '⏸ Bloqueio evitado pela ação técnica!'
                    : `⏸ Fique ${acertou
                      ? cartaAtiva.pularTurnos - 1
                      : cartaAtiva.pularTurnos
                    } rodada(s) sem jogar!`}
                </div>
              )}
              {cartaAtiva.jogarNovamente && (
                <div
                  style={{
                    color: corPositiva,
                    marginTop: '4px',
                    fontWeight: 'bold',
                  }}
                >
                  🎲 Bônus: Jogue novamente!
                </div>
              )}
              {cartaAtiva.mudarTerritorio && (
                <div
                  style={{
                    color: ehAltoContraste
                      ? '#facc15'
                      : cartaAtiva.mudarTerritorio === 'nobre'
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
                type="button"
                onClick={onToggleDadoReal}
                style={{
                  ...styles.btnLink,
                  color: ehAltoContraste
                    ? '#facc15'
                    : darkMode
                      ? '#60a5fa'
                      : '#2563eb',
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
              type="button"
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