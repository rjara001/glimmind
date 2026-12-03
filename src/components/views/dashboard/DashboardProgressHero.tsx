import { useTranslation } from "react-i18next";
import type { DashboardStats } from "../../../types/dashboard";

interface DashboardProgressHeroProps {
  stats: DashboardStats;
}

export function DashboardProgressHero({ stats }: DashboardProgressHeroProps) {
  const { t } = useTranslation(["dashboard", "common", "game"]);

  return (
    <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-4 sm:p-6 mb-6 sm:mb-8 shadow-lg">
      <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4">{t("tu_progreso", "Tu Progreso")}</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-4">
        <div className="bg-white/20 rounded-xl p-3 sm:p-4 backdrop-blur">
          <p className="text-white/80 text-xs sm:text-sm">{t("total_palabras", "Total Palabras")}</p>
          <p className="text-xl sm:text-2xl font-bold text-white whitespace-nowrap tabular-nums">{stats.totalWords}</p>
        </div>
        <div className="bg-white/20 rounded-xl p-3 sm:p-4 backdrop-blur">
          <p className="text-white/80 text-xs sm:text-sm">{t("aprendidas", "Aprendidas")}</p>
          <p className="text-xl sm:text-2xl font-bold text-white whitespace-nowrap tabular-nums">{stats.totalLearned}</p>
        </div>
        <div className="bg-white/20 rounded-xl p-3 sm:p-4 backdrop-blur">
          <p className="text-white/80 text-xs sm:text-sm">{t("por_aprender", "Por Aprender")}</p>
          <p className="text-xl sm:text-2xl font-bold text-white whitespace-nowrap tabular-nums">{stats.remaining}</p>
        </div>
        <div className="bg-white/20 rounded-xl p-3 sm:p-4 backdrop-blur">
          <p className="text-white/80 text-xs sm:text-sm">{t("completado", "Completado")}</p>
          <p className="text-xl sm:text-2xl font-bold text-white whitespace-nowrap tabular-nums">{stats.percentage}%</p>
        </div>
      </div>
      <div className="mt-3 sm:mt-4 h-2.5 sm:h-3 bg-white/20 rounded-full overflow-hidden">
        <div
          className="h-full bg-white rounded-full transition-all duration-500"
          style={{ width: `${stats.percentage}%` }}
        />
      </div>
    </div>
  );
}