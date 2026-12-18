import React, { useState } from 'react';
import cartasData from './data/cartas.json';
import { styles } from './styles/gameStyles';
import { SetupScreen } from './components/SetupScreen';
import { BoardScreen } from './components/BoardScreen';
import { CardModal } from './components/CardModal';
import { EndScreen } from './components/EndScreen';

const TOTAL_CASAS = 12;

export default function App() {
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
    const papeis = [
      'periferica',
      'periferica',
      'periferica',
      'periferica',
      'nobre',
      'nobre',
    ];
    const papeisEmbaralhados = papeis.sort(() => Math.random() - 0.5);

    const listaJogadores = nomesInput.map((nome, idx) => ({
      id: idx,
      nome: nome.trim() || `Equipe ${idx + 1}`,
      territorio: papeisEmbaralhados[idx],
      posicao: 0,
      cartasNegativas: 0,
      turnosBloqueados: 0,
    }));

    setJogadores(listaJogadores);
    setTurnoAtual(0);
    setAvisoTurno('');
    setFase('JOGANDO');
  };

  const puxarCarta = () => {
    setAvisoTurno('');
    const jogador = jogadores[turnoAtual];
    const baralhoFiltrado = cartasData.filter(
      (c) => c.territorio === jogador.territorio
    );
    const cartaSorteada =
      baralhoFiltrado[Math.floor(Math.random() * baralhoFiltrado.length)];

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

  const aplicarEfeitoCarta = () => {
    const jogadoresAtualizados = [...jogadores];
    const jogador = { ...jogadoresAtualizados[turnoAtual] };

    let novaPosicao = jogador.posicao + (cartaAtiva.efeitoCasas || 0);
    if (novaPosicao < 0) novaPosicao = 0;
    if (novaPosicao >= TOTAL_CASAS) novaPosicao = TOTAL_CASAS;

    jogador.posicao = novaPosicao;

    // Contabiliza penalidades (retrocesso de casas ou perda de rodadas)
    if (cartaAtiva.efeitoCasas < 0 || cartaAtiva.pularTurnos > 0) {
      jogador.cartasNegativas += 1;
    }

    if (cartaAtiva.pularTurnos > 0) {
      jogador.turnosBloqueados += cartaAtiva.pularTurnos;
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

    // Se a carta der turno extra ("Jogue novamente"), mantém o mesmo jogador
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
      setVencedor(null);
      setAvisoTurno('');
      setFase('SETUP');
    }
  };

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>
          Territórios em Disputa: Racismo Ambiental na EPT
        </h1>
        <p style={styles.subtitle}>
          Transposição Digital de Jogo Educativo sobre Racismo Ambiental para a
          EPT
        </p>
      </header>

      {fase === 'SETUP' && (
        <SetupScreen
          nomesInput={nomesInput}
          onNomeChange={handleNomeChange}
          onIniciarJogo={iniciarJogo}
        />
      )}

      {fase === 'JOGANDO' && (
        <BoardScreen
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
        cartaAtiva={cartaAtiva}
        mostrarDadoReal={mostrarDadoReal}
        onToggleDadoReal={() => setMostrarDadoReal(!mostrarDadoReal)}
        onAplicarEfeito={aplicarEfeitoCarta}
      />

      {fase === 'FIM' && vencedor && (
        <EndScreen
          vencedor={vencedor}
          jogadores={jogadores}
          onReiniciar={() => setFase('SETUP')}
        />
      )}
    </div>
  );
}
