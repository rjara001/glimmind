import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { DocsView } from '../../src/components/views/DocsView';
import { DOCS_META, DOCS_SECTIONS } from '../../src/constants/docsContent';
import * as docsExport from '../../src/utils/docsExport';

describe('DocsView', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('renders title, TOC, and all documentation sections from DOCS_SECTIONS', () => {
    render(
      <MemoryRouter>
        <DocsView />
      </MemoryRouter>,
    );

    expect(screen.getByText(DOCS_META.title)).toBeInTheDocument();

    for (const section of DOCS_SECTIONS) {
      expect(screen.getByText(section.title)).toBeInTheDocument();
    }
  });

  it('triggers Markdown download when clicking Descargar Markdown (.md)', () => {
    const downloadSpy = vi.spyOn(docsExport, 'downloadDocsMarkdown').mockImplementation(() => {});

    render(
      <MemoryRouter>
        <DocsView />
      </MemoryRouter>,
    );

    fireEvent.click(screen.getByRole('button', { name: /Descargar Markdown/i }));
    expect(downloadSpy).toHaveBeenCalledWith(DOCS_META, DOCS_SECTIONS);
  });

  it('triggers direct PDF download when clicking Descargar PDF', async () => {
    const pdfSpy = vi.spyOn(docsExport, 'downloadDocsPdf').mockResolvedValue(undefined);

    render(
      <MemoryRouter>
        <DocsView />
      </MemoryRouter>,
    );

    fireEvent.click(screen.getByRole('button', { name: /Descargar PDF/i }));
    await waitFor(() => {
      expect(pdfSpy).toHaveBeenCalledWith(DOCS_META, DOCS_SECTIONS);
    });
  });
});
