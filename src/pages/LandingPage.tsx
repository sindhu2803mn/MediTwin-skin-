import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Stethoscope,
  User,
  Activity,
  Layers,
  Sparkles,
  Users,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  FileCheck2,
  Calendar,
  Eye,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../context/AuthContext';
import { BeforeAfterSlider } from '../components/common/BeforeAfterSlider';

export const LandingPage: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { setDemoUser } = useAuth();

  const handleDoctorLogin = () => {
    setDemoUser('doctor');
    navigate('/doctor');
  };

  const handlePatientLogin = () => {
    setDemoUser('patient');
    navigate('/patient');
  };

  return (
    <div className="space-y-16 py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      
      {/* Hero Section */}
      <section id="home" className="relative rounded-3xl bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white p-8 sm:p-12 overflow-hidden border border-slate-800 shadow-xl">
        <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 rounded-full bg-cyan-500/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -mb-12 -ml-12 w-96 h-96 rounded-full bg-blue-500/10 blur-3xl pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          <div className="lg:col-span-7 space-y-6">
            
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500/20 to-teal-500/20 text-cyan-300 text-xs font-semibold px-3.5 py-1.5 rounded-full border border-cyan-500/30">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span>{t('hero.badge')}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
              {t('hero.title')}
            </h1>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl">
              {t('hero.description')}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={handleDoctorLogin}
                className="flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold text-sm shadow-lg shadow-blue-500/20 hover:scale-102 transition-all cursor-pointer"
              >
                <Stethoscope className="w-5 h-5" />
                <span>{t('hero.doctorCta')}</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </button>

              <button
                onClick={handlePatientLogin}
                className="flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-100 font-bold text-sm border border-slate-700 transition-all cursor-pointer"
              >
                <User className="w-5 h-5 text-cyan-400" />
                <span>{t('hero.patientCta')}</span>
              </button>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-800/80 text-xs text-slate-400">
              <div>
                <p className="text-base font-bold text-cyan-300">Day 1 → 30</p>
                <p>{t('hero.stat1')}</p>
              </div>
              <div>
                <p className="text-base font-bold text-teal-300">Multi-Modal</p>
                <p>{t('hero.stat2')}</p>
              </div>
              <div>
                <p className="text-base font-bold text-blue-300">EN + ಕನ್ನಡ</p>
                <p>{t('hero.stat3')}</p>
              </div>
            </div>
          </div>

          {/* Interactive Before & After Digital Twin Preview */}
          <div className="lg:col-span-5 bg-slate-800/90 rounded-2xl p-4 border border-slate-700/80 shadow-2xl space-y-3">
            <div className="flex items-center justify-between text-xs text-slate-300 pb-1">
              <span className="font-bold flex items-center gap-1.5 text-cyan-300">
                <Activity className="w-4 h-4" /> Live Digital Twin Progression Preview
              </span>
              <span className="text-[10px] bg-cyan-950 text-cyan-300 px-2 py-0.5 rounded border border-cyan-800">
                Eczema Morphological Twin
              </span>
            </div>

            <BeforeAfterSlider
              beforeImage="https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=600&q=80"
              afterImage="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=600&q=80"
              beforeLabel="Day 1 (Initial)"
              afterLabel="Day 14 (68% Healed)"
            />
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            {t('features.title')}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Engineered for dermatologists and patients with continuous data modeling and explainable AI.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xs hover:shadow-md transition-shadow space-y-3">
            <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-cyan-400 flex items-center justify-center">
              <Layers className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 dark:text-white text-base">
              {t('features.feat1Title')}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              {t('features.feat1Desc')}
            </p>
          </div>

          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xs hover:shadow-md transition-shadow space-y-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-100 dark:bg-cyan-950 text-cyan-600 dark:text-cyan-400 flex items-center justify-center">
              <Sparkles className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 dark:text-white text-base">
              {t('features.feat2Title')}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              {t('features.feat2Desc')}
            </p>
          </div>

          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xs hover:shadow-md transition-shadow space-y-3">
            <div className="w-10 h-10 rounded-xl bg-teal-100 dark:bg-teal-950 text-teal-600 dark:text-teal-400 flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 dark:text-white text-base">
              {t('features.feat3Title')}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              {t('features.feat3Desc')}
            </p>
          </div>

          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xs hover:shadow-md transition-shadow space-y-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 dark:text-white text-base">
              {t('features.feat4Title')}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              {t('features.feat4Desc')}
            </p>
          </div>
        </div>
      </section>

      {/* Clinical Workflow Diagram */}
      <section id="workflow" className="bg-slate-50 dark:bg-slate-900/60 rounded-3xl p-8 border border-slate-200 dark:border-slate-800 space-y-8">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            {t('workflow.title')}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            End-to-end loop connecting patient image capture to dermatologist action.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
          
          <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-2 shadow-2xs">
            <div className="w-8 h-8 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center text-xs">
              1
            </div>
            <h4 className="font-bold text-slate-900 dark:text-white text-sm">
              {t('workflow.step1Title')}
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {t('workflow.step1Desc')}
            </p>
          </div>

          <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-2 shadow-2xs">
            <div className="w-8 h-8 rounded-full bg-cyan-600 text-white font-bold flex items-center justify-center text-xs">
              2
            </div>
            <h4 className="font-bold text-slate-900 dark:text-white text-sm">
              {t('workflow.step2Title')}
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {t('workflow.step2Desc')}
            </p>
          </div>

          <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-2 shadow-2xs">
            <div className="w-8 h-8 rounded-full bg-teal-600 text-white font-bold flex items-center justify-center text-xs">
              3
            </div>
            <h4 className="font-bold text-slate-900 dark:text-white text-sm">
              {t('workflow.step3Title')}
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {t('workflow.step3Desc')}
            </p>
          </div>

          <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-2 shadow-2xs">
            <div className="w-8 h-8 rounded-full bg-indigo-600 text-white font-bold flex items-center justify-center text-xs">
              4
            </div>
            <h4 className="font-bold text-slate-900 dark:text-white text-sm">
              {t('workflow.step4Title')}
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {t('workflow.step4Desc')}
            </p>
          </div>
        </div>
      </section>

      {/* About MEDHA MEDITHON Section */}
      <section id="about" className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4">
        <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <FileCheck2 className="w-5 h-5 text-blue-600 dark:text-cyan-400" />
          About MEDHA MEDITHON 2026 Prototype
        </h3>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
          MediTwin Skin addresses healthcare accessibility gaps by providing dermatologists with a digital twin representation of skin diseases. Rather than treating each visit as an isolated snapshot, our system constructs a longitudinal timeline mapping lesion boundary regression, color changes, and surface texturing.
        </p>
      </section>

    </div>
  );
};
