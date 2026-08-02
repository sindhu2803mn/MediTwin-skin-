import React from 'react';
import { Activity, ShieldCheck, HeartPulse } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export const Footer: React.FC = () => {
  const { t } = useTranslation();

  return (
    <footer className="bg-slate-900 border-t border-slate-800 text-white py-4 px-6 sm:px-8 text-xs">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse shrink-0"></div>
          <p className="text-[10px] font-medium tracking-wide uppercase text-slate-300">
            AI-assisted clinical decision support — not a diagnostic device. All findings require clinician review.
          </p>
        </div>
        <p className="text-[10px] text-slate-400 font-mono">SYS_VER: 0.9.1-BETA // CLINICAL_MODE_ON</p>
      </div>
    </footer>
  );
};
