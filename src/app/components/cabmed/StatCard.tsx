import { ReactNode } from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: ReactNode;
  iconColor: string;
  trend?: {
    value: string;
    isPositive: boolean;
  };
}

export function StatCard({ title, value, icon, iconColor, trend }: StatCardProps) {
  return (
    <div className="bg-white rounded-lg p-6 shadow-[0_2px_8px_rgba(0,0,0,0.08)] border border-[--border]">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm text-[--cabmed-text-secondary] mb-2">{title}</p>
          <p className="text-3xl font-semibold text-[--cabmed-text-primary]">{value}</p>
          {trend && (
            <div className="flex items-center gap-1 mt-2">
              {trend.isPositive ? (
                <TrendingUp size={14} className="text-[--cabmed-success]" />
              ) : (
                <TrendingDown size={14} className="text-[--cabmed-error]" />
              )}
              <span
                className={`text-xs ${
                  trend.isPositive ? 'text-[--cabmed-success]' : 'text-[--cabmed-error]'
                }`}
              >
                {trend.value}
              </span>
            </div>
          )}
        </div>
        <div
          className="w-12 h-12 rounded-lg flex items-center justify-center"
          style={{ backgroundColor: iconColor + '15' }}
        >
          <div style={{ color: iconColor }}>{icon}</div>
        </div>
      </div>
    </div>
  );
}
