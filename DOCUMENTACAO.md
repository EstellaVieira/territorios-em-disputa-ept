---
title: "Territórios em Disputa: documentação do sistema"
---

# 1. Visão geral

Jogo web que transpõe o jogo de tabuleiro *Racismo Ambiental*, de Luísa Brêtas Miguel e Natieli Correa Vieira (TCC, UFES, 2026), para turmas do ensino técnico. É usado em um único computador, projetado em sala, com seis equipes. Não há cadastro, servidor nem banco de dados.

# 2. Como usar em sala

1. Informe o nome das equipes e, se quiser avaliar depois, os integrantes.
2. Escolha o tempo de resposta (livre, 30, 60, 90 segundos ou 2 minutos) e o papel das respostas.
3. Clique em **Sortear e começar**. O sistema sorteia quatro equipes para a área periférica, duas para a área nobre e a ordem de jogada.
4. A equipe da vez clica em **Tirar carta**, discute e escolhe uma alternativa. O professor pode usar **Seguir sem resposta**.
5. **Aplicar no tabuleiro** move o peão e passa a vez.
6. A partida termina quando uma equipe alcança a chegada, ou em **Encerrar e ver ranking** (quando a aula acabar).
7. Baixe o PDF **antes** de clicar em Nova partida.

Com todos acertando, a simulação indica cerca de 28 jogadas. Reserve 30 a 50 minutos para a partida e mais um tempo para o debate (estimativa, ainda não medida em sala).

# 3. Regras

- Tabuleiro: saída, casas 1 a 12 e chegada.
- Cada área tem seu baralho, com 13 cartas (12 situações e 1 coringa). Quando o baralho acaba, é reembaralhado.
- O coringa leva a equipe para a outra área; a partir daí ela usa o outro baralho.
- "Fique N rodadas sem jogar" faz a equipe ser pulada N vezes.
- Equipes na mesma casa dividem a colocação. Acertos não desempatam.

## 3.1 Perguntas sem meritocracia

A pergunta é sorteada entre as cadastradas com o mesmo tema da carta, sem repetir enquanto houver outras; as alternativas são embaralhadas a cada vez. O tema não depende da área: as duas respondem perguntas do mesmo banco.

| Situação | Acertou | Errou |
|---|---|---|
| Carta de avanço | avanço total | 1 casa a menos (mínimo 1) |
| Volta casa ou perde rodada | barreira vale integralmente; turma ganha 1 ponto | barreira vale integralmente |
| Coringa | muda de área; turma ganha 1 ponto | muda de área |

**Mobilização coletiva:** com 3 pontos, todas as equipes que estão na periferia avançam 1 casa (sem ultrapassar a casa 12) e o contador zera. É uma mecânica nova, que não existe no jogo físico. Na opção **Servem só para o debate**, as cartas valem exatamente como no original e a mobilização é desligada.

## 3.2 Simulação do equilíbrio

20.000 partidas simuladas por cenário (`npm run simular`). Percentual de partidas em que uma equipe da área nobre fica em primeiro lugar no ranking:

| Cenário | Área nobre vence |
|---|---|
| Todos acertam | 97,8% |
| Todos erram | 97,3% |
| Periferia acerta tudo e nobre erra tudo | 88,5% |
| Todos respondem ao acaso (25%) | 97,0% |
| Respostas só para debate | 98,8% |

Responder bem faz diferença, mas não apaga a desigualdade. Mudanças nas cartas alteram esses números.

# 4. Alterar o conteúdo

**Pela tela (sem programar):** botão **Editar conteúdo** na tela inicial. Permite mudar título, curso, nomes das áreas, perguntas do debate, cartas e perguntas. As mudanças ficam salvas naquele navegador. Para levar a outro computador, use **Exportar arquivo** e depois **Importar arquivo**. **Restaurar original** desfaz tudo (depois, salve).

**No código (vale para todos que abrirem o link):** substitua `src/data/conteudo.json` (pode ser o arquivo exportado) e faça o commit.

Uma carta tem: `id, area (periferica ou nobre), tema, desenho, casas, pular, jogarNovamente, mudarPara, titulo, texto, saber`. Uma pergunta tem: `id, tema, enunciado, correta, erradas, explicacao`. A correta fica em campo próprio; a letra é sorteada na hora. Os `id` não podem se repetir. Para outro curso, mantenha os temas das cartas iguais aos das perguntas.

# 5. Histórico, PDF e privacidade

- A partida fica apenas na aba do navegador (`sessionStorage`): sobrevive a um F5 e some ao fechar a aba ou começar outra.
- O conteúdo editado fica no `localStorage`; nenhum dado de partida é guardado ali.
- O PDF é gerado no próprio computador: capa com participantes e perguntas do debate, uma seção por equipe (situações, respostas, efeitos) e o ranking em página final própria.
- As fontes vêm do Google Fonts; sem internet, o navegador usa fontes do sistema. Emojis digitados nos nomes não aparecem no PDF.

# 6. Publicação (StackBlitz, GitHub e Vercel)

1. No StackBlitz, envie os arquivos do pacote para o projeto, mantendo as pastas. Apague do projeto antigo: `src/styles/`, `src/assets/`, `src/App.css`, `src/data/cartas.json`, `src/components/BoardScreen.jsx`, `CardModal.jsx`, `EndScreen.jsx`, `SetupScreen.jsx` e `public/icons.svg`.
2. No terminal: `npm install` e `npm run dev`.
3. Faça o commit e o push para o GitHub (inclua `package.json` e `package-lock.json`).
4. A Vercel publica sozinha se o repositório já estiver conectado. Preset **Vite**, comando `npm run build`, pasta `dist`. Use Node 22 ou mais recente.

Tudo usa planos gratuitos; confira os limites atuais de cada serviço.

# 7. Estrutura do código

| Arquivo | Função |
|---|---|
| `src/App.jsx` | escolhe a tela e guarda o estado |
| `src/game/engine.js` | regras, sorteios e ranking, sem React |
| `src/game/armazenamento.js` | validação e salvamento |
| `src/game/pdf.js` | resumo em PDF (jsPDF) |
| `src/components/` | telas, carta, tabuleiro SVG, desenhos e editor |
| `src/data/conteudo.json` | conteúdo padrão |
| `src/index.css` | aparência |

Tecnologias: React 19, Vite, jsPDF e jspdf-autotable.

# 8. Cartas padrão

| Código | Área | Carta | Efeito |
|---|---|---|---|
| n01 | Área nobre | Rota sem imprevistos | avança 1 |
| n02 | Área nobre | Rua asfaltada e transporte na porta | avança 2 |
| n03 | Área nobre | Campus em terreno estável | avança 2 |
| n04 | Área nobre | Coleta seletiva em dia | avança 2, joga novamente |
| n05 | Área nobre | Reparo na mesma semana | avança 2 |
| n06 | Área nobre | Caminho arborizado | avança 1, joga novamente |
| n07 | Área nobre | Laboratórios abastecidos | avança 2 |
| n08 | Área nobre | Água tratada em casa | avança 2 |
| n09 | Área nobre | Bairro sem lixão | avança 2 |
| n10 | Área nobre | Moradia fora da encosta | avança 2 |
| n11 | Área nobre | Drenagem que funciona | avança 2 |
| n12 | Área nobre | Primeiro dia no curso técnico | avança 3 |
| n13 | Área nobre | Perda de renda da família | muda de área |
| p01 | Área periférica | Lixo acumulado e animais peçonhentos | 1 rodada(s) sem jogar |
| p02 | Área periférica | Primeiro dia no curso técnico | avança 2 |
| p03 | Área periférica | Prêmio de loteria | muda de área |
| p04 | Área periférica | Encosta deslizou na via | 1 rodada(s) sem jogar |
| p05 | Área periférica | Calor, fumaça e nenhuma árvore | 1 rodada(s) sem jogar |
| p06 | Área periférica | Aulas suspensas sem água | volta 1 |
| p07 | Área periférica | Contato com água contaminada | 2 rodada(s) sem jogar |
| p08 | Área periférica | A comunidade se organizou | avança 1 |
| p09 | Área periférica | Esgoto a céu aberto | volta 1 |
| p10 | Área periférica | A água voltou | avança 2 |
| p11 | Área periférica | Rua interditada pela Defesa Civil | 1 rodada(s) sem jogar |
| p12 | Área periférica | Três dias sem água no bairro | 1 rodada(s) sem jogar |
| p13 | Área periférica | Casa alagada | 1 rodada(s) sem jogar |

No original, a carta de interdição diz apenas "fique sem jogar"; foi adotada 1 rodada. Os textos foram adaptados ao curso técnico em Meio Ambiente, e os desenhos foram refeitos.

# 9. Problemas comuns

- **Tela em branco após publicar:** confira o log do build na Vercel e se todos os arquivos foram enviados.
- **Arquivo não importa:** a tela lista os campos com problema.
- **Conteúdo antigo aparece:** quem editou no navegador vê a versão local; use Restaurar original e salve.
