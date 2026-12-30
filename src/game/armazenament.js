import padrao from '../data/conteudo.json';
import { DESENHOS } from '../components/Ilustracao';

const CONTEUDO = 'td-conteudo';
const PARTIDA = 'td-partida';
const ler = (onde, chave) => { try { return JSON.parse(window[onde].getItem(chave)); } catch { return null; } };
const gravar = (onde, chave, v) => {
  try {
    if (v === null) window[onde].removeItem(chave);
    else window[onde].setItem(chave, JSON.stringify(v));
  } catch { /* navegador sem armazenamento: o jogo segue só na memória */ }
};

// Devolve a lista de problemas; vazia quando o conteúdo pode ser usado.
export function validar(c) {
  const txt = (v) => typeof v === 'string' && v.trim() !== '';
  if (!c || !Array.isArray(c.cartas) || !Array.isArray(c.perguntas) || !Array.isArray(c.debate)) return ['O arquivo não tem o formato de conteúdo deste jogo.'];
  const erros = [];
  if (!txt(c.titulo) || !txt(c.areas?.nobre) || !txt(c.areas?.periferica)) erros.push('Preencha o título e o nome das duas áreas.');
  ['periferica', 'nobre'].forEach((a) => { if (!c.cartas.some((k) => k.area === a)) erros.push(`Cadastre ao menos uma carta para a área ${a}.`); });
  c.cartas.forEach((k, i) => {
    if (!txt(k.titulo) || !txt(k.texto) || !['periferica', 'nobre'].includes(k.area) || !Number.isInteger(k.casas) || !Number.isInteger(k.pular) || k.pular < 0 || !DESENHOS.includes(k.desenho))
      erros.push(`Carta ${i + 1}: há campo vazio ou inválido.`);
  });
  if (!c.perguntas.length) erros.push('Cadastre ao menos uma pergunta.');
  c.perguntas.forEach((q, i) => {
    if (!txt(q.enunciado) || !txt(q.correta) || !Array.isArray(q.erradas) || !q.erradas.length || !q.erradas.every(txt))
      erros.push(`Pergunta ${i + 1}: preencha o enunciado e todas as alternativas.`);
    else if (new Set([q.correta, ...q.erradas].map((s) => s.trim())).size !== q.erradas.length + 1)
      erros.push(`Pergunta ${i + 1}: há alternativas repetidas.`);
  });
  return erros;
}

export const conteudoPadrao = padrao;
export const carregarConteudo = () => { const c = ler('localStorage', CONTEUDO); return c && !validar(c).length ? c : padrao; };
export const salvarConteudo = (c) => gravar('localStorage', CONTEUDO, c);
// A partida fica só nesta aba (sobrevive a um F5) e some ao começar outra ou fechar a aba.
export const carregarPartida = () => ler('sessionStorage', PARTIDA);
export const salvarPartida = (p) => gravar('sessionStorage', PARTIDA, p);
