// Regras do jogo, sem React: fáceis de ler, testar e simular.
export const CHEGADA = 13; // saída (0), casas 1 a 12 e chegada (13)
export const META_MOBILIZACAO = 3;

export function embaralhar(lista, rnd = Math.random) {
  const a = [...lista];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function novaPartida(equipes, config, rnd = Math.random) {
  const areas = embaralhar(['periferica', 'periferica', 'periferica', 'periferica', 'nobre', 'nobre'], rnd);
  const times = equipes.map((e, i) => ({
    id: i, numero: i + 1,
    nome: e.nome.trim() || `Equipe ${i + 1}`,
    integrantes: e.integrantes.trim(),
    area: areas[i], areaInicial: areas[i],
    pos: 0, bloqueio: 0, barreiras: 0,
  }));
  return {
    config, times,
    ordem: embaralhar(times.map((t) => t.id), rnd),
    vez: 0, rodada: 1,
    baralhos: { periferica: [], nobre: [] },
    perguntasUsadas: [],
    mobilizacao: 0, politicas: 0,
    jogada: null, historico: [], avisos: [], fim: false,
    inicio: new Date().toISOString(),
  };
}

export const timeDaVez = (p) => p.times[p.ordem[p.vez]];

export function sortearJogada(p, conteudo, rnd = Math.random) {
  if (p.jogada || p.fim) return p;
  const area = timeDaVez(p).area;
  let monte = p.baralhos[area];
  if (!monte.length) monte = embaralhar(conteudo.cartas.filter((c) => c.area === area).map((c) => c.id), rnd);
  const carta = conteudo.cartas.find((c) => c.id === monte[0]);

  // Pergunta do mesmo tema da carta, sem repetir enquanto houver outras.
  const doTema = conteudo.perguntas.filter((q) => q.tema === carta.tema);
  const base = doTema.length ? doTema : conteudo.perguntas;
  let usadas = p.perguntasUsadas;
  let livres = base.filter((q) => !usadas.includes(q.id));
  if (!livres.length) {
    usadas = usadas.filter((id) => !base.some((q) => q.id === id));
    livres = base;
  }
  const q = livres[Math.floor(rnd() * livres.length)];
  const opcoes = embaralhar(
    [{ texto: q.correta, certa: true }, ...q.erradas.map((texto) => ({ texto, certa: false }))], rnd);

  return {
    ...p, avisos: [],
    baralhos: { ...p.baralhos, [area]: monte.slice(1) },
    perguntasUsadas: [...usadas, q.id],
    jogada: { carta, pergunta: q, opcoes, resposta: undefined },
  };
}

export const responder = (p, indice) =>
  p.jogada && p.jogada.resposta === undefined ? { ...p, jogada: { ...p.jogada, resposta: indice } } : p;

export const acertou = (jogada) => Boolean(jogada.opcoes[jogada.resposta]?.certa);

// O território decide o rumo; a resposta só ajusta 1 casa nas cartas de avanço.
export function efeito(carta, certo, influencia) {
  let casas = carta.casas;
  if (influencia && casas > 0 && !certo) casas = Math.max(1, casas - 1);
  return { casas, pular: carta.pular, jogarNovamente: carta.jogarNovamente, mudarPara: carta.mudarPara };
}

export function aplicarJogada(p) {
  if (!p.jogada || p.jogada.resposta === undefined) return p;
  const times = p.times.map((t) => ({ ...t }));
  const time = times[p.ordem[p.vez]];
  const { carta, pergunta, opcoes, resposta } = p.jogada;
  const certo = acertou(p.jogada);
  const e = efeito(carta, certo, p.config.influencia);
  const posAntes = time.pos;
  const areaAntes = time.area;
  const avisos = [];

  time.pos = Math.min(CHEGADA, Math.max(0, time.pos + e.casas));
  time.bloqueio += e.pular;
  const barreira = e.casas < 0 || e.pular > 0;
  if (barreira) time.barreiras += 1;
  if (e.mudarPara) time.area = e.mudarPara;

  // Acertos diante de barreiras e coringas não salvam uma equipe: somam para a turma toda.
  let { mobilizacao, politicas } = p;
  const soma = p.config.influencia && certo && (barreira || Boolean(e.mudarPara));
  if (soma) mobilizacao += 1;
  if (mobilizacao >= META_MOBILIZACAO) {
    mobilizacao = 0;
    politicas += 1;
    times.filter((t) => t.area === 'periferica').forEach((t) => { t.pos = Math.min(CHEGADA - 1, t.pos + 1); });
    avisos.push('Mobilização coletiva: uma política pública saiu do papel. Todas as equipes da periferia avançam 1 casa.');
  }

  const registro = {
    n: p.historico.length + 1, rodada: p.rodada, timeId: time.id, area: areaAntes,
    carta: carta.titulo, situacao: carta.texto,
    pergunta: pergunta.enunciado,
    resposta: resposta === null ? 'Sem resposta' : opcoes[resposta].texto,
    correta: pergunta.correta, certo,
    casas: e.casas, pular: e.pular, mudarPara: e.mudarPara, denovo: e.jogarNovamente,
    posAntes, posDepois: time.pos,
  };
  const base = { ...p, times, mobilizacao, politicas, jogada: null, historico: [...p.historico, registro], avisos };

  if (time.pos >= CHEGADA) return { ...base, fim: true };
  if (e.jogarNovamente) return { ...base, avisos: [...avisos, `${time.nome} joga novamente.`] };

  let { vez, rodada } = p;
  for (;;) {
    vez = (vez + 1) % p.ordem.length;
    if (vez === 0) rodada += 1;
    const proximo = times[p.ordem[vez]];
    if (proximo.bloqueio === 0) break;
    proximo.bloqueio -= 1;
    avisos.push(`${proximo.nome} ficou sem jogar nesta rodada.`);
  }
  return { ...base, vez, rodada, avisos };
}

// Sem desempate por acertos: quem está na mesma casa divide a colocação.
export function ranking(times) {
  const ordenados = [...times].sort((a, b) => b.pos - a.pos || a.numero - b.numero);
  return ordenados.map((t) => ({ ...t, lugar: ordenados.findIndex((o) => o.pos === t.pos) + 1 }));
}

export function textoEfeito({ casas, pular, jogarNovamente, denovo, mudarPara }, areas) {
  const partes = [];
  if (casas > 0) partes.push(`Avance ${casas} ${casas > 1 ? 'casas' : 'casa'}`);
  if (casas < 0) partes.push(`Volte ${-casas} ${casas < -1 ? 'casas' : 'casa'}`);
  if (pular > 0) partes.push(`Fique ${pular} ${pular > 1 ? 'rodadas' : 'rodada'} sem jogar`);
  if (mudarPara) partes.push(`Passe para a ${areas[mudarPara].toLowerCase()}`);
  if (jogarNovamente || denovo) partes.push('jogue novamente');
  return partes.join(' e ') || 'Permaneça na casa';
}
