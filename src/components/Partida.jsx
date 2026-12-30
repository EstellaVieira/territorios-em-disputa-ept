import { META_MOBILIZACAO, ranking, timeDaVez } from '../game/engine';
import { Tabuleiro } from './Tabuleiro';
import { CartaModal } from './CartaModal';

export function Partida({
  partida,
  conteudo,
  onSortear,
  onResponder,
  onAplicar,
  onEncerrar,
  onNova,
}) {
  const vez = timeDaVez(partida);
  const jaJogaram = new Set(partida.historico.map((h) => h.timeId));

  return (
    <main className="partida">
      <header className="barra">
        <h1>{conteudo.titulo}</h1>
        <span>Rodada {partida.rodada}</span>
        <button onClick={onEncerrar}>Encerrar e ver ranking</button>
        <button onClick={onNova}>Nova partida</button>
      </header>

      <Tabuleiro times={partida.times} idDaVez={vez.id} />

      <aside>
        {partida.config.influencia && (
          <div className="mobilizacao">
            <p>
              <strong>Mobilização coletiva</strong> {partida.mobilizacao} de{' '}
              {META_MOBILIZACAO}
            </p>
            <meter min="0" max={META_MOBILIZACAO} value={partida.mobilizacao} />
          </div>
        )}

        <div className="ordem-bolinhas" aria-label="Ordem de jogada">
          <span className="ordem-titulo">Ordem de jogada</span>
          <div className="ordem-lista">
            {partida.ordem.map((id, i) => {
              const t = partida.times[id];
              const revelada = partida.rodada > 1 || i <= partida.vez;
              const bloqueada = revelada && t.bloqueio > 0;
              return (
                <span
                  key={id}
                  className={`bolinha ${revelada ? t.area : 'pendente'} ${
                    id === vez.id ? 'atual' : ''
                  } ${bloqueada ? 'bloqueada' : ''}`}
                  title={
                    revelada
                      ? `${t.numero}. ${t.nome}${
                          bloqueada ? ` (bloqueada: ${t.bloqueio})` : ''
                        }`
                      : 'Aguardando primeira jogada'
                  }
                >
                  {revelada ? t.numero : ''}
                </span>
              );
            })}
          </div>
        </div>

        <div className={`vez ${vez.area}`}>
          <p>Vez de</p>
          <h2>
            {vez.numero}. {vez.nome}
          </h2>
          <p>{conteudo.areas[vez.area]}</p>
          <button
            className="primario"
            onClick={onSortear}
            disabled={Boolean(partida.jogada)}
          >
            Tirar carta
          </button>
        </div>

        {partida.avisos.length > 0 && (
          <ul className="avisos" aria-live="polite">
            {partida.avisos.map((a, i) => (
              <li key={i}>{a}</li>
            ))}
          </ul>
        )}

        <ol className="fila">
          {ranking(partida.times).map((t) => (
            <li
              key={t.id}
              className={`${t.area} ${t.id === vez.id ? 'ativo' : ''}`}
            >
              <b>{t.lugar}º</b>
              <span>
                {t.numero}. {t.nome}
                <small>
                  {conteudo.areas[t.area]}
                  {t.bloqueio > 0 ? `, sem jogar: ${t.bloqueio}` : ''}
                </small>
              </span>
              <span>{t.pos === 0 ? 'Saída' : `Casa ${t.pos}`}</span>
            </li>
          ))}
        </ol>
      </aside>

      {partida.jogada && (
        <CartaModal
          key={partida.historico.length}
          jogada={partida.jogada}
          time={vez}
          conteudo={conteudo}
          config={partida.config}
          onResponder={onResponder}
          onAplicar={onAplicar}
        />
      )}
    </main>
  );
}
