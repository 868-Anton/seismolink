import { TrendingDown, BarChart3 } from 'lucide-react';

interface ChartPlaceholderProps {
  title: string;
  type: 'line' | 'bar';
}

export default function ChartPlaceholder({ title, type }: ChartPlaceholderProps) {
  return (
    <div className="bg-[#111927] rounded-2xl border border-cyan-500/20 shadow-[0_0_20px_rgba(0,255,255,0.15)] p-6">
      <h3 className="text-xl font-bold mb-4 text-cyan-400">{title}</h3>
      <div className="relative h-64 bg-[#0d1117] rounded-lg border border-cyan-500/20 flex items-center justify-center">
        {type === 'line' ? (
          <TrendingDown className="w-16 h-16 text-cyan-500/30" />
        ) : (
          <BarChart3 className="w-16 h-16 text-cyan-500/30" />
        )}
        <div className="absolute inset-0 flex items-center justify-center">
          <p className="text-sm text-gray-500">Chart visualization placeholder</p>
        </div>
      </div>
    </div>
  );
}
