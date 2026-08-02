import React, { useState } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { Calendar, TrendingUp, CheckCircle, AlertCircle, Stethoscope } from 'lucide-react';
import { Visit } from '../../types';
import { formatDate } from '../../lib/utils';

interface DigitalTwinTimelineProps {
  visits: Visit[];
  patientName?: string;
  affectedArea?: string;
}

export const DigitalTwinTimeline: React.FC<DigitalTwinTimelineProps> = ({
  visits,
  patientName = 'Patient',
  affectedArea = 'Affected Area',
}) => {
  const [selectedVisitId, setSelectedVisitId] = useState<string | null>(
    visits.length > 0 ? visits[visits.length - 1].id : null
  );

  // Format data for Recharts curve
  const chartData = visits.map((v) => ({
    dayLabel: `Day ${v.dayNumber}`,
    healing: v.healingPercentage,
    date: formatDate(v.visitDate),
    visitId: v.id,
  }));

  const selectedVisit = visits.find((v) => v.id === selectedVisitId) || visits[visits.length - 1];

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-sm space-y-6">
      
      {/* Title & Stats Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#14B8A6] animate-pulse" />
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
              Digital Twin Timeline & Progression
            </h3>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {patientName} • {affectedArea} (Day 1 → Day 30 Progression)
          </p>
        </div>

        {visits.length > 0 && (
          <div className="flex items-center gap-3">
            <button
              onClick={() => alert('Exporting Digital Twin Longitudinal Report (PDF)...')}
              className="text-[10px] font-bold text-[#2563EB] hover:underline uppercase tracking-wider"
            >
              Export Report
            </button>
            <div className="flex items-center gap-2 bg-blue-50 dark:bg-blue-950/80 px-3 py-1.5 rounded-xl border border-blue-100 dark:border-blue-800">
              <TrendingUp className="w-4 h-4 text-[#2563EB]" />
              <div className="text-xs">
                <span className="text-slate-500 dark:text-slate-400">Healing: </span>
                <span className="font-bold text-[#2563EB]">
                  {visits[visits.length - 1].healingPercentage}%
                </span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Recharts Healing Percentage Progression Chart */}
      <div className="space-y-2">
        <h4 className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
          Healing Trajectory (%)
        </h4>
        <div className="h-44 w-full pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="healingGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0d9488" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#0d9488" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis dataKey="dayLabel" tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} />
              <YAxis domain={[0, 100]} tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} />
              <Tooltip
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const data = payload[0].payload;
                    return (
                      <div className="bg-slate-900 text-white text-xs p-2.5 rounded-xl shadow-lg border border-slate-700">
                        <p className="font-bold text-teal-300">{data.dayLabel}</p>
                        <p className="text-slate-300">Date: {data.date}</p>
                        <p className="text-emerald-400 font-semibold">Healing: {data.healing}%</p>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Area
                type="monotone"
                dataKey="healing"
                stroke="#0d9488"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#healingGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Horizontal Timeline Milestone Cards */}
      <div className="space-y-3">
        <h4 className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
          Visit Milestones & Dermoscopic Captures
        </h4>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {visits.map((v) => {
            const isSelected = selectedVisit?.id === v.id;
            return (
              <button
                key={v.id}
                onClick={() => setSelectedVisitId(v.id)}
                className={`flex flex-col text-left p-3 rounded-xl border transition-all relative overflow-hidden ${
                  isSelected
                    ? 'border-blue-600 dark:border-cyan-400 bg-blue-50/60 dark:bg-blue-950/40 ring-2 ring-blue-500/20'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-bold mb-2">
                  <span className={isSelected ? 'text-blue-700 dark:text-cyan-300' : 'text-slate-700 dark:text-slate-300'}>
                    Day {v.dayNumber}
                  </span>
                  <span className="text-[10px] bg-teal-100 dark:bg-teal-900/80 text-teal-800 dark:text-teal-200 px-1.5 py-0.5 rounded-full font-medium">
                    {v.healingPercentage}%
                  </span>
                </div>

                <div className="w-full h-20 rounded-lg overflow-hidden bg-slate-200 dark:bg-slate-700 mb-2 border border-slate-200 dark:border-slate-700">
                  <img
                    src={v.imageUrl}
                    alt={`Day ${v.dayNumber}`}
                    className="w-full h-full object-cover"
                  />
                </div>

                <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1">
                  {v.notes}
                </p>
                <span className="text-[10px] text-slate-400 mt-1 flex items-center gap-1">
                  <Calendar className="w-3 h-3" /> {formatDate(v.visitDate)}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Visit Details Card */}
      {selectedVisit && (
        <div className="bg-slate-50 dark:bg-slate-800/80 rounded-xl p-4 border border-slate-200 dark:border-slate-700 space-y-3 text-xs">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-700 pb-2">
            <span className="font-bold text-slate-800 dark:text-slate-200 text-sm flex items-center gap-2">
              <Stethoscope className="w-4 h-4 text-blue-600 dark:text-cyan-400" />
              Day {selectedVisit.dayNumber} Clinical Record
            </span>
            <span className="text-slate-500">{formatDate(selectedVisit.visitDate)}</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-slate-500 font-semibold mb-1">Clinician Note:</p>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed bg-white dark:bg-slate-900 p-2.5 rounded-lg border border-slate-200 dark:border-slate-700">
                {selectedVisit.notes}
              </p>
            </div>

            {selectedVisit.prediction && (
              <div className="bg-blue-50/70 dark:bg-slate-900 p-2.5 rounded-lg border border-blue-200 dark:border-slate-700 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-blue-900 dark:text-blue-300">
                    AI Assessment (Simulated)
                  </span>
                  <span className="text-[10px] bg-amber-100 text-amber-800 px-1.5 py-0.5 rounded font-semibold">
                    Mock
                  </span>
                </div>
                <p className="font-semibold text-slate-800 dark:text-slate-200">
                  {selectedVisit.prediction.disease} ({selectedVisit.prediction.confidenceScore}% confidence)
                </p>
                <div className="flex gap-2 text-[10px]">
                  <span className="bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-2 py-0.5 rounded">
                    Severity: {selectedVisit.prediction.severity}
                  </span>
                  <span className="bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-2 py-0.5 rounded">
                    Urgency: {selectedVisit.prediction.urgencyLevel}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
