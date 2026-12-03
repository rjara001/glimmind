import React from 'react';
import { useTranslation } from 'react-i18next';
import { GameMode } from '../../types';

interface GameControlsProps {
  onNext: () => void;
  onPrev: () => void;
  canGoBack: boolean;
  onCheckAnswer: () => void;
  onReveal: () => void;
  onCorrect: () => void;
  revealed: boolean;
  wasRevealed: boolean;
  gameMode: GameMode;
  isTransitioning: boolean;
  attemptCount?: number;
  showRevealWarning?: boolean;
  onTryAttempt?: () => void;
  onConfirmReveal?: () => void;
  globalCycle: number;
  currentCycle: number;
  historyIndex: number;
}

export const GameControls: React.FC<GameControlsProps> = ({ onNext, onPrev, canGoBack, onCheckAnswer, onReveal, onCorrect, revealed, gameMode, isTransitioning, attemptCount, showRevealWarning, onTryAttempt, onConfirmReveal, globalCycle, currentCycle, historyIndex }) => {
  const { t } = useTranslation('game');
  const isPracticeMode = gameMode === 'training';
  const isFromFutureCycle = currentCycle > globalCycle;
  const isInHistoryMode = historyIndex !== -1;
  const handleNext = () => {
    if (isInHistoryMode) {
      onNext();
    } else if (!isFromFutureCycle) {
      onNext();
    }
  };

  const baseButtonClass = "min-h-[48px] px-2 rounded-2xl font-black uppercase text-xs sm:text-[11px] tracking-wider active:scale-95 transition-all flex items-center justify-center";

  return (
    <div className="justify-self-center w-full max-w-xl mt-3 sm:mt-4 px-1 sm:px-0">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 bg-white/60 backdrop-blur-sm p-2 sm:p-3 rounded-2xl sm:rounded-3xl border border-slate-100 shadow-sm">

        <button
          onClick={onPrev}
          disabled={!canGoBack}
          tabIndex={1}
          className={`${baseButtonClass} ${canGoBack ? 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50' : 'bg-slate-100 text-slate-300 cursor-not-allowed'} disabled:opacity-50 disabled:cursor-not-allowed order-1`}
          aria-label={t('atras', 'Atrás')}
          title={t('atras', 'Atrás')}
        >
          {t('atras', 'Atrás')}
        </button>

        <button
          onClick={handleNext}
          disabled={isTransitioning || (isFromFutureCycle && !isInHistoryMode)}
          tabIndex={2}
          className={`${baseButtonClass} bg-slate-50 border border-slate-200 text-slate-500 hover:bg-white hover:text-indigo-600 disabled:opacity-50 disabled:cursor-not-allowed order-2`}
        >
          {t('siguiente_2', 'Siguiente')}
        </button>

        {!isPracticeMode && (
          <button
            onClick={onCheckAnswer}
            disabled={isTransitioning || isFromFutureCycle || revealed || isInHistoryMode}
            tabIndex={3}
            className={`${baseButtonClass} shadow-sm ${revealed || isInHistoryMode ? 'bg-indigo-100 text-indigo-300 border border-indigo-200 cursor-not-allowed' : 'bg-white text-indigo-600 border border-indigo-100 hover:bg-indigo-50'} disabled:opacity-50 disabled:cursor-not-allowed order-3`}
          >
            {t('validar', 'Validar')}
          </button>
        )}

        {(!isPracticeMode || !revealed) && !isInHistoryMode && (
          <button
            onClick={() => {
              if (showRevealWarning && onConfirmReveal) {
                onConfirmReveal();
              } else if (typeof attemptCount === 'number' && attemptCount === 0 && onTryAttempt) {
                onTryAttempt();
              } else {
                onReveal();
              }
            }}
            disabled={isTransitioning || (isPracticeMode && revealed)}
            tabIndex={3}
            className={`${baseButtonClass} bg-white text-indigo-600 border border-indigo-100 hover:bg-indigo-50 disabled:opacity-50 disabled:cursor-not-allowed order-4 sm:order-3`}
          >
            {t('revelar_2', 'Revelar')}
          </button>
        )}

        {isPracticeMode && (
          <button
            onClick={onCorrect}
            disabled={isTransitioning || isInHistoryMode}
            tabIndex={4}
            className={`${baseButtonClass} shadow-md gap-2 ${revealed ? 'col-span-2 sm:col-span-1' : ''} ${isTransitioning || isInHistoryMode ? 'bg-slate-100 text-slate-300 cursor-not-allowed border border-slate-200' : 'bg-indigo-600 text-white hover:bg-indigo-700'} order-5 sm:order-4`}
          >
            {t('correcta', 'Correcta')}
          </button>
        )}


      </div>
    </div>
  )
}