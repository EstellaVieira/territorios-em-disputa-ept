import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import { ranking, textoEfeito } from './engine';

// As fontes padrão do PDF não têm emojis; removemos o que não seria impresso.
const limpa = (s) =>
  String(s ?? '').replace(
    /[^\x20-\x7E\u00A0-\u00FF\u2013\u2014\u2018\u2019\u201C\u201D\u2026\n]/g,
    ''
  );

export function montarPdf(partida, conteudo) {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const data = new Date(partida.inicio).toLocaleString('pt-BR');
  const estilo = {
    styles: { fontSize: 9, cellPadding: 2, valign: 'top' },
    headStyles: { fillColor: [77, 47, 27] },
    margin: { left: 14, right: 14 },
  };
  let y = 18;
  const texto = (t, tam = 10, negrito = false) => {
    doc.setFont('helvetica', negrito ? 'bold' : 'normal').setFontSize(tam);
    const linhas = doc.splitTextToSize(limpa(t), 182);
    const altura = linhas.length * tam * 0.45 + 2;
    if (y + altura > 282) {
      doc.addPage();
      y = 18;
    }
    doc.text(linhas, 14, y);
    y += altura;
  };

  texto(conteudo.titulo, 18, true);
  texto(conteudo.subtitulo, 12);
  texto(
    `Partida iniciada em ${data}. Jogadas registradas: ${
      partida.historico.length
    }. ${
      partida.config.influencia
        ? 'Respostas com influência parcial no percurso.'
        : 'Respostas apenas para debate.'
    }`
  );
  y += 3;
  texto('Participantes', 13, true);
  autoTable(doc, {
    ...estilo,
    startY: y,
    head: [['Equipe', 'Integrantes', 'Território inicial', 'Território final']],
    body: partida.times.map((t) =>
      [
        t.nome,
        t.integrantes || 'Não informado',
        conteudo.areas[t.areaInicial],
        conteudo.areas[t.area],
      ].map(limpa)
    ),
  });
  y = doc.lastAutoTable.finalY + 10;
  texto('Perguntas para o debate', 13, true);
  conteudo.debate.forEach((d, i) => texto(`${i + 1}. ${d}`));

  partida.times.forEach((t) => {
    doc.addPage();
    y = 18;
    const jogadas = partida.historico.filter((h) => h.timeId === t.id);
    texto(`${t.numero}. ${t.nome}`, 15, true);
    texto(`Integrantes: ${t.integrantes || 'não informado'}`);
    texto(
      `Acertos: ${jogadas.filter((h) => h.certo).length} de ${
        jogadas.length
      }. Barreiras enfrentadas: ${t.barreiras}. Casa final: ${t.pos}.`
    );
    if (!jogadas.length) return texto('Esta equipe não chegou a responder.');
    autoTable(doc, {
      ...estilo,
      startY: y,
      head: [['Rodada', 'Situação', 'Pergunta e resposta', 'Efeito']],
      columnStyles: {
        0: { cellWidth: 17 },
        1: { cellWidth: 52 },
        2: { cellWidth: 80 },
        3: { cellWidth: 33 },
      },
      rowPageBreak: 'avoid',
      willDrawCell: (data) => {
        if (data.section === 'body' && data.column.index === 2) {
          data.cell.rawLinhas = [...data.cell.text];
          data.cell.text = [];
        }
      },
      didDrawCell: (data) => {
        if (!data.cell.rawLinhas) return;

        const pad = data.cell.padding('left');
        const top = data.cell.padding('top');
        const fontSize = data.cell.styles.fontSize;
        const lineHeight = fontSize * doc.getLineHeightFactor() * 0.352778;
        const xInicial = data.cell.x + pad;
        let yLinha = data.cell.y + top + fontSize * 0.352778 * 0.85;

        const linhas = data.cell.rawLinhas;
        const corTexto = [50, 50, 50];
        let corAtiva = null;

        linhas.forEach((linha) => {
          let restante = linha;
          let xAtual = xInicial;

          // Se a linha começa com "Resposta: ", imprime o prefixo normal e ativa a cor
          if (/^Resposta:\s*/i.test(restante)) {
            const prefixo = restante.match(/^Resposta:\s*/i)[0];
            doc.setFont('helvetica', 'normal').setFontSize(fontSize);
            doc.setTextColor(...corTexto);
            doc.text(prefixo, xAtual, yLinha);
            xAtual += doc.getTextWidth(prefixo);
            restante = restante.slice(prefixo.length);

            const blocoResposta = linhas.join(' ').toLowerCase();
            if (blocoResposta.includes('sem resposta [incorreta]')) {
              corAtiva = [160, 65, 20];
            } else if (blocoResposta.includes('[certa]')) {
              corAtiva = [45, 110, 65];
            } else {
              corAtiva = [135, 35, 35];
            }
          }

          if (corAtiva) {
            const fimTag = restante.match(/\[(certa|incorreta)\]/i);
            if (fimTag) {
              const ateOFimDaTag = fimTag.index + fimTag[0].length;
              const parteDestaque = restante.slice(0, ateOFimDaTag);
              const sobra = restante.slice(ateOFimDaTag);

              doc.setFont('helvetica', 'bold').setFontSize(fontSize);
              doc.setTextColor(...corAtiva);
              doc.text(parteDestaque, xAtual, yLinha);
              xAtual += doc.getTextWidth(parteDestaque);
              corAtiva = null;

              if (sobra) {
                doc.setFont('helvetica', 'normal').setFontSize(fontSize);
                doc.setTextColor(...corTexto);
                doc.text(sobra, xAtual, yLinha);
              }
            } else {
              doc.setFont('helvetica', 'bold').setFontSize(fontSize);
              doc.setTextColor(...corAtiva);
              doc.text(restante, xAtual, yLinha);
            }
          } else if (restante) {
            doc.setFont('helvetica', 'normal').setFontSize(fontSize);
            doc.setTextColor(...corTexto);
            doc.text(restante, xAtual, yLinha);
          }

          yLinha += lineHeight;
        });

        doc.setFont('helvetica', 'normal').setTextColor(...corTexto);
      },

      body: jogadas.map((h) =>
        [
          String(h.rodada),
          `${h.carta} (${conteudo.areas[h.area]})\n${h.situacao}`,
          `${h.pergunta}\nResposta: ${h.resposta} [${
            h.certo ? 'certa' : 'incorreta'
          }]${h.certo ? '' : `\nCorreta: ${h.correta}`}`,
          `${textoEfeito(h, conteudo.areas)}\nCasa ${h.posAntes} para ${
            h.posDepois
          }`,
        ].map(limpa)
      ),
    });
  });

  doc.addPage();
  y = 18;
  texto('Ranking final', 18, true);
  texto(
    partida.fim ? 'Partida concluída.' : 'Partida encerrada antes da chegada.'
  );
  autoTable(doc, {
    ...estilo,
    startY: y,
    styles: { fontSize: 11, cellPadding: 3 },
    head: [['Lugar', 'Equipe', 'Território', 'Casa', 'Barreiras']],
    body: ranking(partida.times).map((t) =>
      [
        `${t.lugar}º`,
        t.nome,
        conteudo.areas[t.area],
        String(t.pos),
        String(t.barreiras),
      ].map(limpa)
    ),
  });
  y = doc.lastAutoTable.finalY + 10;
  texto(
    `Políticas públicas conquistadas por mobilização coletiva: ${partida.politicas}.`
  );
  texto(
    'A posição no tabuleiro não mede mérito nem aprendizagem. Ela mostra como as condições do território pesam sobre o percurso.'
  );

  const total = doc.getNumberOfPages();
  for (let i = 1; i <= total; i++) {
    doc.setPage(i);
    doc.setFont('helvetica', 'normal').setFontSize(8);
    doc.text(
      'Jogo original: Luísa Brêtas Miguel e Natieli Correa Vieira (UFES, 2026)',
      14,
      291
    );
    doc.text(`${i} de ${total}`, 196, 291, { align: 'right' });
  }
  return doc;
}

export function gerarPdf(partida, conteudo) {
  const dia = partida.inicio.slice(0, 10);
  montarPdf(partida, conteudo).save(`resumo-partida-${dia}.pdf`);
}
