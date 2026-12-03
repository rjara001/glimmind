import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../context/AuthContext';
import { UserMenu } from './layout/UserMenu';
import { LanguageSelector } from './layout/LanguageSelector';
import { APP_VERSION } from '../constants/version';
import { isFeatureEnabled } from '../constants/featureFlags';

type NavLabelKey = 'panel' | 'actividad' | 'reportes' | 'ajustes';

interface NavItem {
  path: string;
  labelKey: NavLabelKey;
  icon: React.ReactNode;
}

interface NavbarProps {
  onNavigate: (view: string) => void;
  onLogout: () => void;
}

const NAV_ITEMS: NavItem[] = [
  { path: '/dashboard', labelKey: 'panel', icon: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
    </svg>
  )},
  { path: '/activity', labelKey: 'actividad', icon: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  )},
  { path: '/reports', labelKey: 'reportes', icon: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    </svg>
  )},
  { path: '/settings', labelKey: 'ajustes', icon: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37.996.608 2.296.07 2.572-1.065z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  )},
];

const VISIBLE_NAV_ITEMS = NAV_ITEMS.filter(
  (item) => item.path !== '/reports' || isFeatureEnabled('reports'),
);

export const Navbar: React.FC<NavbarProps> = ({ onNavigate, onLogout }) => {
  const { t } = useTranslation('nav');
  const { user } = useAuth();
  const location = useLocation();

  if (!user) return null;

  const handleNavClick = (path: string) => {
    onNavigate(path.replace('/', ''));
  };

  const isFocusedWorkspace =
    location.pathname.startsWith('/game') || location.pathname.startsWith('/editor');

  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-3 sm:px-4">
        <div className="flex items-center justify-between h-12 sm:h-14 gap-2">
          <div className="flex items-center gap-4 lg:gap-6 min-w-0">
            <Link to="/dashboard" className="flex items-center gap-2 min-w-0">
              <div className="w-8 h-8 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-sm shrink-0">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 21c-4.97 0-9-4.03-9-9s4.03-9 9-9 9 4.03 9 9" />
                  <path d="M12 21c4.97 0 9-4.03 9-9" opacity="0.4" />
                  <path d="M9 12a3 3 0 1 0 6 0 3 3 0 1 0-6 0" />
                  <path d="M12 3v2" />
                  <path d="M12 19v2" />
                  <path d="M3 12h2" />
                  <path d="M19 12h2" />
                </svg>
              </div>
              <span className="text-lg sm:text-xl font-black text-slate-900 truncate">Glimmind</span>
              <span className="text-[10px] font-bold text-slate-400 bg-slate-100 px-2 py-0.5 sm:py-1 rounded-full hidden sm:inline-block shrink-0">v{APP_VERSION}</span>
            </Link>

            <div className="hidden md:flex items-center gap-1 bg-slate-50 rounded-xl p-1">
              {VISIBLE_NAV_ITEMS.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <button
                    key={item.path}
                    onClick={() => handleNavClick(item.path)}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
                      isActive
                        ? 'bg-white text-indigo-600 shadow-sm'
                        : 'text-slate-600 hover:text-indigo-600 hover:bg-white'
                    }`}
                  >
                    {item.icon}
                    <span>{t(item.labelKey)}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <LanguageSelector variant="compact" />
            <UserMenu
              user={user}
              onNavigate={handleNavClick}
              onLogout={onLogout}
            />
          </div>
        </div>
      </div>

      {!isFocusedWorkspace && (
        <div
          aria-label="Mobile navigation"
          className="md:hidden border-t border-slate-100 bg-slate-50/70 px-2 py-1 flex items-center justify-around gap-1 overflow-x-auto"
        >
          {VISIBLE_NAV_ITEMS.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <button
                key={item.path}
                onClick={() => handleNavClick(item.path)}
                className={`flex-1 min-h-[40px] flex items-center justify-center gap-1.5 px-2 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${
                  isActive
                    ? 'bg-white text-indigo-600 shadow-sm'
                    : 'text-slate-600 hover:text-indigo-600 hover:bg-white/70'
                }`}
              >
                <span className="shrink-0 [&>svg]:w-4 [&>svg]:h-4">{item.icon}</span>
                <span>{t(item.labelKey)}</span>
              </button>
            );
          })}
        </div>
      )}
    </nav>
  );
};
