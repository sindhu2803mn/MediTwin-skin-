import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../context/AuthContext';
import {
  Shield,
  Plus,
  LayoutDashboard,
  Users,
  Calendar,
  Sparkles,
  Activity,
  BarChart3,
  FileSpreadsheet,
  MessageSquare,
  Bell,
  BookOpen,
  Settings,
  Globe,
  LogOut,
  Search,
  ChevronDown,
  Menu,
  X,
  Sun,
  Moon,
  Check,
  CheckCircle2,
} from 'lucide-react';

interface DoctorLayoutProps {
  children: React.ReactNode;
  activeNav?: string;
  onNavSelect?: (navId: string) => void;
}

export const DoctorLayout: React.FC<DoctorLayoutProps> = ({
  children,
  activeNav = 'dashboard',
  onNavSelect,
}) => {
  const { i18n } = useTranslation();
  const { doctorProfile, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedNav, setSelectedNav] = useState(activeNav);
  const [showLangMenu, setShowLangMenu] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [currentDateString, setCurrentDateString] = useState('');

  useEffect(() => {
    const now = new Date();
    const options: Intl.DateTimeFormatOptions = {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    };
    setCurrentDateString(now.toLocaleDateString('en-US', options));
  }, []);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle('dark');
  };

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'patients', label: 'Patients', icon: Users },
    { id: 'appointments', label: 'Appointments', icon: Calendar },
    { id: 'image-analysis', label: 'Image Analysis', icon: Sparkles, aiBadge: true },
    { id: 'digital-twin', label: 'Digital Twin', icon: Activity },
    { id: 'reports', label: 'Reports & Analytics', icon: BarChart3 },
    { id: 'prescriptions', label: 'Prescriptions', icon: FileSpreadsheet },
    { id: 'messages', label: 'Messages', icon: MessageSquare, badge: 4 },
    { id: 'notifications', label: 'Notifications', icon: Bell, badge: 8 },
    { id: 'library', label: 'Medical Library', icon: BookOpen },
    { id: 'settings', label: 'Settings', icon: Settings },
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

  const doctorLastName = doctorProfile?.name?.split(' ').pop() || 'Sharma';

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
                <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-[#2563EB] to-blue-700 flex items-center justify-center text-white shadow-xs">
                  <div className="relative flex items-center justify-center">
                    <Shield className="w-5 h-5" />
                    <Plus className="w-2.5 h-2.5 absolute text-white" />
                  </div>
                </div>
                <span className="font-extrabold text-base tracking-tight text-slate-900 dark:text-white">
                  MediTwin Skin
                </span>
              </div>
              <p className="text-[10px] text-[#2563EB] dark:text-blue-400 font-bold uppercase tracking-wider mt-1">
                Doctor Portal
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
          <div className="bg-blue-50/60 dark:bg-slate-800/60 border border-blue-100 dark:border-slate-700/60 p-3 rounded-2xl flex items-center gap-3">
            <div className="relative">
              <img
                src={doctorProfile?.avatarUrl || 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=150&q=80'}
                alt={doctorProfile?.name || 'Doctor'}
                className="w-10 h-10 rounded-xl object-cover border border-blue-200 dark:border-blue-800"
              />
              <span className="w-3 h-3 bg-emerald-500 border-2 border-white dark:border-slate-900 rounded-full absolute -bottom-0.5 -right-0.5" />
            </div>
            <div className="overflow-hidden">
              <div className="flex items-center gap-1">
                <h4 className="text-xs font-bold text-slate-900 dark:text-white truncate">
                  {doctorProfile?.name || 'Dr. Rajesh Sharma'}
                </h4>
                <CheckCircle2 className="w-3 h-3 text-[#2563EB] shrink-0" />
              </div>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                {doctorProfile?.specialty || 'Dermatology & Digital Twins'}
              </p>
              <span className="text-[9px] text-blue-700 dark:text-blue-300 font-mono font-semibold block truncate">
                {doctorProfile?.hospitalId || 'HOSP-KAR-8821'}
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
                      ? 'bg-blue-50 dark:bg-slate-800 text-[#2563EB] dark:text-blue-400 border-l-4 border-[#2563EB]'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`w-4 h-4 ${isActive ? 'text-[#2563EB]' : 'text-slate-400'}`} />
                    <span>{item.label}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {item.aiBadge && (
                      <span className="px-1.5 py-0.5 text-[9px] bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-extrabold rounded-md shadow-xs uppercase">
                        AI
                      </span>
                    )}
                    {item.badge && (
                      <span className="px-1.5 py-0.5 text-[10px] bg-[#2563EB] text-white font-bold rounded-full">
                        {item.badge}
                      </span>
                    )}
                  </div>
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
                <Globe className="w-4 h-4 text-[#2563EB]" />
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
                  {i18n.language === 'en' && <Check className="w-3.5 h-3.5 text-blue-600" />}
                </button>
                <button
                  onClick={() => changeLanguage('kn')}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200"
                >
                  <span>ಕನ್ನಡ (Kannada)</span>
                  {i18n.language === 'kn' && <Check className="w-3.5 h-3.5 text-blue-600" />}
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
                Welcome back, Dr. {doctorLastName} 👋
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Here's what's happening with your skin patients today.
              </p>
            </div>
          </div>

          {/* Command Palette Search + Date + Header Controls */}
          <div className="flex items-center gap-3">
            
            {/* Command Palette Search Input (Ctrl+K) */}
            <div className="hidden md:flex items-center relative w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3" />
              <input
                type="text"
                placeholder="Search patient or MRN..."
                className="w-full pl-9 pr-12 py-1.5 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-[#2563EB]"
              />
              <kbd className="absolute right-2.5 px-1.5 py-0.5 text-[10px] font-mono text-slate-400 bg-slate-200 dark:bg-slate-700 rounded border border-slate-300 dark:border-slate-600">
                Ctrl K
              </kbd>
            </div>

            {/* Live Date String */}
            <div className="hidden xl:block text-xs font-semibold text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800/60 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700">
              {currentDateString || 'Friday, 16 May 2025'}
            </div>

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
                <span className="w-2 h-2 bg-[#2563EB] rounded-full absolute top-1.5 right-1.5 ring-2 ring-white dark:ring-slate-900" />
              </button>
            </div>

            {/* Profile Dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <img
                  src={doctorProfile?.avatarUrl || 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=150&q=80'}
                  alt="Doctor Avatar"
                  className="w-8 h-8 rounded-lg object-cover"
                />
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200 hidden sm:inline">
                  {doctorProfile?.name || 'Dr. Sharma'}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {showProfileMenu && (
                <div className="absolute right-0 mt-2 w-52 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xl p-2 z-50 text-xs">
                  <div className="p-2 border-b border-slate-100 dark:border-slate-800 mb-1">
                    <p className="font-bold text-slate-900 dark:text-white">{doctorProfile?.name || 'Dr. Rajesh Sharma'}</p>
                    <p className="text-[10px] text-slate-400">{doctorProfile?.email || 'dr.sharma@meditwin.org'}</p>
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
