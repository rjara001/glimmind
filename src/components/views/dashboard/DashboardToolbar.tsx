interface DashboardToolbarProps {
  onOpenYouTube: () => void;
  onOpenDeckStore: () => void;
  onCreateEmpty: () => void;
  createDisabled: boolean;
  createTitle?: string;
  isCreating?: boolean;
  isSplitting?: boolean;
  quotaLoading?: boolean;
}

import { useTranslation } from "react-i18next";

export function DashboardToolbar({
  onOpenYouTube,
  onOpenDeckStore,
  onCreateEmpty,
  createDisabled,
  createTitle,
  isCreating,
  isSplitting,
  quotaLoading,
}: DashboardToolbarProps) {
  const { t } = useTranslation(['dashboard', 'nav', 'common']);
  const isLoading = isCreating || isSplitting;
  const effectiveCreateTitle = quotaLoading ? t('calculando_limites', 'Calculando límites…') : createTitle;

  return (
    <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-6 gap-4">
      <div>
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">{t('tus_listas_de_estudio', 'Tus Listas de Estudio')}</h2>
        <p className="text-sm sm:text-base text-gray-500 mt-1">{t('memoriza_asociaciones_de_palabras_rapidame', 'Memoriza asociaciones de palabras rápidamente.')}</p>
      </div>
      <div className="w-full lg:w-auto grid grid-cols-1 sm:grid-cols-3 lg:flex lg:flex-wrap items-stretch lg:items-center gap-2.5 sm:gap-3">
        {quotaLoading && (
          <span
            role="status"
            className="sm:col-span-3 lg:col-auto inline-flex items-center justify-center gap-1.5 rounded-full bg-indigo-50 border border-indigo-200 px-3 py-1.5 text-xs font-medium text-indigo-700 flex-shrink-0"
          >
            <svg className="animate-spin h-3 w-3" fill="none" viewBox="0 0 24 24" aria-hidden="true">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            {t('calculando_limites', 'Calculando límites…')}
          </span>
        )}
        <button
          onClick={onOpenYouTube}
          disabled={isLoading}
          className="min-h-[44px] text-indigo-700 bg-indigo-50 border border-indigo-200 px-4 py-2.5 rounded-lg font-semibold hover:bg-indigo-100 transition shadow-sm flex items-center gap-2 flex-shrink-0 justify-center whitespace-nowrap text-sm sm:text-base disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <svg className="w-5 h-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
          </svg>
          {t('desde_youtube', 'Desde YouTube')}
        </button>
        <button
          onClick={onOpenDeckStore}
          disabled={isLoading}
          className="min-h-[44px] text-indigo-700 bg-indigo-50 border border-indigo-200 px-4 py-2.5 rounded-lg font-semibold hover:bg-indigo-100 transition shadow-sm flex items-center gap-2 flex-shrink-0 justify-center whitespace-nowrap text-sm sm:text-base disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <svg className="w-5 h-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l-.4-2M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.708.447 1.953.134.058.277.088.422.088h11M17 13l2.293 2.293c.63.63.184 1.708-.447 1.953-.134.058-.277.088-.422.088h-11M7 13V6a1 1 0 00-1-1H4a1 1 0 000 2h2v7z" />
          </svg>
          {t('catalogo_de_barajas', 'Catálogo de Barajas')}
        </button>
        <button
          onClick={onCreateEmpty}
          disabled={createDisabled || isLoading || quotaLoading}
          title={effectiveCreateTitle}
          className="min-h-[44px] bg-indigo-600 text-white px-5 py-2.5 rounded-lg font-semibold hover:bg-indigo-700 transition shadow-sm flex items-center gap-2 flex-shrink-0 justify-center whitespace-nowrap text-sm sm:text-base disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading && (
            <svg className="animate-spin h-5 w-5 shrink-0" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
          )}
          <svg className="w-5 h-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          {t('nueva_lista', 'Nueva Lista')}
        </button>
      </div>
    </div>
  );
}