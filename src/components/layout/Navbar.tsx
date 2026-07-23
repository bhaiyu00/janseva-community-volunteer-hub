import React from 'react';
import { useApp } from '../../context/AppContext';
import { UserRole, LanguageCode } from '../../types';
import { 
  Search, 
  Bell, 
  Sun, 
  Moon, 
  QrCode, 
  Globe, 
  ShieldCheck, 
  UserCheck, 
  Sparkles,
  ChevronDown,
  UserPlus,
  LogIn
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const { 
    currentUser, 
    switchUserRole, 
    language, 
    setLanguage, 
    theme, 
    toggleTheme, 
    setIsSearchModalOpen,
    setIsCheckInModalOpen,
    setIsNotificationCenterOpen,
    notifications,
    setActiveTab,
    t
  } = useApp();

  const unreadCount = notifications.filter(n => !n.read).length;

  const rolesList: UserRole[] = [
    'Member',
    'Volunteer',
    'Coordinator',
    'Lawyer',
    'Medical Volunteer',
    'Admin',
    'Super Admin'
  ];

  const languagesList: { code: LanguageCode; label: string; flag: string }[] = [
    { code: 'en', label: 'English', flag: '🇬🇧' },
    { code: 'hi', label: 'हिंदी (Hindi)', flag: '🇮🇳' },
    { code: 'mr', label: 'मराठी (Marathi)', flag: '🇮🇳' },
    { code: 'bn', label: 'বাংলা (Bengali)', flag: '🇮🇳' },
    { code: 'ta', label: 'தமிழ் (Tamil)', flag: '🇮🇳' },
    { code: 'es', label: 'Español', flag: '🇪🇸' }
  ];

  return (
    <header id="main-header" className="sticky top-0 z-30 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-3">
          
          {/* Brand Logo & Name */}
          <div className="flex items-center gap-3">
            <button 
              id="brand-logo-btn"
              onClick={() => setActiveTab('dashboard')} 
              className="flex items-center gap-2.5 group text-left focus:outline-none"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-600 via-indigo-600 to-teal-500 flex items-center justify-center text-white shadow-md shadow-indigo-500/20 group-hover:scale-105 transition-transform">
                <Sparkles className="w-5 h-5" />
              </div>
              <div className="hidden sm:block">
                <div className="flex items-center gap-1.5">
                  <span className="font-extrabold text-lg tracking-tight text-slate-900 dark:text-white">JanSeva</span>
                  <span className="px-1.5 py-0.5 text-[10px] font-semibold bg-sky-100 dark:bg-sky-950/80 text-sky-700 dark:text-sky-300 rounded border border-sky-200 dark:border-sky-800">
                    v2.6 Hub
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 -mt-0.5 font-medium">Community Operations Portal</p>
              </div>
            </button>
          </div>

          {/* Universal Search Bar Trigger */}
          <div className="flex-1 max-w-md mx-2">
            <button
              id="universal-search-trigger"
              onClick={() => setIsSearchModalOpen(true)}
              className="w-full flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800/80 hover:bg-slate-200/70 dark:hover:bg-slate-800 rounded-xl border border-slate-200/80 dark:border-slate-700/60 transition-all text-left shadow-inner"
            >
              <Search className="w-4 h-4 text-slate-400 shrink-0" />
              <span className="truncate">{t('searchEverywhere')}</span>
              <kbd className="hidden md:inline-block ml-auto px-1.5 py-0.5 text-[10px] font-mono text-slate-400 bg-white dark:bg-slate-900 rounded border border-slate-200 dark:border-slate-700 shadow-xs">
                ⌘K
              </kbd>
            </button>
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Quick QR Check-In Button */}
            <button
              id="quick-checkin-btn"
              onClick={() => setIsCheckInModalOpen(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white text-xs font-semibold rounded-xl shadow-sm shadow-emerald-500/20 active:scale-95 transition-all"
              title="Daily Attendance & QR Check-In"
            >
              <QrCode className="w-4 h-4" />
              <span className="hidden lg:inline">{t('markAttendance')}</span>
            </button>

            {/* Language Selector */}
            <div className="relative group">
              <button
                id="language-selector-btn"
                className="flex items-center gap-1 p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors"
                title="Change Language"
              >
                <Globe className="w-4 h-4" />
                <span className="text-xs uppercase font-bold tracking-wider hidden sm:inline">{language}</span>
              </button>
              <div className="absolute right-0 mt-1 w-44 bg-white dark:bg-slate-900 rounded-xl shadow-xl border border-slate-200 dark:border-slate-800 py-1 hidden group-hover:block z-50">
                {languagesList.map(item => (
                  <button
                    key={item.code}
                    onClick={() => setLanguage(item.code)}
                    className={`w-full text-left px-3 py-2 text-xs flex items-center gap-2 hover:bg-sky-50 dark:hover:bg-slate-800 transition-colors ${
                      language === item.code ? 'font-bold text-sky-600 dark:text-sky-400 bg-sky-50/50 dark:bg-slate-800/50' : 'text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <span>{item.flag}</span>
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Theme Switcher */}
            <button
              id="theme-toggle-btn"
              onClick={toggleTheme}
              className="p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors"
              title="Toggle Light/Dark Theme"
            >
              {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4 text-amber-400" />}
            </button>

            {/* Newcomer Portal (Login/Register) Quick Button */}
            <button
              id="newcomer-portal-nav-btn"
              onClick={() => setActiveTab('auth')}
              className="hidden md:flex items-center gap-1.5 px-2.5 py-1.5 bg-sky-50 dark:bg-sky-950/60 hover:bg-sky-100 dark:hover:bg-sky-900/80 text-sky-700 dark:text-sky-300 text-xs font-bold rounded-xl border border-sky-200 dark:border-sky-800/80 transition-all"
              title="Newcomer Registration & Login"
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>Newcomer Login</span>
            </button>

            {/* Notification Center Trigger */}
            <button
              id="notification-center-btn"
              onClick={() => setIsNotificationCenterOpen(true)}
              className="relative p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors"
              title="Notification Center"
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-rose-500 rounded-full ring-2 ring-white dark:ring-slate-900 animate-pulse" />
              )}
            </button>

            {/* User Role Switcher Dropdown */}
            <div className="relative group">
              <button
                id="role-switcher-dropdown"
                className="flex items-center gap-2 pl-2 pr-1 py-1 rounded-xl bg-slate-100 dark:bg-slate-800/80 hover:bg-slate-200/70 dark:hover:bg-slate-800 border border-slate-200/80 dark:border-slate-700/60 transition-all text-left"
              >
                <img 
                  src={currentUser.avatar} 
                  alt={currentUser.name} 
                  className="w-7 h-7 rounded-lg object-cover ring-1 ring-slate-300 dark:ring-slate-700" 
                />
                <div className="hidden xl:block text-left pr-1">
                  <div className="text-xs font-bold text-slate-800 dark:text-slate-100 leading-tight truncate max-w-[110px]">
                    {currentUser.name}
                  </div>
                  <div className="text-[10px] text-sky-600 dark:text-sky-400 font-semibold flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3 inline" />
                    {currentUser.role}
                  </div>
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              <div className="absolute right-0 mt-1 w-56 bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 p-2 hidden group-hover:block z-50">
                <div className="px-3 py-2 border-b border-slate-100 dark:border-slate-800 mb-1">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">Switch Demo Role</p>
                  <p className="text-xs text-slate-600 dark:text-slate-300 font-medium truncate">{currentUser.email}</p>
                </div>
                <div className="space-y-0.5">
                  {rolesList.map(role => (
                    <button
                      key={role}
                      onClick={() => switchUserRole(role)}
                      className={`w-full text-left px-3 py-1.5 rounded-lg text-xs font-medium flex items-center justify-between transition-colors ${
                        currentUser.role === role 
                          ? 'bg-sky-50 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300 font-bold' 
                          : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      <span className="flex items-center gap-1.5">
                        <UserCheck className="w-3.5 h-3.5 text-slate-400" />
                        {role}
                      </span>
                      {currentUser.role === role && <span className="w-2 h-2 rounded-full bg-sky-500" />}
                    </button>
                  ))}
                </div>
                <div className="mt-2 pt-2 border-t border-slate-100 dark:border-slate-800 space-y-1">
                  <button
                    onClick={() => setActiveTab('profile')}
                    className="w-full text-center py-1.5 text-xs text-sky-600 dark:text-sky-400 font-semibold hover:underline block"
                  >
                    View Personal Profile & QR Badge →
                  </button>
                  <button
                    onClick={() => setActiveTab('auth')}
                    className="w-full text-center py-1.5 text-xs text-indigo-600 dark:text-indigo-400 font-bold hover:underline flex items-center justify-center gap-1"
                  >
                    <UserPlus className="w-3.5 h-3.5" />
                    Newcomer Login & Register Page
                  </button>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </header>
  );
};
