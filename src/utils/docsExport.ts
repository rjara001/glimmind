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

export function printDocsAsPdf(): void {
  window.print();
}
