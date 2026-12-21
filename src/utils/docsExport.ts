import type { DocsBlock, DocsMeta, DocsSection } from '../types/docs';

function escapeTableCell(value: string): string {
  return value.replace(/\|/g, '\\|').replace(/\n/g, ' ');
}

function renderBlockToMarkdown(block: DocsBlock): string {
  switch (block.type) {
    case 'paragraph':
      return block.text;

    case 'subheading':
      return `### ${block.text}`;

    case 'cards':
      return block.items
        .map((item) => {
          const heading = item.badge ? `${item.badge} — ${item.title}` : item.title;
          const lines: string[] = [`#### ${heading}`];
          if (item.description) {
            lines.push(item.description);
          }
          if (item.bullets && item.bullets.length > 0) {
            lines.push(...item.bullets.map((bullet) => `- ${bullet}`));
          }
          return lines.join('\n');
        })
        .join('\n\n');

    case 'list':
      return block.items
        .map((item, idx) => {
          const prefix = block.ordered ? `${idx + 1}. ` : '- ';
          const body = item.title ? `**${item.title}** ${item.text}` : item.text;
          return `${prefix}${body}`;
        })
        .join('\n');

    case 'table': {
      const headerRow = `| ${block.headers.map(escapeTableCell).join(' | ')} |`;
      const separatorRow = `| ${block.headers.map(() => '---').join(' | ')} |`;
      const bodyRows = block.rows.map(
        (row) => `| ${row.map(escapeTableCell).join(' | ')} |`,
      );
      return [headerRow, separatorRow, ...bodyRows].join('\n');
    }

    case 'callout':
      return block.items
        .map((item) => {
          const body = item.title ? `**${item.title}** ${item.text}` : item.text;
          return `> ${body}`;
        })
        .join('\n>\n');

    case 'shortcuts':
      return block.items
        .map((item) => `- **${item.action}**: \`${item.keys}\``)
        .join('\n');

    case 'tags':
      return block.items.map((item) => `- ${item.label}`).join('\n');
  }
}

export function generateDocsMarkdown(meta: DocsMeta, sections: DocsSection[]): string {
  const parts: string[] = [
    `# ${meta.title}`,
    `_${meta.badge}_`,
    meta.subtitle,
    '## Contenido',
    sections.map((section) => `- [${section.number}. ${section.title}](#${section.id})`).join('\n'),
  ];

  for (const section of sections) {
    parts.push(`## ${section.number}. ${section.title}`);
    for (const block of section.blocks) {
      parts.push(renderBlockToMarkdown(block));
    }
  }

  return `${parts.join('\n\n')}\n`;
}

export function downloadDocsMarkdown(meta: DocsMeta, sections: DocsSection[]): void {
  const markdown = generateDocsMarkdown(meta, sections);
  const blob = new Blob([markdown], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `${meta.fileName}.md`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}

function normalizeForPdfFont(text: string): string {
  return text
    .replace(/→/g, '->')
    .replace(/←/g, '<-')
    .replace(/—/g, '-')
    .replace(/–/g, '-')
    .replace(/[\u{1F000}-\u{1FFFF}]/gu, '')
    .replace(/[\u2600-\u27BF]/gu, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

export async function downloadDocsPdf(meta: DocsMeta, sections: DocsSection[]): Promise<void> {
  const { jsPDF } = await import('jspdf');
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const marginX = 16;
  const marginTop = 18;
  const marginBottom = 18;
  const maxWidth = pageWidth - marginX * 2;
  let y = marginTop;

  const ensureSpace = (neededHeight: number) => {
    if (y + neededHeight > pageHeight - marginBottom) {
      doc.addPage();
      y = marginTop;
    }
  };

  const writeWrapped = (
    rawText: string,
    options: {
      fontSize?: number;
      bold?: boolean;
      color?: [number, number, number];
      indent?: number;
      lineHeight?: number;
      gapAfter?: number;
    } = {},
  ) => {
    const {
      fontSize = 10,
      bold = false,
      color = [51, 65, 85],
      indent = 0,
      lineHeight = 5,
      gapAfter = 2.5,
    } = options;

    const clean = normalizeForPdfFont(rawText);
    if (!clean) return;

    doc.setFont('helvetica', bold ? 'bold' : 'normal');
    doc.setFontSize(fontSize);
    doc.setTextColor(color[0], color[1], color[2]);

    const lines = doc.splitTextToSize(clean, maxWidth - indent) as string[];
    for (const line of lines) {
      ensureSpace(lineHeight);
      doc.text(line, marginX + indent, y);
      y += lineHeight;
    }
    y += gapAfter;
  };

  // Document header
  writeWrapped(meta.badge.toUpperCase(), {
    fontSize: 8.5,
    bold: true,
    color: [79, 70, 229],
    lineHeight: 4.5,
    gapAfter: 1.5,
  });
  writeWrapped(meta.title, {
    fontSize: 20,
    bold: true,
    color: [15, 23, 42],
    lineHeight: 8,
    gapAfter: 3,
  });
  writeWrapped(meta.subtitle, {
    fontSize: 10.5,
    color: [71, 85, 105],
    lineHeight: 5.2,
    gapAfter: 6,
  });

  // Sections
  for (const section of sections) {
    ensureSpace(14);
    doc.setDrawColor(226, 232, 240);
    doc.line(marginX, y, pageWidth - marginX, y);
    y += 5;

    writeWrapped(`${section.number}. ${section.title}`, {
      fontSize: 14,
      bold: true,
      color: [15, 23, 42],
      lineHeight: 6.5,
      gapAfter: 2.5,
    });

    for (const block of section.blocks) {
      switch (block.type) {
        case 'paragraph':
          writeWrapped(block.text, { fontSize: 10, lineHeight: 5, gapAfter: 2.5 });
          break;

        case 'subheading':
          writeWrapped(block.text, {
            fontSize: 11.5,
            bold: true,
            color: [30, 41, 59],
            lineHeight: 5.5,
            gapAfter: 1.5,
          });
          break;

        case 'cards':
          for (const item of block.items) {
            const heading = item.badge ? `${item.badge} - ${item.title}` : item.title;
            writeWrapped(heading, {
              fontSize: 10.5,
              bold: true,
              color: [30, 41, 59],
              indent: 2,
              lineHeight: 5,
              gapAfter: 1,
            });
            if (item.description) {
              writeWrapped(item.description, {
                fontSize: 9.5,
                indent: 4,
                lineHeight: 4.8,
                gapAfter: 1.5,
              });
            }
            if (item.bullets) {
              for (const bullet of item.bullets) {
                writeWrapped(`- ${bullet}`, {
                  fontSize: 9.5,
                  indent: 6,
                  lineHeight: 4.6,
                  gapAfter: 1,
                });
              }
            }
            y += 1.5;
          }
          break;

        case 'list':
          block.items.forEach((item, idx) => {
            const prefix = block.ordered ? `${idx + 1}. ` : '- ';
            const text = item.title ? `${item.title} ${item.text}` : item.text;
            writeWrapped(`${prefix}${text}`, {
              fontSize: 9.8,
              indent: 2,
              lineHeight: 4.9,
              gapAfter: 1.5,
            });
          });
          break;

        case 'table': {
          const colCount = block.headers.length;
          const colWidth = maxWidth / colCount;
          const rowFontSize = 8.5;

          const drawRow = (cells: string[], isHeader: boolean) => {
            doc.setFont('helvetica', isHeader ? 'bold' : 'normal');
            doc.setFontSize(rowFontSize);
            const wrappedCells = cells.map(
              (cell) =>
                doc.splitTextToSize(normalizeForPdfFont(cell), colWidth - 3) as string[],
            );
            const maxLines = Math.max(...wrappedCells.map((lines) => lines.length), 1);
            const rowHeight = maxLines * 4.2 + 3;

            ensureSpace(rowHeight + 1);
            if (isHeader) {
              doc.setFillColor(241, 245, 249);
              doc.rect(marginX, y - 3.5, maxWidth, rowHeight, 'F');
            }
            doc.setTextColor(isHeader ? 15 : 51, isHeader ? 23 : 65, isHeader ? 42 : 85);

            wrappedCells.forEach((lines, colIdx) => {
              lines.forEach((line, lineIdx) => {
                doc.text(line, marginX + colIdx * colWidth + 1.5, y + lineIdx * 4.2);
              });
            });

            y += rowHeight;
            doc.setDrawColor(226, 232, 240);
            doc.line(marginX, y - 2.5, pageWidth - marginX, y - 2.5);
          };

          drawRow(block.headers, true);
          for (const row of block.rows) {
            drawRow(row, false);
          }
          y += 2;
          break;
        }

        case 'callout':
          for (const item of block.items) {
            const text = item.title ? `${item.title} ${item.text}` : item.text;
            writeWrapped(`* ${text}`, {
              fontSize: 9.5,
              color: [30, 41, 59],
              indent: 3,
              lineHeight: 4.8,
              gapAfter: 1.5,
            });
          }
          break;

        case 'shortcuts':
          for (const shortcut of block.items) {
            writeWrapped(`- ${shortcut.action}: [${shortcut.keys}]`, {
              fontSize: 9.5,
              indent: 2,
              lineHeight: 4.8,
              gapAfter: 1.2,
            });
          }
          break;

        case 'tags':
          writeWrapped(block.items.map((tag) => `[${tag.label}]`).join('  '), {
            fontSize: 9,
            bold: true,
            color: [79, 70, 229],
            lineHeight: 4.8,
            gapAfter: 2.5,
          });
          break;
      }
    }
    y += 2;
  }

  doc.save(`${meta.fileName}.pdf`);
}
