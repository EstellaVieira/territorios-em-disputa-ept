import { useEffect, useState } from 'react';
import * as jogo from './game/engine';
import { carregarConteudo, carregarPartida, conteudoPadrao, salvarConteudo, salvarPartida } from './game/armazenament';
import { Inicio } from './components/Inicio';
import { Partida } from './components/Partida';
import { Final } from './components/Final';
import { Editor } from './components/Editor';

export default function App() {
  const [conteudo, setConteudo] = useState(carregarConteudo);
  const [partida, setPartida] = useState(carregarPartida);
  const [editando, setEditando] = useState(false);
  const [verRanking, setVerRanking] = useState(false);

  useEffect(() => salvarPartida(partida), [partida]);

  const nova = () => {
    if (partida && !window.confirm('Começar uma nova partida? O histórico atual será apagado. Se quiser guardá-lo, baixe o PDF antes.')) return;
    setPartida(null);
    setVerRanking(false);
  };

  if (editando) {
    return (
      <Editor conteudo={conteudo} onFechar={() => setEditando(false)}
        onSalvar={(c) => {
          setConteudo(c);
          salvarConteudo(JSON.stringify(c) === JSON.stringify(conteudoPadrao) ? null : c);
          setEditando(false);
        }} />
    );
  }
  if (!partida) {
    return <Inicio conteudo={conteudo} onEditar={() => setEditando(true)}
      onIniciar={(equipes, config) => setPartida(jogo.novaPartida(equipes, config))} />;
  }
  if (partida.fim || verRanking) {
    return <Final partida={partida} conteudo={conteudo} onNova={nova} onVoltar={() => setVerRanking(false)} />;
  }
  return (
    <Partida partida={partida} conteudo={conteudo} onNova={nova}
      onEncerrar={() => setVerRanking(true)}
      onSortear={() => setPartida((p) => jogo.sortearJogada(p, conteudo))}
      onResponder={(i) => setPartida((p) => jogo.responder(p, i))}
      onAplicar={() => setPartida((p) => jogo.aplicarJogada(p))} />
  );
}
