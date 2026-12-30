# Territórios em Disputa: Transposição Digital de Jogo Educativo sobre Racismo Ambiental para a EPT

Simulador digital interativo desenvolvido como **Produto Educacional** para o Trabalho Final de Curso (TFC) da **Pós-graduação Especialização em Docência para a Educação Profissional e Tecnológica** — ofertada pelo **Cefor / Instituto Federal do Espírito Santo (Ifes)** no âmbito do programa **Universidade Aberta Capixaba (UnAC)**.

## Sobre o Projeto

O jogo realiza a transposição midiática e pedagógica de um jogo analógico de tabuleiro — originalmente concebido como parte do Trabalho de Conclusão de Curso (TCC) de **Luísa Brêtas Miguel** e **Natieli Correa Vieira** na graduação em **Licenciatura em Ciências Biológicas pela Universidade Federal do Espírito Santo (UFES)**, voltado para o Ensino Fundamental — adaptando-o ao contexto do Ensino Médio Integrado e Cursos Técnicos.

Por meio de uma **mecânica de assimetria sistêmica**, as equipes são distribuídas entre **Área Periférica** e **Área Nobre**, vivenciando diferentes níveis de acesso a infraestrutura, saneamento, licenciamento ambiental e políticas públicas ao longo da partida.

### Objetivos Pedagógicos

* Promover a **Formação Humana Integral**, conectando a prática técnica (Edificações, Meio Ambiente, Saneamento, Informática, Gestão) aos impactos socioambientais das decisões profissionais.
* Evidenciar o conceito de **Racismo Ambiental** com base em dados reais e indicadores sociais.
* Fornecer aos docentes um roteiro de *debriefing* e um resumo exportável em PDF ao final da partida para mediar debates em sala de aula.

---

## Funcionalidades

* **Configuração e Sorteio Assimétrico:** Cadastro de equipes e integrantes com distribuição entre territórios de regras e desafios distintos (`src/components/Inicio.jsx`).
* **Tabuleiro Interativo com Ilustrações:** Acompanhamento visual das casas, barreiras enfrentadas, mobilidade territorial e progresso das equipes (`src/components/Tabuleiro.jsx` e `src/components/Ilustracao.jsx`).
* **Banco de Conteúdo Dinâmico em JSON:** Cartas, situações, perguntas e dados socioambientais separados do código-fonte em `src/data/conteudo.json`, acompanhados de editor integrado (`src/components/Editor.jsx`) para adaptação por docentes.
* **Modal de Cartas e Perguntas:** Exibição das situações, alternativas, feedback de acerto/erro e embasamento socioambiental (`src/components/CartaModal.jsx`).
* **Persistência Local da Partida:** Salvamento de estado no navegador para retomada e registro do histórico (`src/game/armazenament.js`).
* **Ranking Final e Exportação em PDF:** Tela de encerramento (`src/components/Final.jsx`) com ranking das equipes, contagem de barreiras e políticas públicas conquistadas, além da geração de relatório em PDF com histórico por equipe, perguntas para debate e destaque visual das respostas (`src/game/pdf.js`).

---

## Tecnologias Utilizadas

* **React** e **Vite**
* **JavaScript (ES6+)**
* **CSS** (`src/index.css`)
* **JSON** (modelagem do conteúdo do jogo em `src/data/conteudo.json`)
* **jsPDF** e **jspdf-autotable** (geração do resumo da partida em PDF)
* **Oxlint** (configuração de lint em `_oxlintrc.json`)

---

## Estrutura de Pastas

```text
├── public/
│   └── favicon.svg
├── scripts/
│   └── simular.js             # Script de simulação de partidas
├── src/
│   ├── components/
│   │   ├── CartaModal.jsx     # Modal das cartas, perguntas e feedback
│   │   ├── Editor.jsx         # Editor de conteúdo do jogo
│   │   ├── Final.jsx          # Ranking final e encerramento da partida
│   │   ├── Ilustracao.jsx     # Ilustrações da interface e do tabuleiro
│   │   ├── Inicio.jsx         # Tela inicial e cadastro das equipes
│   │   ├── Partida.jsx        # Fluxo ativo da partida e turnos
│   │   └── Tabuleiro.jsx      # Tabuleiro e acompanhamento das posições
│   ├── data/
│   │   └── conteudo.json      # Banco de cartas, áreas, perguntas e debate
│   ├── game/
│   │   ├── armazenament.js    # Persistência local dos dados da partida
│   │   ├── engine.js          # Regras, efeitos e cálculo de ranking
│   │   └── pdf.js             # Montagem e download do resumo em PDF
│   ├── App.jsx                # Componente principal
│   ├── index.css              # Estilos globais da aplicação
│   └── main.jsx               # Ponto de entrada React
├── .env
├── .gitignore
├── _oxlintrc.json
├── DOCUMENTACAO.md
├── index.html
├── LICENSE
├── package.json
├── package-lock.json
├── README.md
└── vite.config.js
```

---

## Como Executar Localmente

1. Clone este repositório:
   ```bash
   git clone <URL_DO_REPOSITORIO>
   ```
2. Acesse a pasta do projeto e instale as dependências:
   ```bash
   cd <PASTA_DO_PROJETO>
   npm install
   ```
3. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```

---

## Documentação e Licença

* Consulte `DOCUMENTACAO.md` para detalhes técnicos e pedagógicos adicionais do projeto.
* Consulte `LICENSE` para os termos de licenciamento.

## Créditos e Autoria

* **Desenvolvimento Web e Adaptação Pedagógica para EPT:** Estella Vieira Pereira — Tecnóloga em Análise e Desenvolvimento de Sistemas | Pós-graduanda em Docência para a Educação Profissional e Tecnológica (**Cefor / Ifes — Oferta UnAC**).
* **Concepção Original do Jogo Analógico (TCC):** **Luísa Brêtas Miguel** e **Natieli Correa Vieira** — Licenciadas em Ciências Biológicas pela **Universidade Federal do Espírito Santo (UFES)**.
