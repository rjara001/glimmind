import React from 'react';
import { useTranslation } from 'react-i18next';
import { GameHeaderProps } from '../../types/game-header-props';
import { SessionBar } from './SessionBar';

export const GameHeader: React.FC<GameHeaderProps> = ({
  listName,
  currentIndex,
  queueLength,
  cycle4Count,
  onBack,
  ...sessionBarProps
}) => {
  const { t } = useTranslation('game');

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4 mb-3 sm:mb-4 px-1 sm:px-2">
      <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
        <button
          onClick={onBack}
          aria-label={t('volver', 'Volver')}
          className="text-slate-400 hover:text-indigo-600 transition-all min-w-[40px] min-h-[40px] flex items-center justify-center p-2 bg-white rounded-xl border border-slate-100 shadow-sm group shrink-0"
        >
            <svg className="w-5 h-5 group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7"/></svg>
        </button>
        <div className="flex flex-col min-w-0">
          <h2 className="text-lg sm:text-xl font-bold text-slate-800 leading-tight truncate" title={listName}>{listName}</h2>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 mt-1">
            <span className="text-xs font-semibold text-slate-400 tabular-nums">
              {t('cola', 'Cola')} {currentIndex + 1}/{queueLength}
            </span>
            <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
            <span className="text-xs font-semibold text-emerald-500 tabular-nums">
              {cycle4Count} {t('en_ciclo', 'en Ciclo')} 4
            </span>
          </div>
        </div>
      </div>

      <SessionBar {...sessionBarProps} />
    </div>
  );
};
