import { useState } from 'react';
import { conteudoPadrao, validar } from '../game/armazenament';
import { DESENHOS, Ilustracao } from './Ilustracao';

const novoId = (p) => `${p}${Date.now().toString(36)}`;

function Campo({ rotulo, valor, onChange, longo, numero }) {
  return (
    <label>{rotulo}
      {longo
        ? <textarea rows="2" value={valor} onChange={(e) => onChange(e.target.value)} />
        : <input type={numero ? 'number' : 'text'} min={numero?.[0]} max={numero?.[1]} value={valor}
            onChange={(e) => onChange(numero ? Math.trunc(Number(e.target.value)) : e.target.value)} />}
    </label>
  );
}

export function Editor({ conteudo, onSalvar, onFechar }) {
  const [c, setC] = useState(() => structuredClone(conteudo));
  const [aba, setAba] = useState('geral');
  const [erros, setErros] = useState([]);
  const temas = [...new Set([...c.cartas, ...c.perguntas].map((x) => x.tema).filter(Boolean))].sort();

  const item = (lista, i, mudanca) => setC({ ...c, [lista]: c[lista].map((x, j) => (j === i ? { ...x, ...mudanca } : x)) });
  const apagar = (lista, i) => window.confirm('Excluir este item?') && setC({ ...c, [lista]: c[lista].filter((_, j) => j !== i) });

  const salvar = () => {
    const limpo = { ...c, debate: c.debate.filter((d) => d.trim()) };
    const e = validar(limpo);
    setErros(e);
    if (!e.length) onSalvar(limpo);
  };
  const exportar = () => {
    const url = URL.createObjectURL(new Blob([JSON.stringify(c, null, 2)], { type: 'application/json' }));
    const a = Object.assign(document.createElement('a'), { href: url, download: 'conteudo-do-jogo.json' });
    a.click();
    URL.revokeObjectURL(url);
  };
  const importar = async (ev) => {
    const arquivo = ev.target.files[0];
    ev.target.value = '';
    if (!arquivo) return;
    try {
      const novo = JSON.parse(await arquivo.text());
      const e = validar(novo);
      setErros(e);
      if (!e.length) setC(novo);
    } catch {
      setErros(['Este arquivo não é um JSON válido.']);
    }
  };

  return (
    <main className="editor">
      <header className="barra">
        <h1>Editar conteúdo</h1>
        <button className="primario" onClick={salvar}>Salvar e voltar</button>
        <button onClick={exportar}>Exportar arquivo</button>
        <label className="botao">Importar arquivo<input type="file" accept=".json,application/json" hidden onChange={importar} /></label>
        <button onClick={() => window.confirm('Voltar ao conteúdo original? Suas mudanças serão perdidas.') && setC(structuredClone(conteudoPadrao))}>Restaurar original</button>
        <button onClick={onFechar}>Cancelar</button>
      </header>
      {erros.length > 0 && <ul className="erro">{erros.map((e) => <li key={e}>{e}</li>)}</ul>}
      <nav>
        {[['geral', 'Geral'], ['cartas', `Cartas (${c.cartas.length})`], ['perguntas', `Perguntas (${c.perguntas.length})`]].map(([k, n]) => (
          <button key={k} aria-pressed={aba === k} onClick={() => setAba(k)}>{n}</button>
        ))}
      </nav>
      <datalist id="temas">{temas.map((t) => <option key={t} value={t} />)}</datalist>

      {aba === 'geral' && (
        <div className="ficha">
          <Campo rotulo="Título do jogo" valor={c.titulo} onChange={(titulo) => setC({ ...c, titulo })} />
          <Campo rotulo="Curso, disciplina ou turma" valor={c.subtitulo} onChange={(subtitulo) => setC({ ...c, subtitulo })} />
          <Campo rotulo="Nome da área com barreiras" valor={c.areas.periferica} onChange={(v) => setC({ ...c, areas: { ...c.areas, periferica: v } })} />
          <Campo rotulo="Nome da área com vantagens" valor={c.areas.nobre} onChange={(v) => setC({ ...c, areas: { ...c.areas, nobre: v } })} />
          <label>Perguntas do debate (uma por linha)
            <textarea rows="7" value={c.debate.join('\n')} onChange={(e) => setC({ ...c, debate: e.target.value.split('\n') })} />
          </label>
        </div>
      )}

      {aba === 'cartas' && (
        <>
          <button onClick={() => setC({ ...c, cartas: [{ id: novoId('c'), area: 'periferica', tema: '', desenho: 'escola', casas: 1, pular: 0, jogarNovamente: false, mudarPara: null, titulo: 'Nova carta', texto: '', saber: '' }, ...c.cartas] })}>Adicionar carta</button>
          {c.cartas.map((k, i) => (
            <details key={k.id} className={`ficha ${k.area}`}>
              <summary>{c.areas[k.area]}: {k.titulo}</summary>
              <Campo rotulo="Título" valor={k.titulo} onChange={(titulo) => item('cartas', i, { titulo })} />
              <Campo longo rotulo="Situação" valor={k.texto} onChange={(texto) => item('cartas', i, { texto })} />
              <Campo longo rotulo="Para saber mais" valor={k.saber} onChange={(saber) => item('cartas', i, { saber })} />
              <label>Baralho
                <select value={k.area} onChange={(e) => item('cartas', i, { area: e.target.value, mudarPara: null })}>
                  <option value="periferica">{c.areas.periferica}</option>
                  <option value="nobre">{c.areas.nobre}</option>
                </select>
              </label>
              <label>Tema (liga a carta às perguntas)
                <input list="temas" value={k.tema} onChange={(e) => item('cartas', i, { tema: e.target.value })} />
              </label>
              <Campo numero={[-5, 5]} rotulo="Casas (negativo volta)" valor={k.casas} onChange={(casas) => item('cartas', i, { casas })} />
              <Campo numero={[0, 3]} rotulo="Rodadas sem jogar" valor={k.pular} onChange={(pular) => item('cartas', i, { pular })} />
              <label className="marca"><input type="checkbox" checked={k.jogarNovamente} onChange={(e) => item('cartas', i, { jogarNovamente: e.target.checked })} />Joga novamente</label>
              <label className="marca"><input type="checkbox" checked={Boolean(k.mudarPara)} onChange={(e) => item('cartas', i, { mudarPara: e.target.checked ? (k.area === 'nobre' ? 'periferica' : 'nobre') : null })} />Coringa (muda de área)</label>
              <label>Desenho
                <select value={k.desenho} onChange={(e) => item('cartas', i, { desenho: e.target.value })}>{DESENHOS.map((d) => <option key={d}>{d}</option>)}</select>
              </label>
              <Ilustracao nome={k.desenho} />
              <button className="perigo" onClick={() => apagar('cartas', i)}>Excluir carta</button>
            </details>
          ))}
        </>
      )}

      {aba === 'perguntas' && (
        <>
          <button onClick={() => setC({ ...c, perguntas: [{ id: novoId('q'), tema: '', enunciado: 'Nova pergunta', correta: '', erradas: ['', '', ''], explicacao: '' }, ...c.perguntas] })}>Adicionar pergunta</button>
          {c.perguntas.map((q, i) => (
            <details key={q.id} className="ficha">
              <summary>{q.tema ? `${q.tema}: ` : ''}{q.enunciado}</summary>
              <Campo longo rotulo="Enunciado" valor={q.enunciado} onChange={(enunciado) => item('perguntas', i, { enunciado })} />
              <label>Tema<input list="temas" value={q.tema} onChange={(e) => item('perguntas', i, { tema: e.target.value })} /></label>
              <Campo rotulo="Alternativa correta" valor={q.correta} onChange={(correta) => item('perguntas', i, { correta })} />
              {q.erradas.map((w, n) => (
                <Campo key={n} rotulo={`Alternativa incorreta ${n + 1}`} valor={w}
                  onChange={(v) => item('perguntas', i, { erradas: q.erradas.map((x, m) => (m === n ? v : x)) })} />
              ))}
              <Campo longo rotulo="Explicação" valor={q.explicacao} onChange={(explicacao) => item('perguntas', i, { explicacao })} />
              <button className="perigo" onClick={() => apagar('perguntas', i)}>Excluir pergunta</button>
            </details>
          ))}
        </>
      )}
    </main>
  );
}
