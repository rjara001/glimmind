import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { DOCS_META, DOCS_SECTIONS } from '../../src/constants/docsContent';
import {
  generateDocsMarkdown,
  downloadDocsMarkdown,
  downloadDocsPdf,
} from '../../src/utils/docsExport';

const saveMock = vi.fn();
const textMock = vi.fn();
const lineMock = vi.fn();
const rectMock = vi.fn();
const addPageMock = vi.fn();

vi.mock('jspdf', () => {
  return {
    jsPDF: vi.fn().mockImplementation(function MockJsPDF() {
      return {
        internal: {
          pageSize: {
            getWidth: () => 210,
            getHeight: () => 297,
          },
        },
        setFont: vi.fn(),
        setFontSize: vi.fn(),
        setTextColor: vi.fn(),
        setDrawColor: vi.fn(),
        setFillColor: vi.fn(),
        splitTextToSize: (text: string) => [text],
        text: textMock,
        line: lineMock,
        rect: rectMock,
        addPage: addPageMock,
        save: saveMock,
      };
    }),
  };
});

describe('docsExport', () => {
  beforeEach(() => {
    vi.clearAllMocks();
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

  it('generates and saves a .pdf file directly without calling window.print', async () => {
    const printSpy = vi.spyOn(window, 'print').mockImplementation(() => {});

    await downloadDocsPdf(DOCS_META, DOCS_SECTIONS);

    expect(printSpy).not.toHaveBeenCalled();
    expect(textMock).toHaveBeenCalled();
    expect(saveMock).toHaveBeenCalledWith(`${DOCS_META.fileName}.pdf`);
  });
});
