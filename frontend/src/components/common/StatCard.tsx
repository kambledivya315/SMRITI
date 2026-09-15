import React from 'react';

export interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon?: React.ReactNode;
  trend?: string;
  trendType?: 'positive' | 'neutral' | 'attention';
  className?: string;
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  subtitle,
  icon,
  trend,
  trendType = 'positive',
  className = '',
}) => {
  const trendColors = {
    positive: 'text-emerald-700 bg-emerald-50 border-emerald-200',
    neutral: 'text-slate-700 bg-slate-50 border-slate-200',
    attention: 'text-amber-800 bg-amber-50 border-amber-200',
  };

  return (
    <div className={`bg-white rounded-2xl p-6 border border-slate-200 shadow-xs hover:shadow-md transition-all ${className}`}>
      <div className="flex items-start justify-between mb-3">
        <span className="text-base md:text-lg font-medium text-slate-600 tracking-wide">{title}</span>
        {icon && <div className="p-3 bg-sky-50 text-sky-700 rounded-xl text-xl">{icon}</div>}
      </div>
      <div className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-1">{value}</div>
      {subtitle && <p className="text-sm md:text-base text-slate-500">{subtitle}</p>}
      {trend && (
        <div className="mt-3">
          <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs md:text-sm font-semibold border ${trendColors[trendType]}`}>
            {trend}
          </span>
        </div>
      )}
    </div>
  );
};
