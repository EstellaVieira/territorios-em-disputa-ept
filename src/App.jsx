import React, { useState, useEffect } from 'react';
import cartasData from './data/cartas.json';
import { getStyles } from './styles/gameStyles';
import { SetupScreen } from './components/SetupScreen';
import { BoardScreen } from './components/BoardScreen';
import { CardModal } from './components/CardModal';
import { EndScreen } from './components/EndScreen';

const TOTAL_CASAS = 13;

export default function App() {
  // Estados de acessibilidade visual (tema e tamanho da fonte)
  const [modoTema, setModoTema] = useState(() => {
    return localStorage.getItem('modoTema') || 'claro';
  });
  const [escalaFonte, setEscalaFonte] = useState(() => {
    return Number(localStorage.getItem('escalaFonte')) || 100;
  });

  const darkMode = modoTema === 'escuro' || modoTema === 'altoContraste';
  const styles = getStyles(modoTema, escalaFonte);

  // Atualiza a cor de fundo da página inteira e salva as preferências
  useEffect(() => {
    localStorage.setItem('modoTema', modoTema);
    const fundos = {
      claro: '#f8fafc',
      escuro: '#0f172a',
      altoContraste: '#000000',
    };
    document.body.style.backgroundColor = fundos[modoTema] || '#f8fafc';
    document.body.style.transition = 'background-color 0.3s ease';
    document.body.style.margin = '0';
  }, [modoTema]);

  useEffect(() => {
    localStorage.setItem('escalaFonte', escalaFonte);
    document.documentElement.style.fontSize = `${escalaFonte}%`;
  }, [escalaFonte]);

    // Abre ou esconde o tradutor VLibras sob demanda
    const alternarVLibras = () => {
      const containerVLibras = document.querySelector('[vw]');
      if (!containerVLibras) return;
  
      const iniciarEAbir = () => {
        containerVLibras.style.display = 'block';
        if (!window.__vlibrasIniciado && window.VLibras) {
          new window.VLibras.Widget('https://vlibras.gov.br');
          window.__vlibrasIniciado = true;
        }
        // Simula o clique no ícone azul do VLibras para abrir o avatar direto
        setTimeout(() => {
          const botaoAzul = containerVLibras.querySelector('[vw-access-button]');
          if (botaoAzul) botaoAzul.click();
        }, 300);
      };
  
      // Se já está visível, apenas esconde
      if (containerVLibras.style.display === 'block') {
        containerVLibras.style.display = 'none';
        return;
      }
  
      // Se o script já carregou, inicia; senão, injeta o script na hora
      if (window.VLibras) {
        iniciarEAbir();
      } else {
        const script = document.createElement('script');
        script.src = 'https://vlibras.gov.br';
        script.onload = iniciarEAbir;
        script.onerror = () =>
          alert('Não foi possível conectar ao servidor do VLibras no momento.');
        document.body.appendChild(script);
      }
    };  

  const [fase, setFase] = useState('SETUP');
  const [nomesInput, setNomesInput] = useState([
    'Equipe 1',
    'Equipe 2',
    'Equipe 3',
    'Equipe 4',
    'Equipe 5',
    'Equipe 6',
  ]);
  const [jogadores, setJogadores] = useState([]);
  const [turnoAtual, setTurnoAtual] = useState(0);
  const [cartaAtiva, setCartaAtiva] = useState(null);
  const [cartasUsadas, setCartasUsadas] = useState([]);
  const [mostrarDadoReal, setMostrarDadoReal] = useState(false);
  const [vencedor, setVencedor] = useState(null);
  const [avisoTurno, setAvisoTurno] = useState('');

  const handleNomeChange = (index, valor) => {
    const novosNomes = [...nomesInput];
    novosNomes[index] = valor;
    setNomesInput(novosNomes);
  };

  // Sorteio Assimétrico idêntico ao TCC: 4 Periferia e 2 Área Nobre
  const iniciarJogo = () => {
    const papeisEmbaralhados = [
      'periferica',
      'periferica',
      'periferica',
      'periferica',
      'nobre',
      'nobre',
    ];

    // Embaralhamento uniforme (Fisher-Yates)
    for (let i = papeisEmbaralhados.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [papeisEmbaralhados[i], papeisEmbaralhados[j]] = [
        papeisEmbaralhados[j],
        papeisEmbaralhados[i],
      ];
    }

    const listaJogadores = nomesInput.map((nome, idx) => ({
      id: idx,
      nome: nome.trim() || `Equipe ${idx + 1}`,
      territorio: papeisEmbaralhados[idx],
      posicao: 0,
      cartasNegativas: 0,
      turnosBloqueados: 0,
      acertosTecnicos: 0,
      errosTecnicos: 0,
    }));

    setJogadores(listaJogadores);
    setCartasUsadas([]);
    setTurnoAtual(0);
    setAvisoTurno('');
    setFase('JOGANDO');
  };

  const puxarCarta = () => {
    setAvisoTurno('');
    const jogador = jogadores[turnoAtual];

    // Filtra apenas cartas do território que ainda não saíram na partida
    let disponiveis = cartasData.filter(
      (c) =>
        c.territorio === jogador.territorio && !cartasUsadas.includes(c.id)
    );

    // Se todas as cartas desse território já foram usadas, reembaralha o monte dele
    if (disponiveis.length === 0) {
      disponiveis = cartasData.filter(
        (c) => c.territorio === jogador.territorio
      );
      setCartasUsadas((prev) =>
        prev.filter((id) => !disponiveis.some((c) => c.id === id))
      );
    }

    const cartaSorteada =
      disponiveis[Math.floor(Math.random() * disponiveis.length)];

    setCartasUsadas((prev) => [...prev, cartaSorteada.id]);
    setMostrarDadoReal(false);
    setCartaAtiva(cartaSorteada);
  };

  // Calcula quem é o próximo jogador válido (pulando quem está sem jogar)
  const avancarParaProximoTurno = (listaAtualizada, indiceAtual) => {
    let proximo = (indiceAtual + 1) % listaAtualizada.length;
    let mensagensPulo = [];

    for (let i = 0; i < listaAtualizada.length; i++) {
      if (listaAtualizada[proximo].turnosBloqueados > 0) {
        listaAtualizada[proximo].turnosBloqueados -= 1;
        mensagensPulo.push(
          `${listaAtualizada[proximo].nome} perdeu a vez (bloqueio ambiental).`
        );
        proximo = (proximo + 1) % listaAtualizada.length;
      } else {
        break;
      }
    }

    setJogadores([...listaAtualizada]);
    setTurnoAtual(proximo);
    if (mensagensPulo.length > 0) {
      setAvisoTurno(mensagensPulo.join(' '));
    }
  };

  const aplicarEfeitoCarta = (acertouPergunta = false) => {
    const jogadoresAtualizados = [...jogadores];
    const jogador = { ...jogadoresAtualizados[turnoAtual] };

    // Registra o desempenho técnico da equipe
    if (cartaAtiva.pergunta) {
      if (acertouPergunta) {
        jogador.acertosTecnicos += 1;
      } else {
        jogador.errosTecnicos += 1;
      }
    }

    // Cálculo de mitigação
    let casasFinal = cartaAtiva.efeitoCasas || 0;
    let pulosFinal = cartaAtiva.pularTurnos || 0;

    if (acertouPergunta) {
      if (casasFinal < 0) {
        casasFinal = Math.min(0, casasFinal + 1); // Ex: "Volte 1 casa" vira 0 (fique parado)
      } else if (casasFinal > 0) {
        casasFinal += 1; // Ex: "Avance 2 casas" ganha +1 casa de bônus técnico
      }
      if (pulosFinal > 0) {
        pulosFinal = Math.max(0, pulosFinal - 1); // Ex: "Fique 1 rodada" vira 0
      }
    }

    let novaPosicao = jogador.posicao + casasFinal;
    if (novaPosicao < 0) novaPosicao = 0;
    if (novaPosicao >= TOTAL_CASAS) novaPosicao = TOTAL_CASAS;

    jogador.posicao = novaPosicao;

    // Contabiliza penalidades sofridas
    if (casasFinal < 0 || pulosFinal > 0) {
      jogador.cartasNegativas += 1;
    }

    if (pulosFinal > 0) {
      jogador.turnosBloqueados += pulosFinal;
    }

    if (cartaAtiva.mudarTerritorio) {
      jogador.territorio = cartaAtiva.mudarTerritorio;
    }

    jogadoresAtualizados[turnoAtual] = jogador;
    setCartaAtiva(null);

    if (novaPosicao >= TOTAL_CASAS) {
      setJogadores(jogadoresAtualizados);
      setVencedor(jogador);
      setFase('FIM');
      return;
    }

    if (cartaAtiva.jogarNovamente) {
      setJogadores(jogadoresAtualizados);
      setAvisoTurno(`🎲 Bônus: ${jogador.nome} ganhou uma jogada extra!`);
    } else {
      avancarParaProximoTurno(jogadoresAtualizados, turnoAtual);
    }
  };

  const encerrarPartida = () => {
    const confirmar = window.confirm(
      'Tem certeza que deseja encerrar a partida atual e voltar ao início?'
    );
    if (confirmar) {
      setCartaAtiva(null);
      setCartasUsadas([]);
      setVencedor(null);
      setAvisoTurno('');
      setFase('SETUP');
    }
  };

  return (
    <div style={styles.container}>
      {/* Barra de Acessibilidade */}
      <div
        role="region"
        aria-label="Ferramentas de acessibilidade"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '6px',
          width: '100%',
          marginBottom: '14px',
        }}
      >
        <button
          type="button"
          onClick={() => setEscalaFonte((f) => Math.max(85, f - 10))}
          style={{ ...styles.btnSecondary, fontSize: '13px', padding: '6px 10px' }}
          title="Diminuir tamanho do texto"
          aria-label="Diminuir fonte"
        >
          A-
        </button>
        <button
          type="button"
          onClick={() => setEscalaFonte(100)}
          style={{ ...styles.btnSecondary, fontSize: '13px', padding: '6px 10px' }}
          title="Tamanho padrão do texto"
          aria-label="Resetar fonte"
        >
          A
        </button>
        <button
          type="button"
          onClick={() => setEscalaFonte((f) => Math.min(130, f + 10))}
          style={{ ...styles.btnSecondary, fontSize: '13px', padding: '6px 10px' }}
          title="Aumentar tamanho do texto"
          aria-label="Aumentar fonte"
        >
          A+
        </button>

        <button
          type="button"
          onClick={() => setModoTema(modoTema === 'escuro' ? 'claro' : 'escuro')}
          style={{ ...styles.btnSecondary, fontSize: '13px', padding: '6px 10px' }}
        >
          {modoTema === 'escuro' ? '☀️ Claro' : '🌙 Escuro'}
        </button>

        <button
          type="button"
          onClick={() =>
            setModoTema(modoTema === 'altoContraste' ? 'claro' : 'altoContraste')
          }
          style={{ ...styles.btnSecondary, fontSize: '13px', padding: '6px 10px' }}
          aria-pressed={modoTema === 'altoContraste'}
        >
          ◑ Alto Contraste
        </button>

        <button
          type="button"
          onClick={alternarVLibras}
          style={{ ...styles.btnSecondary, fontSize: '13px', padding: '6px 10px' }}
          title="Abrir ou fechar tradutor em Libras"
        >
          🤟 Libras
        </button>
      </div>

      {fase === 'SETUP' && (
        <SetupScreen
          styles={styles}
          darkMode={darkMode}
          nomesInput={nomesInput}
          onNomeChange={handleNomeChange}
          onIniciarJogo={iniciarJogo}
        />
      )}

      {fase === 'JOGANDO' && (
        <BoardScreen
          styles={styles}
          darkMode={darkMode}
          modoTema={modoTema}
          jogadores={jogadores}
          turnoAtual={turnoAtual}
          cartaAtiva={cartaAtiva}
          totalCasas={TOTAL_CASAS}
          avisoTurno={avisoTurno}
          onPuxarCarta={puxarCarta}
          onEncerrarPartida={encerrarPartida}
        />
      )}

      <CardModal
        styles={styles}
        darkMode={darkMode}
        modoTema={modoTema}
        cartaAtiva={cartaAtiva}
        mostrarDadoReal={mostrarDadoReal}
        onToggleDadoReal={() => setMostrarDadoReal(!mostrarDadoReal)}
        onAplicarEfeito={aplicarEfeitoCarta}
      />

      {fase === 'FIM' && vencedor && (
        <EndScreen
          styles={styles}
          darkMode={darkMode}
          vencedor={vencedor}
          jogadores={jogadores}
          onReiniciar={() => setFase('SETUP')}
        />
      )}
    </div>
  );
}