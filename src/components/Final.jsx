import { useState } from 'react';
import { ranking } from '../game/engine';

export function Final({ partida, conteudo, onNova, onVoltar }) {
  const [gerando, setGerando] = useState(false);
  const [erro, setErro] = useState('');
  const lista = ranking(partida.times);

  const baixar = async () => {
    setGerando(true);
    setErro('');
    try {
      const { gerarPdf } = await import('../game/pdf');
      gerarPdf(partida, conteudo);
    } catch {
      setErro(
        'Não foi possível gerar o PDF. Verifique a conexão e tente de novo.'
      );
    }
    setGerando(false);
  };

  return (
    <main className="final">
      <h1>
        {partida.fim
          ? `${lista
              .filter((t) => t.lugar === 1)
              .map((t) => t.nome)
              .join(' e ')} chegou primeiro`
          : 'Situação da partida'}
      </h1>
      <p>
        Chegar antes não significa saber mais: o ponto de partida e o caminho
        não foram iguais.
      </p>
      <div className="acoes">
        <button className="primario" onClick={baixar} disabled={gerando}>
          {gerando ? 'Gerando…' : 'Baixar resumo em PDF'}
        </button>
        {!partida.fim && <button onClick={onVoltar}>Voltar à partida</button>}
        <button onClick={onNova}>Nova partida</button>
      </div>
      {erro && <p className="erro">{erro}</p>}

      <div className="ranking-desktop">
        <table>
          <thead>
            <tr>
              <th>Lugar</th>
              <th>Equipe</th>
              <th>Território</th>
              <th>Casa</th>
              <th>Barreiras</th>
              <th>Acertos</th>
            </tr>
          </thead>
          <tbody>
            {lista.map((t) => {
              const minhas = partida.historico.filter((h) => h.timeId === t.id);
              return (
                <tr key={t.id} className={t.area}>
                  <td>{t.lugar}º</td>
                  <td>{t.nome}</td>
                  <td>
                    {conteudo.areas[t.area]}
                    {t.area !== t.areaInicial ? ' (mudou)' : ''}
                  </td>
                  <td>{t.pos}</td>
                  <td>{t.barreiras}</td>
                  <td>
                    {minhas.filter((h) => h.certo).length} de {minhas.length}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="ranking-cartoes">
        {lista.map((t) => {
          const minhas = partida.historico.filter((h) => h.timeId === t.id);
          const acertos = minhas.filter((h) => h.certo).length;
          return (
            <article key={t.id} className={`ranking-cartao ${t.area}`}>
              <header className="ranking-cartao-topo">
                <span className="ranking-cartao-lugar">{t.lugar}º</span>
                <strong className="ranking-cartao-nome">{t.nome}</strong>
                <span className="ranking-cartao-area">
                  {conteudo.areas[t.area]}
                  {t.area !== t.areaInicial ? ' (mudou)' : ''}
                </span>
              </header>
              <div className="ranking-cartao-metricas">
                <div>
                  <span>Casa</span>
                  <strong>{t.pos}</strong>
                </div>
                <div>
                  <span>Barreiras</span>
                  <strong>{t.barreiras}</strong>
                </div>
                <div>
                  <span>Acertos</span>
                  <strong>
                    {acertos} de {minhas.length}
                  </strong>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <section>
        <h2>Para conversar em sala</h2>
        <ol>
          {conteudo.debate.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ol>
      </section>
      <section className="autoras-final">
        <h2>Sobre o jogo original</h2>
        <p>
          Esta versão digital adaptada para a Educação Profissional e
          Tecnológica o jogo de tabuleiro criado no TCC de Licenciatura em
          Ciências Biológicas da UFES.
        </p>

        <div className="autoras-grade">
          <article className="autora-card">
            <img src="/autoras/luisa.jpg" alt="Luísa Brêtas Miguel" />
            <div>
              <h3>Luísa Brêtas Miguel</h3>
              <p>
                Coautora do jogo analógico original (Licenciatura em Ciências
                Biológicas — UFES).
              </p>
            </div>
          </article>

          <article className="autora-card">
            <img src="/autoras/natieli.jpg" alt="Natieli Correa Vieira" />
            <div>
              <h3>Natieli Correa Vieira</h3>
              <p>
                Coautora do jogo analógico original (Licenciatura em Ciências
                Biológicas — UFES).
              </p>
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}
