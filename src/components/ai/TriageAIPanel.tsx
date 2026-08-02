import React from 'react';
import { ShieldAlert, Sparkles, AlertCircle, Info, CheckCircle2 } from 'lucide-react';
import { AIPrediction } from '../../types';
import { useTranslation } from 'react-i18next';

interface TriageAIPanelProps {
  prediction: AIPrediction | null;
  loading?: boolean;
}

export const TriageAIPanel: React.FC<TriageAIPanelProps> = ({ prediction, loading }) => {
  const { t } = useTranslation();

  if (loading) {
    return (
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm text-center space-y-4 animate-pulse">
        <div className="w-12 h-12 rounded-2xl bg-cyan-100 dark:bg-cyan-950 flex items-center justify-center mx-auto text-cyan-600">
          <Sparkles className="w-6 h-6 animate-spin" />
        </div>
        <div>
          <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">
            Running TriageCare AI Feature Extraction...
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Analyzing dermoscopic morphology, border regularity, and surface scaliness.
          </p>
        </div>
      </div>
    );
  }

  if (!prediction) {
    return (
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm text-center space-y-2">
        <Info className="w-8 h-8 text-slate-400 mx-auto" />
        <p className="text-xs text-slate-500 dark:text-slate-400">
          No image selected for AI triage. Upload or select a clinical capture to run simulation.
        </p>
      </div>
    );
  }

  const getSeverityBadge = (sev: string) => {
    switch (sev) {
      case 'Severe':
      case 'High':
        return 'bg-red-100 dark:bg-red-950/80 text-red-800 dark:text-red-300 border-red-300';
      case 'Moderate':
        return 'bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-amber-300 border-amber-300';
      default:
        return 'bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 border-emerald-300';
    }
  };

  const getUrgencyBadge = (urg: string) => {
    switch (urg) {
      case 'Immediate':
        return 'bg-rose-100 dark:bg-rose-950 text-rose-800 dark:text-rose-300 border-rose-300';
      case 'Soon':
        return 'bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 border-amber-300';
      default:
        return 'bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300 border-blue-300';
    }
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-6">
      
      {/* Header with AI Badge */}
      <div className="flex justify-between items-center pb-2 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-2 text-[#2563EB]">
          <Sparkles className="w-5 h-5" />
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">TriageCare AI Analysis</h2>
        </div>
        <span className="text-[10px] bg-blue-50 text-[#2563EB] px-2 py-1 rounded-full font-bold uppercase tracking-wider border border-blue-100">
          Mock Engine v1.0
        </span>
      </div>

      {/* Primary Predicted Condition */}
      <div className="space-y-4">
        <div className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-100 dark:border-slate-800">
          <p className="text-xs text-slate-500 uppercase font-bold mb-1">Predicted Condition</p>
          <h4 className="text-2xl font-bold text-slate-900 dark:text-white">{prediction.disease}</h4>
          
          <div className="flex items-center gap-2 mt-3">
            <div className="flex-1 h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
              <div className="h-full bg-[#14B8A6] rounded-full transition-all duration-500" style={{ width: `${prediction.confidenceScore}%` }}></div>
            </div>
            <span className="text-xs font-bold text-[#14B8A6]">{prediction.confidenceScore}% Confidence</span>
          </div>
        </div>

        {/* Severity & Urgency */}
        <div className="grid grid-cols-2 gap-4">
          <div className="p-3 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl">
            <p className="text-[10px] text-slate-500 uppercase font-bold mb-1">Severity</p>
            <p className={`text-sm font-bold ${prediction.severity === 'Severe' || prediction.severity === 'High' ? 'text-red-600' : 'text-orange-600'}`}>
              {prediction.severity}
            </p>
          </div>
          <div className="p-3 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl">
            <p className="text-[10px] text-slate-500 uppercase font-bold mb-1">Urgency</p>
            <p className={`text-sm font-bold ${prediction.urgencyLevel === 'Immediate' ? 'text-red-600' : 'text-amber-600'}`}>
              {prediction.urgencyLevel}
            </p>
          </div>
        </div>

        {/* Explainability Factors */}
        <div className="p-4 bg-blue-50/50 dark:bg-blue-950/30 rounded-xl border border-blue-100 dark:border-blue-900/50">
          <p className="text-xs font-bold text-[#2563EB] dark:text-blue-300 mb-2">{t('ai.explainability')}</p>
          <ul className="text-xs text-blue-900 dark:text-blue-200 space-y-1.5">
            {prediction.explainability.map((item, idx) => (
              <li key={idx} className="flex items-center gap-2">
                • {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Differential Diagnoses */}
      {prediction.differentialDiagnoses.length > 0 && (
        <div className="space-y-1.5">
          <h5 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
            {t('ai.differentials')}
          </h5>
          <div className="grid grid-cols-2 gap-2 text-xs">
            {prediction.differentialDiagnoses.map((diff, i) => (
              <div key={i} className="bg-slate-50 dark:bg-slate-800 p-2.5 rounded-lg flex justify-between items-center text-slate-700 dark:text-slate-300 border border-slate-100 dark:border-slate-700">
                <span className="font-medium truncate">{diff.condition}</span>
                <span className="font-bold text-[#2563EB]">{diff.probability}%</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Clinical Disclaimer Note */}
      <div className="flex items-center gap-2 text-[11px] text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40 p-2.5 rounded-xl border border-amber-200 dark:border-amber-900">
        <ShieldAlert className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
        <span>All findings generated by TriageCare AI are mock simulation metrics requiring mandatory clinician evaluation.</span>
      </div>
    </div>
  );
};
