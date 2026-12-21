import React from 'react';
import { styles as defaultStyles } from '../styles/gameStyles';

export function SetupScreen({
  styles = defaultStyles,
  darkMode = false,
  nomesInput,
  onNomeChange,
  onIniciarJogo,
}) {
  return (
    <div style={{ ...styles.card, textAlign: 'left' }}>
      <header style={styles.header}>
        <h2 style={styles.title}>
          Transposição Digital de Jogo Educativo sobre Racismo Ambiental para a EPT
        </h2>
      </header>

      {/* Banner Superior */}
      <div
        style={{
          backgroundColor: darkMode ? '#052e16' : '#f0fdf4',
          border: `1px solid ${darkMode ? '#166534' : '#bbf7d0'}`,
          borderRadius: '10px',
          padding: '20px',
          textAlign: 'center',
          marginBottom: '24px',
          transition: 'background-color 0.3s ease',
        }}
      >
        <span
          style={{
            backgroundColor: '#16a34a',
            color: '#ffffff',
            padding: '4px 12px',
            borderRadius: '20px',
            fontSize: '0.8rem',
            fontWeight: 'bold',
            textTransform: 'uppercase',
          }}
        >
          ⚙️ Configuração da Partida
        </span>
        <h2
          style={{
            color: darkMode ? '#4ade80' : '#14532d',
            margin: '12px 0 6px',
            fontSize: '1.5rem',
          }}
        >
          6 Jogadores ou Equipes
        </h2>
        <p
          style={{
            margin: 0,
            color: darkMode ? '#cbd5e1' : '#334155',
            fontSize: '0.95rem',
            lineHeight: '1.5',
          }}
        >
          O sistema sorteará automaticamente{' '}
          <strong style={{ color: darkMode ? '#fca5a5' : '#991b1b' }}>
            4 equipes para a Área Periférica
          </strong>{' '}
          e{' '}
          <strong style={{ color: darkMode ? '#93c5fd' : '#1e40af' }}>
            2 equipes para a Área Nobre
          </strong>
          .
        </p>
      </div>

      {/* Título da Seção de Cadastro */}
      <h3
        style={{
          color: darkMode ? '#f1f5f9' : '#0f172a',
          marginBottom: '12px',
          fontSize: '1.1rem',
        }}
      >
        👥 Identificação dos Participantes
      </h3>

      {/* Grade de Cartões para cada Participante */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '12px',
          marginBottom: '24px',
        }}
      >
        {nomesInput.map((nome, index) => (
          <div
            key={index}
            style={{
              backgroundColor: darkMode ? '#0f172a' : '#f8fafc',
              border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
              borderLeft: '5px solid #16a34a',
              borderRadius: '8px',
              padding: '12px 14px',
              display: 'flex',
              flexDirection: 'column',
              gap: '6px',
            }}
          >
            <label
              style={{
                fontSize: '0.82rem',
                fontWeight: 'bold',
                color: darkMode ? '#94a3b8' : '#475569',
                textTransform: 'uppercase',
              }}
            >
              Participante {index + 1}
            </label>
            <input
              type="text"
              value={nome}
              onChange={(e) => onNomeChange(index, e.target.value)}
              placeholder={`Nome da Equipe ${index + 1}`}
              style={styles.input}
            />
          </div>
        ))}
      </div>

      {/* Caixa Informativa */}
      <div
        style={{
          ...styles.debriefingBox,
          textAlign: 'left',
          marginBottom: '20px',
        }}
      >
        <h4
          style={{
            marginTop: 0,
            marginBottom: '6px',
            color: darkMode ? '#4ade80' : '#14532d',
            fontSize: '0.98rem',
          }}
        >
          🎯 Dinâmica Assimétrica:
        </h4>
        <p
          style={{
            margin: 0,
            fontSize: '0.9rem',
            color: darkMode ? '#e2e8f0' : '#1e293b',
            lineHeight: '1.5',
          }}
        >
          Cada território possui um baralho próprio que reflete desigualdades
          reais de acesso a saneamento, infraestrutura e políticas públicas. Ao
          longo da partida, <strong>Cartas Coringas</strong> podem promover
          mobilidade territorial.
        </p>
      </div>

      {/* Botão Principal Centralizado */}
      <div style={{ textAlign: 'center' }}>
        <button onClick={onIniciarJogo} style={styles.btnPrimary}>
          Sortear Territórios e Iniciar Jogo
        </button>
      </div>
    </div>
  );
}
