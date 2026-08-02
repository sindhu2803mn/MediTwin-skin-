import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../context/AuthContext';
import {
  Shield,
  Plus,
  LayoutDashboard,
  Clock,
  FileText,
  Upload,
  Calendar,
  Pill,
  Activity,
  MessageSquare,
  Bell,
  BookOpen,
  Settings,
  HelpCircle,
  Globe,
  LogOut,
  ChevronDown,
  Menu,
  X,
  Sun,
  Moon,
  Check,
} from 'lucide-react';

interface PatientLayoutProps {
  children: React.ReactNode;
  activeNav?: string;
  onNavSelect?: (navId: string) => void;
}

export const PatientLayout: React.FC<PatientLayoutProps> = ({
  children,
  activeNav = 'dashboard',
  onNavSelect,
}) => {
  const { t, i18n } = useTranslation();
  const { patientProfile, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedNav, setSelectedNav] = useState(activeNav);
  const [showLangMenu, setShowLangMenu] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle('dark');
  };

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'timeline', label: 'My Timeline', icon: Clock },
    { id: 'reports', label: 'My Reports', icon: FileText },
    { id: 'upload', label: 'Upload Image', icon: Upload },
    { id: 'appointments', label: 'Appointments', icon: Calendar },
    { id: 'medications', label: 'Medications', icon: Pill },
    { id: 'symptoms', label: 'Symptoms Tracker', icon: Activity },
    { id: 'messages', label: 'Messages', icon: MessageSquare, badge: 2 },
    { id: 'notifications', label: 'Notifications', icon: Bell, badge: 5 },
    { id: 'education', label: 'Health Education', icon: BookOpen },
    { id: 'settings', label: 'Settings', icon: Settings },
    { id: 'support', label: 'Help & Support', icon: HelpCircle },
  ];

  const handleNavClick = (id: string) => {
    setSelectedNav(id);
    if (onNavSelect) onNavSelect(id);
    setSidebarOpen(false);
  };

  const changeLanguage = (lang: string) => {
    i18n.changeLanguage(lang);
    setShowLangMenu(false);
  };

  const firstName = patientProfile?.name?.split(' ')[0] || 'Suresh';

  return (
    <div className={`min-h-screen bg-slate-50 dark:bg-slate-950 flex text-slate-900 dark:text-slate-100 ${darkMode ? 'dark' : ''}`}>
      
      {/* Mobile Drawer Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* ========================================== */}
      {/* FIXED SIDEBAR (~260px) */}
      {/* ========================================== */}
      <aside
        className={`fixed top-0 bottom-0 left-0 w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 z-50 flex flex-col justify-between transition-transform duration-300 lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {/* Logo + Tagline */}
          <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800">
            <div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-[#06B6D4] to-teal-500 flex items-center justify-center text-white shadow-xs">
                  <div className="relative flex items-center justify-center">
                    <Shield className="w-5 h-5" />
                    <Plus className="w-2.5 h-2.5 absolute text-white" />
                  </div>
                </div>
                <span className="font-extrabold text-base tracking-tight text-slate-900 dark:text-white">
                  MediTwin Skin
                </span>
              </div>
              <p className="text-[10px] text-[#06B6D4] dark:text-cyan-400 font-bold uppercase tracking-wider mt-1">
                Your Digital Skin Health Partner
              </p>
            </div>
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden text-slate-400 hover:text-slate-600"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Profile Card */}
          <div className="bg-cyan-50/60 dark:bg-slate-800/60 border border-cyan-100 dark:border-slate-700/60 p-3 rounded-2xl flex items-center gap-3">
            <div className="relative">
              <img
                src={patientProfile?.avatarUrl || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80'}
                alt={patientProfile?.name || 'Patient'}
                className="w-10 h-10 rounded-xl object-cover border border-cyan-200 dark:border-cyan-800"
              />
              <span className="w-3 h-3 bg-emerald-500 border-2 border-white dark:border-slate-900 rounded-full absolute -bottom-0.5 -right-0.5" />
            </div>
            <div className="overflow-hidden">
              <h4 className="text-xs font-bold text-slate-900 dark:text-white truncate">
                {patientProfile?.name || 'Suresh Kumar'}
              </h4>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 font-mono truncate">
                ID: {patientProfile?.id || 'PAT-KAR-1092'}
              </p>
              <span className="inline-block mt-0.5 text-[9px] bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 px-1.5 py-0.2 rounded font-bold uppercase">
                Active Twin
              </span>
            </div>
          </div>

          {/* Nav List */}
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = selectedNav === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-all ${
                    isActive
                      ? 'bg-cyan-50 dark:bg-slate-800 text-[#06B6D4] dark:text-cyan-400 border-l-4 border-[#06B6D4]'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`w-4 h-4 ${isActive ? 'text-[#06B6D4]' : 'text-slate-400'}`} />
                    <span>{item.label}</span>
                  </div>
                  {item.badge && (
                    <span className="px-1.5 py-0.5 text-[10px] bg-cyan-500 text-white font-bold rounded-full">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer: Language Selector + Logout */}
        <div className="p-4 border-t border-slate-100 dark:border-slate-800 space-y-2 bg-slate-50/50 dark:bg-slate-900/50">
          {/* Language Selector */}
          <div className="relative">
            <button
              onClick={() => setShowLangMenu(!showLangMenu)}
              className="w-full flex items-center justify-between px-3 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50"
            >
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-[#06B6D4]" />
                <span>{i18n.language === 'kn' ? 'ಕನ್ನಡ (Kannada)' : 'English (en)'}</span>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>

            {showLangMenu && (
              <div className="absolute bottom-12 left-0 right-0 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow-lg p-1 z-50 text-xs">
                <button
                  onClick={() => changeLanguage('en')}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200"
                >
                  <span>English (EN)</span>
                  {i18n.language === 'en' && <Check className="w-3.5 h-3.5 text-cyan-600" />}
                </button>
                <button
                  onClick={() => changeLanguage('kn')}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200"
                >
                  <span>ಕನ್ನಡ (Kannada)</span>
                  {i18n.language === 'kn' && <Check className="w-3.5 h-3.5 text-cyan-600" />}
                </button>
              </div>
            )}
          </div>

          {/* Logout Button */}
          <button
            onClick={() => logout()}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-bold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* ========================================== */}
      {/* MAIN CONTENT AREA */}
      {/* ========================================== */}
      <div className="flex-1 lg:ml-64 flex flex-col min-w-0">
        
        {/* Top Navigation Header */}
        <header className="sticky top-0 z-30 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white">
                Welcome back, {firstName}! 👋
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Here's your health overview & Digital Twin healing trajectory
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Dark Mode Toggle */}
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
              title="Toggle Theme"
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-600" />}
            </button>

            {/* Notification Bell */}
            <div className="relative">
              <button className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
                <Bell className="w-4 h-4" />
                <span className="w-2 h-2 bg-cyan-500 rounded-full absolute top-1.5 right-1.5 ring-2 ring-white dark:ring-slate-900" />
              </button>
            </div>

            {/* Profile Dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <img
                  src={patientProfile?.avatarUrl || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80'}
                  alt="Avatar"
                  className="w-8 h-8 rounded-lg object-cover"
                />
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200 hidden sm:inline">
                  {patientProfile?.name || 'Suresh K.'}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {showProfileMenu && (
                <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xl p-2 z-50 text-xs">
                  <div className="p-2 border-b border-slate-100 dark:border-slate-800 mb-1">
                    <p className="font-bold text-slate-900 dark:text-white">{patientProfile?.name || 'Suresh Kumar'}</p>
                    <p className="text-[10px] text-slate-400">{patientProfile?.email || 'patient.suresh@gmail.com'}</p>
                  </div>
                  <button
                    onClick={() => {
                      logout();
                      setShowProfileMenu(false);
                    }}
                    className="w-full text-left px-3 py-2 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-xl font-semibold flex items-center gap-2"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Sign Out</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
};
