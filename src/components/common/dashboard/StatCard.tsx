import React from 'react';
import { LucideIcon } from 'lucide-react';
import { Sparkline } from './Sparkline';

export interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  linkText?: string;
  onLinkClick?: () => void;
  icon?: LucideIcon;
  sparklineData?: number[];
  theme?: 'green' | 'blue' | 'purple' | 'amber' | 'red';
  badgeText?: string;
  badgeType?: 'danger' | 'warning' | 'success' | 'info';
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  subtitle,
  linkText,
  onLinkClick,
  icon: Icon,
  sparklineData,
  theme = 'blue',
  badgeText,
  badgeType = 'info',
}) => {
  const getThemeStyles = () => {
    switch (theme) {
      case 'green':
        return {
          iconBg: 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400',
          sparkColor: '#10B981',
          valueColor: 'text-emerald-600 dark:text-emerald-400',
        };
      case 'purple':
        return {
          iconBg: 'bg-purple-100 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400',
          sparkColor: '#8B5CF6',
          valueColor: 'text-purple-600 dark:text-purple-400',
        };
      case 'amber':
        return {
          iconBg: 'bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400',
          sparkColor: '#F59E0B',
          valueColor: 'text-amber-600 dark:text-amber-400',
        };
      case 'red':
        return {
          iconBg: 'bg-rose-100 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400',
          sparkColor: '#EF4444',
          valueColor: 'text-rose-600 dark:text-rose-400',
        };
      case 'blue':
      default:
        return {
          iconBg: 'bg-blue-100 dark:bg-blue-950/60 text-[#2563EB] dark:text-blue-400',
          sparkColor: '#2563EB',
          valueColor: 'text-[#2563EB] dark:text-blue-400',
        };
    }
  };

  const getBadgeStyle = () => {
    switch (badgeType) {
      case 'danger':
        return 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300';
      case 'warning':
        return 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300';
      case 'success':
        return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300';
      default:
        return 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300';
    }
  };

  const styles = getThemeStyles();

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col justify-between hover:border-slate-300 transition-all">
      <div className="flex items-start justify-between gap-2">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {title}
          </span>
          <div className="flex items-baseline gap-2 mt-1">
            <span className={`text-2xl sm:text-3xl font-extrabold ${styles.valueColor}`}>
              {value}
            </span>
            {badgeText && (
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${getBadgeStyle()}`}>
                {badgeText}
              </span>
            )}
          </div>
        </div>

        {Icon && (
          <div className={`p-2.5 rounded-2xl shrink-0 ${styles.iconBg}`}>
            <Icon className="w-5 h-5" />
          </div>
        )}
      </div>

      <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
        {subtitle && (
          <span className="text-slate-500 dark:text-slate-400 text-[11px]">
            {subtitle}
          </span>
        )}

        {sparklineData && (
          <div className="ml-auto">
            <Sparkline data={sparklineData} color={styles.sparkColor} />
          </div>
        )}

        {linkText && (
          <button
            type="button"
            onClick={onLinkClick}
            className="text-[11px] font-bold text-[#2563EB] dark:text-cyan-400 hover:underline ml-auto"
          >
            {linkText}
          </button>
        )}
      </div>
    </div>
  );
};
