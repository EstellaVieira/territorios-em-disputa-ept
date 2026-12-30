import { useState } from 'react';

export function Inicio({ conteudo, onIniciar, onEditar }) {
  const [equipes, setEquipes] = useState(() =>
    Array.from({ length: 6 }, () => ({ nome: '', integrantes: '' }))
  );
  const [tempo, setTempo] = useState(0);
  const [influencia, setInfluencia] = useState(true);
  const muda = (i, campo, v) =>
    setEquipes(equipes.map((e, j) => (j === i ? { ...e, [campo]: v } : e)));

  return (
    <main className="inicio">
      <div className="abertura">
        <h1>{conteudo.titulo}</h1>
        <p>{conteudo.subtitulo}</p>
      </div>

      <form
        onSubmit={(ev) => {
          ev.preventDefault();
          onIniciar(equipes, { tempo, influencia });
        }}
      >
        <h2>Quem vai jogar</h2>
        <p>
          Seis equipes ou alunos. O sorteio define quatro na{' '}
          {conteudo.areas.periferica.toLowerCase()}, duas na{' '}
          {conteudo.areas.nobre.toLowerCase()} e a ordem de jogada.
        </p>
        <div className="equipes">
          {equipes.map((e, i) => (
            <fieldset key={i}>
              <legend>Equipe {i + 1}</legend>
              <input
                aria-label={`Nome da equipe ${i + 1}`}
                placeholder="Nome da equipe"
                maxLength={30}
                value={e.nome}
                onChange={(ev) => muda(i, 'nome', ev.target.value)}
              />
              <input
                aria-label={`Integrantes da equipe ${i + 1}`}
                placeholder="Integrantes (opcional)"
                maxLength={200}
                value={e.integrantes}
                onChange={(ev) => muda(i, 'integrantes', ev.target.value)}
              />
            </fieldset>
          ))}
        </div>

        <div className="ajustes">
          <label>
            Tempo para responder
            <select
              value={tempo}
              onChange={(ev) => setTempo(Number(ev.target.value))}
            >
              <option value={0}>Livre</option>
              <option value={30}>30 segundos</option>
              <option value={60}>60 segundos</option>
              <option value={90}>90 segundos</option>
              <option value={120}>2 minutos</option>
            </select>
          </label>
          <label>
            As respostas
            <select
              value={influencia ? 1 : 0}
              onChange={(ev) => setInfluencia(ev.target.value === '1')}
            >
              <option value={1}>Influenciam pouco o percurso</option>
              <option value={0}>Servem só para o debate</option>
            </select>
          </label>
        </div>

        <div className="acoes">
          <button className="primario" type="submit">
            Sortear e começar
          </button>
          <button type="button" onClick={onEditar}>
            Editar conteúdo
          </button>
        </div>
      </form>

      <p className="creditos">
        Adaptação digital do jogo de tabuleiro <em>Racismo Ambiental</em>, de
        Luísa Brêtas Miguel e Natieli Correa Vieira (UFES, 2026).
      </p>
    </main>
  );
}
