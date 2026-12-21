import React from 'react';
import { styles as defaultStyles } from '../styles/gameStyles';

export function EndScreen({
  styles = defaultStyles,
  darkMode = false,
  vencedor,
  jogadores,
  onReiniciar,
}) {
  // Ordena o ranking do maior avanço para o menor
  const ranking = [...jogadores].sort((a, b) => b.posicao - a.posicao);

  return (
    <div style={{ ...styles.card, textAlign: 'left' }}>
      {/* Banner de Destaque do Vencedor */}
      <div
        style={{
          backgroundColor: darkMode ? '#052e16' : '#f0fdf4',
          border: `1px solid ${darkMode ? '#166534' : '#bbf7d0'}`,
          borderRadius: '10px',
          padding: '20px',
          textAlign: 'center',
          marginBottom: '24px',
        }}
      >
        <span
          style={{
            backgroundColor: '#16a34a',
            color: '#fff',
            padding: '4px 12px',
            borderRadius: '20px',
            fontSize: '0.8rem',
            fontWeight: 'bold',
            textTransform: 'uppercase',
          }}
        >
          🏁 Partida Encerrada
        </span>
        <h2
          style={{
            color: darkMode ? '#4ade80' : '#14532d',
            margin: '12px 0 4px',
            fontSize: '1.6rem',
          }}
        >
          Vencedor: {vencedor.nome}
        </h2>
        <p style={{ margin: 0, color: darkMode ? '#cbd5e1' : '#334155' }}>
          Território final:{' '}
          <strong
            style={{
              color:
                vencedor.territorio === 'nobre'
                  ? darkMode
                    ? '#93c5fd'
                    : '#1e40af'
                  : darkMode
                  ? '#fca5a5'
                  : '#991b1b',
            }}
          >
            {vencedor.territorio === 'nobre' ? 'Área Nobre' : 'Área Periférica'}
          </strong>
        </p>
      </div>

      {/* Relatório em Grade de Cartões */}
      <h3
        style={{
          color: darkMode ? '#f1f5f9' : '#0f172a',
          marginBottom: '12px',
          fontSize: '1.15rem',
        }}
      >
        📊 Relatório de Desigualdade e Desempenho Técnico
      </h3>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '12px',
          marginBottom: '24px',
        }}
      >
        {ranking.map((j, index) => {
          const isNobre = j.territorio === 'nobre';
          const totalRespondidas =
            (j.acertosTecnicos || 0) + (j.errosTecnicos || 0);

          return (
            <div
              key={j.id}
              style={{
                backgroundColor: darkMode ? '#0f172a' : '#f8fafc',
                borderTop: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
                borderRight: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
                borderBottom: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
                borderLeft: `5px solid ${isNobre ? '#2563eb' : '#dc2626'}`,
                borderRadius: '8px',
                padding: '12px 14px',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <strong
                  style={{
                    color: darkMode ? '#f1f5f9' : '#0f172a',
                    fontSize: '1rem',
                  }}
                >
                  {index + 1}º {j.nome}
                </strong>
                <span
                  style={{
                    backgroundColor: isNobre ? '#dbeafe' : '#fee2e2',
                    color: isNobre ? '#1e40af' : '#991b1b',
                    padding: '2px 8px',
                    borderRadius: '12px',
                    fontSize: '0.75rem',
                    fontWeight: 'bold',
                  }}
                >
                  {isNobre ? 'Área Nobre' : 'Área Periférica'}
                </span>
              </div>

              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '6px',
                  fontSize: '0.85rem',
                  color: darkMode ? '#94a3b8' : '#475569',
                }}
              >
                <span>
                  Avanço: <strong>Casa {j.posicao}</strong>
                </span>
                <span>
                  Acertos Técnicos:{' '}
                  <strong style={{ color: darkMode ? '#4ade80' : '#15803d' }}>
                    {j.acertosTecnicos || 0}/{totalRespondidas}
                  </strong>
                </span>
                <span>
                  Bloqueios:{' '}
                  <strong style={{ color: darkMode ? '#fca5a5' : '#dc2626' }}>
                    {j.cartasNegativas}
                  </strong>
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Caixa de Debriefing Alinhada à Esquerda */}
      <div style={{ ...styles.debriefingBox, textAlign: 'left' }}>
        <h4
          style={{
            marginTop: 0,
            marginBottom: '10px',
            color: darkMode ? '#4ade80' : '#14532d',
            fontSize: '1.05rem',
          }}
        >
          💡 Perguntas para Debate em Sala (Guia do Professor EPT - IFES):
        </h4>
        <ol
          style={{
            margin: 0,
            paddingLeft: '20px',
            lineHeight: '1.6',
            color: darkMode ? '#e2e8f0' : '#1e293b',
          }}
        >
          <li style={{ marginBottom: '8px' }}>
            Compare a coluna de <strong>Acertos Técnicos</strong> com a posição
            final: por que equipes da Área Periférica que acertaram várias
            decisões técnicas ainda enfrentaram mais bloqueios e atrasos?
          </li>
          <li style={{ marginBottom: '8px' }}>
            Como a atuação do(a) Técnico(a) em Meio Ambiente pode mitigar riscos
            em áreas vulneráveis, e quais são os limites da técnica quando
            faltam políticas públicas estruturais?
          </li>
          <li>
            Qual foi o papel das Cartas Coringas (mobilidade territorial) na
            compreensão de que o acesso a direitos ambientais ainda é
            condicionado pela desigualdade socioeconômica?
          </li>
        </ol>
      </div>

      {/* Botão Centralizado */}
      <div style={{ textAlign: 'center', marginTop: '20px' }}>
        <button onClick={onReiniciar} style={styles.btnPrimary}>
          Jogar Novamente
        </button>
      </div>
    </div>
  );
}