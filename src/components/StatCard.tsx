import { ReactNode } from 'react';

interface StatCardProps {
  title: string;
  value: string | number;
  icon?: ReactNode;
  gradient?: 'cyan' | 'blue' | 'green' | 'orange' | 'red';
}

export default function StatCard({ title, value, icon, gradient = 'cyan' }: StatCardProps) {
  const gradientClasses = {
    cyan: 'from-cyan-500 to-blue-500',
    blue: 'from-blue-500 to-indigo-500',
    green: 'from-green-500 to-emerald-500',
    orange: 'from-orange-500 to-amber-500',
    red: 'from-red-500 to-rose-500'
  };

  return (
    <div className="bg-[#111927] rounded-2xl border border-cyan-500/20 shadow-[0_0_20px_rgba(0,255,255,0.15)] p-6 hover:shadow-[0_0_30px_rgba(0,255,255,0.25)] transition-all">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-sm text-gray-400 uppercase tracking-wide">{title}</h3>
        {icon && <div className="text-cyan-400">{icon}</div>}
      </div>
      <p className={`text-3xl font-bold bg-gradient-to-r ${gradientClasses[gradient]} bg-clip-text text-transparent`}>
        {value}
      </p>
    </div>
  );
}
