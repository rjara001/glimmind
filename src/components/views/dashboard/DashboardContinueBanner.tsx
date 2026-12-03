import type { AssociationList } from "../../../types";

interface DashboardContinueBannerProps {
  currentList: AssociationList;
  lastPlayedId: string;
  onPlay: (id: string) => void;
}

import { useTranslation } from "react-i18next";

export function DashboardContinueBanner({
  currentList,
  lastPlayedId,
  onPlay,
}: DashboardContinueBannerProps) {
  const { t } = useTranslation("dashboard");

  return (
    <div className="mb-6 sm:mb-8 bg-amber-50 border border-amber-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div className="min-w-0 flex-1">
        <p className="text-xs sm:text-sm text-amber-700 font-medium">{t("continuar_ultima_sesion", "Continuar última sesión")}</p>
        <p className="text-base sm:text-lg font-bold text-gray-900 truncate" title={currentList.name}>{currentList.name}</p>
      </div>
      <button
        onClick={() => onPlay(lastPlayedId)}
        className="w-full sm:w-auto min-h-[44px] bg-amber-500 text-white px-6 py-2 rounded-lg font-bold hover:bg-amber-600 transition shrink-0"
      >
        {t("continuar", "Continuar")}
      </button>
    </div>
  );
}