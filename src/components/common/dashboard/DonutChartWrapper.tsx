import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { AlertTriangle } from 'lucide-react';

export interface DonutDataItem {
  name: string;
  value: number;
  color: string;
}

interface DonutChartWrapperProps {
  title: string;
  subtitle?: string;
  data: DonutDataItem[];
  centerLabel?: string;
  centerValue?: string | number;
  criticalCount?: number;
}

export const DonutChartWrapper: React.FC<DonutChartWrapperProps> = ({
  title,
  subtitle,
  data,
  centerLabel = 'Total Scans',
  centerValue,
  criticalCount = 0,
}) => {
  const total = data.reduce((acc, curr) => acc + curr.value, 0);
  const displayTotal = centerValue !== undefined ? centerValue : total;

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col justify-between space-y-4">
      <div>
        <h3 className="text-base font-bold text-slate-900 dark:text-white">{title}</h3>
        {subtitle && <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{subtitle}</p>}
      </div>

      <div className="relative h-48 w-full flex items-center justify-center">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={55}
              outerRadius={75}
              paddingAngle={4}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: '#0F172A',
                borderRadius: '12px',
                border: 'none',
                color: '#FFF',
                fontSize: '12px',
              }}
            />
          </PieChart>
        </ResponsiveContainer>

        {/* Donut Center Display */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center">
          <span className="text-2xl font-black text-slate-900 dark:text-white">{displayTotal}</span>
          <span className="text-[10px] uppercase tracking-wider font-bold text-slate-400">{centerLabel}</span>
        </div>
      </div>

      {/* Legend with Counts and Percentages */}
      <div className="grid grid-cols-2 gap-2 text-xs border-t border-slate-100 dark:border-slate-800 pt-3">
        {data.map((item) => {
          const pct = total > 0 ? Math.round((item.value / total) * 100) : 0;
          return (
            <div key={item.name} className="flex items-center justify-between p-1.5 rounded-lg bg-slate-50 dark:bg-slate-800/50">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                <span className="text-slate-700 dark:text-slate-300 font-semibold text-[11px]">{item.name}</span>
              </div>
              <span className="font-mono text-slate-500 dark:text-slate-400 text-[11px]">
                {item.value} ({pct}%)
              </span>
            </div>
          );
        })}
      </div>

      {/* Critical Alert Banner */}
      {criticalCount > 0 && (
        <div className="p-3 bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-900 rounded-2xl flex items-center gap-2.5 text-xs text-rose-800 dark:text-rose-200 font-medium">
          <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
          <span>
            <strong className="font-bold">{criticalCount} critical case(s)</strong> require your immediate clinical attention.
          </span>
        </div>
      )}
    </div>
  );
};
