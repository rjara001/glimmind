import type { AssociationList } from "../../../types";
import { computeStateBreakdown } from "../../../utils/progress";

interface RecentListsStripProps {
  lists: AssociationList[];
  onPlay: (id: string) => void;
}

import { useTranslation } from "react-i18next";

export function RecentListsStrip({ lists, onPlay }: RecentListsStripProps) {
  const { t } = useTranslation(["dashboard", "common"]);

  if (lists.length === 0) return null;

  return (
    <div className="mb-6 sm:mb-8">
      <h3 className="text-lg font-bold text-gray-900 mb-3 sm:mb-4">{t("listas_recientes", "Listas Recientes")}</h3>
      <div className="flex gap-3 sm:gap-4 overflow-x-auto pb-2 snap-x snap-mandatory">
        {lists.map((list) => {
          const allAssociations = list.associations || [];
          const breakdown = computeStateBreakdown(allAssociations);
          const learnedCount = breakdown.aprendidas;
          const totalCount = allAssociations.length;
          const achievementPercent =
            totalCount > 0 ? Math.round((learnedCount / totalCount) * 100) : 0;
          const isComplete = achievementPercent === 100;
          return (
            <button
              key={list.id}
              onClick={() => onPlay(list.id)}
              className="flex-shrink-0 snap-start bg-white border border-gray-200 rounded-xl p-3.5 sm:p-4 hover:shadow-md transition text-left min-w-[175px] max-w-[240px] min-h-[44px]"
            >
              <p className="font-bold text-gray-900 truncate" title={list.name}>{list.name}</p>
              <div className="flex items-center gap-2 mt-1 tabular-nums">
                <span
                  className={`text-sm font-bold ${isComplete ? "text-emerald-600" : "text-slate-600"}`}
                >
                  {learnedCount} / {totalCount}
                </span>
                <span
                  className={`text-xs font-medium ${isComplete ? "text-emerald-600" : "text-slate-500"}`}
                >
                  {t("logro", "logro")} {achievementPercent}%
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}