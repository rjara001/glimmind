import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { DOCS_META, DOCS_SECTIONS } from '../../constants/docsContent';
import type { DocsBlock, DocsCardTone } from '../../types/docs';
import { downloadDocsMarkdown, downloadDocsPdf } from '../../utils/docsExport';

const CARD_TONE_CLASSES: Record<DocsCardTone, string> = {
  neutral: 'border-slate-200 bg-slate-50/70',
  indigo: 'border-indigo-200 bg-indigo-50/40',
  blue: 'border-blue-100 bg-blue-50/50',
  sky: 'border-sky-100 bg-sky-50/50',
  amber: 'border-amber-100 bg-amber-50/50',
  rose: 'border-rose-200 bg-rose-50/40',
  emerald: 'border-emerald-200 bg-emerald-50/50',
};

const BADGE_TONE_CLASSES: Record<DocsCardTone, string> = {
  neutral: 'text-slate-600',
  indigo: 'text-indigo-600',
  blue: 'text-blue-600',
  sky: 'text-sky-600',
  amber: 'text-amber-600',
  rose: 'text-rose-600',
  emerald: 'text-emerald-700',
};

const TAG_TONE_CLASSES: Record<DocsCardTone, string> = {
  neutral: 'bg-slate-50 border-slate-200 text-slate-700',
  indigo: 'bg-indigo-50 border-indigo-200 text-indigo-700',
  blue: 'bg-blue-50 border-blue-200 text-blue-700',
  sky: 'bg-sky-50 border-sky-200 text-sky-700',
  amber: 'bg-amber-50 border-amber-200 text-amber-700',
  rose: 'bg-rose-50 border-rose-200 text-rose-700',
  emerald: 'bg-emerald-50 border-emerald-200 text-emerald-700',
};

const GRID_COLUMN_CLASSES: Record<2 | 3 | 4, string> = {
  2: 'grid-cols-1 md:grid-cols-2',
  3: 'grid-cols-1 sm:grid-cols-3',
  4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
};

function renderBlock(block: DocsBlock, index: number): React.ReactNode {
  switch (block.type) {
    case 'paragraph':
      return (
        <p key={index} className="text-slate-600 leading-relaxed text-sm sm:text-base">
          {block.text}
        </p>
      );

    case 'subheading':
      return (
        <h3 key={index} className="text-lg font-bold text-slate-900 pt-2">
          {block.text}
        </h3>
      );

    case 'cards': {
      const cols = block.columns ?? 2;
      return (
        <div key={index} className={`grid ${GRID_COLUMN_CLASSES[cols]} gap-4`}>
          {block.items.map((item, itemIdx) => {
            const tone = item.tone ?? 'neutral';
            return (
              <div
                key={itemIdx}
                className={`p-4 sm:p-5 rounded-xl border break-inside-avoid ${CARD_TONE_CLASSES[tone]}`}
              >
                {item.badge && (
                  <div
                    className={`text-xs font-bold uppercase tracking-wider mb-1 ${BADGE_TONE_CLASSES[tone]}`}
                  >
                    {item.badge}
                  </div>
                )}
                <h4 className="font-bold text-slate-900 mb-1.5 text-sm sm:text-base">
                  {item.title}
                </h4>
                {item.description && (
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                )}
                {item.bullets && item.bullets.length > 0 && (
                  <ul className="mt-2.5 text-xs sm:text-sm text-slate-600 space-y-1.5 list-disc list-inside">
                    {item.bullets.map((bullet, bulletIdx) => (
                      <li key={bulletIdx}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      );
    }

    case 'list': {
      const ListTag = block.ordered ? 'ol' : 'ul';
      if (block.numberedBadges) {
        return (
          <ol key={index} className="space-y-3 text-sm text-slate-600">
            {block.items.map((item, itemIdx) => (
              <li key={itemIdx} className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-indigo-600 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                  {itemIdx + 1}
                </span>
                <div>
                  {item.title && <strong className="text-slate-900 mr-1">{item.title}</strong>}
                  <span>{item.text}</span>
                </div>
              </li>
            ))}
          </ol>
        );
      }

      return (
        <ListTag
          key={index}
          className={`space-y-2.5 text-sm text-slate-600 ${
            block.ordered ? 'list-decimal list-inside' : 'space-y-3'
          }`}
        >
          {block.items.map((item, itemIdx) => (
            <li
              key={itemIdx}
              className={
                block.ordered
                  ? 'leading-relaxed'
                  : 'p-4 rounded-xl border border-slate-200 leading-relaxed'
              }
            >
              {item.title && <strong className="text-slate-900 mr-1">{item.title}</strong>}
              <span>{item.text}</span>
            </li>
          ))}
        </ListTag>
      );
    }

    case 'table':
      return (
        <div key={index} className="overflow-x-auto break-inside-avoid">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-800">
                {block.headers.map((header, headerIdx) => (
                  <th key={headerIdx} className="py-2.5 px-3 font-bold">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-600">
              {block.rows.map((row, rowIdx) => (
                <tr key={rowIdx}>
                  {row.map((cell, cellIdx) => (
                    <td
                      key={cellIdx}
                      className={`py-2.5 px-3 ${
                        cellIdx === 0 ? 'font-semibold text-slate-900' : ''
                      }`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

    case 'callout':
      return (
        <div
          key={index}
          className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-700 space-y-2 break-inside-avoid"
        >
          {block.items.map((item, itemIdx) => (
            <p key={itemIdx}>
              {item.title && <strong className="text-slate-900 mr-1">{item.title}</strong>}
              <span>{item.text}</span>
            </p>
          ))}
        </div>
      );

    case 'shortcuts':
      return (
        <div key={index} className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
          {block.items.map((shortcut, shortcutIdx) => (
            <div
              key={shortcutIdx}
              className="flex items-center justify-between gap-4 p-3.5 rounded-xl bg-slate-50 border border-slate-200"
            >
              <span className="text-slate-700">{shortcut.action}</span>
              <kbd className="px-2.5 py-1 bg-white border border-slate-300 rounded shadow-xs font-mono text-xs shrink-0">
                {shortcut.keys}
              </kbd>
            </div>
          ))}
        </div>
      );

    case 'tags':
      return (
        <div key={index} className="flex flex-wrap gap-2">
          {block.items.map((tag, tagIdx) => {
            const tone = tag.tone ?? 'neutral';
            return (
              <span
                key={tagIdx}
                className={`px-2.5 py-1 rounded-lg border text-xs font-semibold ${TAG_TONE_CLASSES[tone]}`}
              >
                {tag.label}
              </span>
            );
          })}
        </div>
      );
  }
}

export const DocsView: React.FC = () => {
  const [isExportingPdf, setIsExportingPdf] = useState(false);

  const handleDownloadMarkdown = () => {
    downloadDocsMarkdown(DOCS_META, DOCS_SECTIONS);
  };

  const handleDownloadPdf = async () => {
    if (isExportingPdf) return;
    setIsExportingPdf(true);
    try {
      await downloadDocsPdf(DOCS_META, DOCS_SECTIONS);
    } finally {
      setIsExportingPdf(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 print:bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 print:py-6 print:px-0">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 print:hidden">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-800 font-medium"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Volver a Glimmind
          </Link>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleDownloadMarkdown}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:border-indigo-300 hover:text-indigo-700 text-sm font-semibold shadow-xs transition"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5 5-5M12 15V3"
                />
              </svg>
              Descargar Markdown (.md)
            </button>
            <button
              type="button"
              onClick={() => void handleDownloadPdf()}
              disabled={isExportingPdf}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 disabled:cursor-wait text-white text-sm font-semibold shadow-xs transition"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              {isExportingPdf ? 'Generando PDF...' : 'Descargar PDF'}
            </button>
          </div>
        </div>

        <header className="mb-10">
          <div className="inline-block px-3 py-1 bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-semibold rounded-full uppercase tracking-wider mb-3">
            {DOCS_META.badge}
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            {DOCS_META.title}
          </h1>
          <p className="text-slate-600 mt-3 text-base sm:text-lg leading-relaxed">
            {DOCS_META.subtitle}
          </p>
        </header>

        <nav
          aria-label="Índice de documentación"
          className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm mb-10 print:hidden"
        >
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-4">
            Contenido de esta guía
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-sm">
            {DOCS_SECTIONS.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="px-3 py-2 rounded-xl bg-slate-50 hover:bg-indigo-50 text-slate-700 hover:text-indigo-700 font-medium transition-colors border border-slate-100 hover:border-indigo-200"
              >
                {section.number}. {section.title}
              </a>
            ))}
          </div>
        </nav>

        <div className="space-y-8 print:space-y-6">
          {DOCS_SECTIONS.map((section) => (
            <section
              key={section.id}
              id={section.id}
              className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm scroll-mt-8 print:shadow-none print:border-slate-300 print:p-5"
            >
              <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-indigo-100 text-indigo-600 flex items-center justify-center text-sm font-black shrink-0">
                  {section.number}
                </span>
                {section.title}
              </h2>
              <div className="space-y-4">
                {section.blocks.map((block, blockIdx) => renderBlock(block, blockIdx))}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-sm print:hidden">
          <Link to="/faq" className="text-slate-600 hover:text-indigo-600 font-medium">
            Ver Preguntas Frecuentes (FAQ)
          </Link>
          <span className="text-slate-300">•</span>
          <Link to="/support" className="text-slate-600 hover:text-indigo-600 font-medium">
            Ir a Soporte
          </Link>
          <span className="text-slate-300">•</span>
          <Link to="/" className="text-indigo-600 hover:text-indigo-800 font-medium">
            ← Volver al inicio
          </Link>
        </div>
      </div>
    </div>
  );
};
