import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Stethoscope, User, Languages, LogOut, Activity, ShieldAlert } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../context/AuthContext';

export const Navbar: React.FC = () => {
  const { t, i18n } = useTranslation();
  const { role, doctorProfile, patientProfile, logout, setDemoUser } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const toggleLanguage = () => {
    const nextLang = i18n.language === 'en' ? 'kn' : 'en';
    i18n.changeLanguage(nextLang);
  };

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-40 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-gradient-to-br from-[#2563EB] to-[#06B6D4] rounded-lg flex items-center justify-center text-white font-bold text-lg shadow-sm group-hover:scale-105 transition-transform">
            <span>M</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#2563EB] to-[#14B8A6]">
              MediTwin<span className="font-light text-slate-800 dark:text-slate-200"> Skin</span>
            </span>
            <span className="hidden sm:inline-block ml-1 text-[10px] uppercase tracking-wider font-bold text-[#2563EB] bg-blue-50 dark:bg-blue-950/80 px-2 py-0.5 rounded-full border border-blue-100 dark:border-blue-800">
              Digital Twin AI
            </span>
          </div>
        </Link>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300">
          <a href="/#home" className="hover:text-blue-600 dark:hover:text-cyan-400 transition-colors">
            {t('nav.home')}
          </a>
          <a href="/#features" className="hover:text-blue-600 dark:hover:text-cyan-400 transition-colors">
            {t('nav.features')}
          </a>
          <a href="/#workflow" className="hover:text-blue-600 dark:hover:text-cyan-400 transition-colors">
            {t('nav.workflow')}
          </a>
          <a href="/#about" className="hover:text-blue-600 dark:hover:text-cyan-400 transition-colors">
            {t('nav.about')}
          </a>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          
          {/* Language Switcher Button */}
          <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-lg text-xs font-medium">
            <button
              onClick={toggleLanguage}
              className={`px-3 py-1 rounded-md transition-all ${
                i18n.language === 'en'
                  ? 'bg-white dark:bg-slate-900 shadow-xs text-[#2563EB] font-bold'
                  : 'text-slate-500 hover:text-slate-700 dark:text-slate-400'
              }`}
            >
              English
            </button>
            <button
              onClick={toggleLanguage}
              className={`px-3 py-1 rounded-md transition-all ${
                i18n.language === 'kn'
                  ? 'bg-white dark:bg-slate-900 shadow-xs text-[#2563EB] font-bold'
                  : 'text-slate-500 hover:text-slate-700 dark:text-slate-400'
              }`}
            >
              ಕನ್ನಡ (KN)
            </button>
          </div>

          {/* Role Status or Auth CTAs */}
          {role ? (
            <div className="flex items-center gap-2">
              <Link
                to={role === 'doctor' ? '/doctor' : role === 'patient' ? '/patient' : '/admin'}
                className="flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-xl bg-blue-50 dark:bg-blue-950/80 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 hover:bg-blue-100 transition-colors"
              >
                {role === 'doctor' ? (
                  <>
                    <Stethoscope className="w-3.5 h-3.5 text-[#2563EB]" />
                    <span>{doctorProfile?.name || 'Doctor Portal'}</span>
                  </>
                ) : role === 'patient' ? (
                  <>
                    <User className="w-3.5 h-3.5 text-[#06B6D4]" />
                    <span>{patientProfile?.name || 'Patient Portal'}</span>
                  </>
                ) : (
                  <>
                    <ShieldAlert className="w-3.5 h-3.5 text-indigo-600" />
                    <span>Admin Panel</span>
                  </>
                )}
              </Link>

              <button
                onClick={handleLogout}
                className="p-1.5 text-slate-500 hover:text-red-600 dark:text-slate-400 dark:hover:text-red-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
                title={t('nav.logout')}
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                to="/auth?role=doctor"
                className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-xl bg-[#2563EB] hover:bg-blue-700 text-white shadow-xs transition-colors"
              >
                <Stethoscope className="w-3.5 h-3.5" />
                <span>{t('nav.doctorLogin')}</span>
              </Link>

              <Link
                to="/auth?role=patient"
                className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 transition-colors"
              >
                <User className="w-3.5 h-3.5 text-[#06B6D4]" />
                <span>{t('nav.patientLogin')}</span>
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
