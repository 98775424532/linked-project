import { type ReactNode } from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface DashboardCardProps {
  title: string;
  value: string | number;
  icon: ReactNode;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  className?: string;
}

export default function DashboardCard({ title, value, icon, trend, className }: DashboardCardProps) {
  return (
    <div className={cn("rounded-xl bg-white p-6 shadow-sm border border-gray-100", className)}>
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-gray-500">{title}</p>
        <div className="text-gray-400">
          {icon}
        </div>
      </div>
      <div className="mt-4 flex items-baseline gap-4">
        <p className="text-3xl font-semibold text-gray-900">{value}</p>
        {trend && (
          <p
            className={cn(
              "text-sm font-medium",
              trend.isPositive ? "text-green-600" : "text-red-600"
            )}
          >
            {trend.isPositive ? '+' : '-'}{Math.abs(trend.value)}%
          </p>
        )}
      </div>
    </div>
  );
}
