# Territórios em Disputa: Transposição Digital de Jogo Educativo sobre Racismo Ambiental para a EPT

Simulador digital interativo desenvolvido como **Produto Educacional** para o Trabalho Final de Curso (TFC) da **Pós-graduação Especialização em Docência para a Educação Profissional e Tecnológica** — ofertada pelo **Cefor / Instituto Federal do Espírito Santo (Ifes)** no âmbito do programa **Universidade Aberta Capixaba (UnAC)**.

## Sobre o Projeto

O jogo realiza a transposição midiática e pedagógica de um jogo analógico de tabuleiro — originalmente concebido como parte do Trabalho de Conclusão de Curso (TCC) de **Luísa Brêtas Miguel** e **Natieli Correa Vieira** na graduação em **Licenciatura em Ciências Biológicas pela Universidade Federal do Espírito Santo (UFES)**, voltado para o Ensino Fundamental — adaptando-o ao contexto do Ensino Médio Integrado e Cursos Técnicos.

Por meio de uma **mecânica de assimetria sistêmica**, 6 jogadores ou equipes são sorteados entre **Área Periférica (4 vagas)** e **Área Nobre (2 vagas)**, vivenciando diferentes níveis de acesso a infraestrutura, saneamento, licenciamento ambiental e políticas públicas ao longo da partida.

### Objetivos Pedagógicos
* Promover a **Formação Humana Integral**, conectando a prática técnica (Edificações, Meio Ambiente, Saneamento, Informática, Gestão) aos impactos socioambientais das decisões profissionais.
* Evidenciar o conceito de **Racismo Ambiental** com base em dados reais e indicadores sociais.
* Fornecer aos docentes um roteiro de *debriefing* automatizado ao final da partida para mediar debates em sala de aula.

---

## Funcionalidades

* **Sorteio Assimétrico:** Distribuição automática entre territórios com regras e desafios distintos (4 equipes na Área Periférica e 2 equipes na Área Nobre).
* **Baralho Dinâmico em JSON:** Cartas de avanço, bloqueio/retrocesso e **Cartas Coringas** (mobilidade territorial por meio de políticas públicas), separadas do código-fonte para facilitar a adaptação por outros professores.
* **Embasamento Científico Integrado:** Botão *"Ver Dado Real / Base Científica"* nas cartas com estatísticas e conceitos socioambientais.
* **Relatório Final de Desigualdade:** Contabiliza os bloqueios sofridos por cada equipe e exibe perguntas disparadoras para discussão em turma.

---

## Tecnologias Utilizadas

* **React** (Hooks `useState` para gerenciamento de estado e turnos)
* **JavaScript (ES6+)**
* **CSS-in-JS** (Estilização modular responsiva)
* **JSON** (Modelagem estruturada do banco de cartas)

---

## Estrutura de Pastas

```text
src/
├── components/
│   ├── BoardScreen.jsx    # Tabuleiro comparativo e controle de turnos
│   ├── CardModal.jsx      # Modal das cartas e exibição de dados reais
│   ├── EndScreen.jsx      # Relatório de desigualdade e roteiro de debate
│   └── SetupScreen.jsx    # Cadastro de equipes e sorteio de territórios
├── data/
│   └── cartas.json        # Banco de dados das cartas e estatísticas
├── styles/
│   └── gameStyles.js      # Estilos centralizados da interface
└── App.jsx                # Componente principal e máquina de estados
```

---

## Como Executar Localmente

1. Clone este repositório:
   ```bash
   git clone https://github.com
   ```
2. Acesse a pasta do projeto e instale as dependências:
   ```bash
   cd territorios-em-disputa-ept
   npm install
   ```
3. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```

---

## Créditos e Autoria

* **Desenvolvimento Web e Adaptação Pedagógica para EPT:** Estella Vieira Pereira — Tecnóloga em Análise e Desenvolvimento de Sistemas | Pós-graduanda em Docência para a Educação Profissional e Tecnológica (**Cefor / Ifes — Oferta UnAC**).
* **Concepção Original do Jogo Analógico (TCC):** **Luísa Brêtas Miguel** e **Natieli Correa Vieira** — Licenciadas em Ciências Biológicas pela **Universidade Federal do Espírito Santo (UFES)**.
