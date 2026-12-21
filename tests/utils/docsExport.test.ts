import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { DOCS_META, DOCS_SECTIONS } from '../../src/constants/docsContent';
import { generateDocsMarkdown, downloadDocsMarkdown, printDocsAsPdf } from '../../src/utils/docsExport';

describe('docsExport', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('generates markdown containing metadata, TOC, and all sections', () => {
    const md = generateDocsMarkdown(DOCS_META, DOCS_SECTIONS);

    expect(md).toContain(`# ${DOCS_META.title}`);
    expect(md).toContain(DOCS_META.subtitle);

    for (const section of DOCS_SECTIONS) {
      expect(md).toContain(`## ${section.number}. ${section.title}`);
      expect(md).toContain(`#${section.id}`);
    }

    expect(md).toContain('| Etapa actual | Si aciertas | Si pasas (Siguiente) |');
    expect(md).toContain('Espacio / Enter');
  });

  it('reflects dynamic section additions automatically in markdown output', () => {
    const customSections = [
      ...DOCS_SECTIONS,
      {
        id: 'nueva-seccion',
        number: 14,
        title: 'Sección Dinámica Futura',
        blocks: [{ type: 'paragraph' as const, text: 'Contenido agregado automáticamente.' }],
      },
    ];

    const md = generateDocsMarkdown(DOCS_META, customSections);
    expect(md).toContain('## 14. Sección Dinámica Futura');
    expect(md).toContain('Contenido agregado automáticamente.');
  });

  it('triggers a .md file download via Blob and anchor element', () => {
    const createObjectURL = vi.fn().mockReturnValue('blob:mock-url');
    const revokeObjectURL = vi.fn();
    Object.defineProperty(URL, 'createObjectURL', { value: createObjectURL, writable: true });
    Object.defineProperty(URL, 'revokeObjectURL', { value: revokeObjectURL, writable: true });

    const clickSpy = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {});

    downloadDocsMarkdown(DOCS_META, DOCS_SECTIONS);

    expect(createObjectURL).toHaveBeenCalledTimes(1);
    expect(clickSpy).toHaveBeenCalledTimes(1);
    expect(revokeObjectURL).toHaveBeenCalledWith('blob:mock-url');
  });

  it('calls window.print when exporting as PDF', () => {
    const printSpy = vi.spyOn(window, 'print').mockImplementation(() => {});

    printDocsAsPdf();

    expect(printSpy).toHaveBeenCalledTimes(1);
  });
});
