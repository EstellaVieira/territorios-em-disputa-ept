import { useEffect, useState } from 'react';
import { acertou, efeito, textoEfeito } from '../game/engine';
import { Ilustracao } from './Ilustracao';

export function Cronometro({ segundos }) {
  const [resta, setResta] = useState(segundos);
  useEffect(() => {
    const id = setInterval(() => setResta((r) => Math.max(0, r - 1)), 1000);
    return () => clearInterval(id);
  }, []);
  return <p className={`cronometro ${resta <= 10 ? 'fim' : ''}`}>{resta ? `${resta} s` : 'Tempo esgotado'}</p>;
}

export function CartaModal({ jogada, time, conteudo, config, onResponder, onAplicar }) {
  const [verSaber, setVerSaber] = useState(false);
  const { carta, pergunta, opcoes, resposta } = jogada;
  const respondida = resposta !== undefined;
  const certo = respondida && acertou(jogada);
  const e = respondida ? efeito(carta, certo, config.influencia) : null;
  const barreira = carta.casas < 0 || carta.pular > 0 || carta.mudarPara;

  return (
    <div className="fundo-modal">
      <div className="modal" role="dialog" aria-modal="true" aria-label={carta.titulo}>
        <article className={`carta ${carta.area}`}>
          <p className="carta-area">{conteudo.areas[carta.area]}{carta.mudarPara ? ', carta coringa' : ''}</p>
          <Ilustracao nome={carta.desenho} />
          <div className="carta-texto">
            <h2>{carta.titulo}</h2>
            <p>{carta.texto}</p>
          </div>
          {respondida && <p className="carta-efeito">{textoEfeito(e, conteudo.areas)}.</p>}
        </article>

        <section className="pergunta">
          <header>
            <span>{time.nome} responde</span>
            {config.tempo > 0 && !respondida && <Cronometro segundos={config.tempo} />}
          </header>
          <h3>{pergunta.enunciado}</h3>
          <div className="opcoes">
            {opcoes.map((o, i) => (
              <button key={o.texto} disabled={respondida} onClick={() => onResponder(i)}
                className={respondida ? (o.certa ? 'certa' : i === resposta ? 'errada' : 'apagada') : ''}>
                <b>{'ABCD'[i]}</b>{o.texto}
              </button>
            ))}
          </div>
          {!respondida && <button className="link" onClick={() => onResponder(null)}>Seguir sem resposta</button>}

          {respondida && (
            <div aria-live="polite">
              <p className="retorno">
                <strong>{certo ? 'Resposta certa. ' : 'Não foi dessa vez. '}</strong>{pergunta.explicacao}
              </p>
              {config.influencia && (
                <p className="regra">
                  {barreira
                    ? certo
                      ? 'A barreira continua valendo. O acerto soma 1 ponto de mobilização para a turma.'
                      : 'A barreira vale para a equipe, independentemente do que ela sabe.'
                    : e.casas < carta.casas
                      ? 'A condição do território garante o avanço, com 1 casa a menos.'
                      : 'O avanço vem das condições do território.'}
                </p>
              )}
              {carta.saber && (verSaber
                ? <p className="saber">{carta.saber}</p>
                : <button className="link" onClick={() => setVerSaber(true)}>Ver para saber mais</button>)}
              <button className="primario" onClick={onAplicar}>Aplicar no tabuleiro</button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
