interface ChartPlaceholderProps {
  title: string;
  subtitle?: string;
}

export default function ChartPlaceholder({ title, subtitle }: ChartPlaceholderProps) {
  return (
    <div className="bg-[#111927] rounded-2xl border border-cyan-500/20 shadow-[0_0_20px_rgba(0,255,255,0.15)] p-6">
      <h3 className="text-xl font-bold mb-2 text-cyan-400">{title}</h3>
      {subtitle && <p className="text-sm text-gray-400 mb-4">{subtitle}</p>}
      <div className="relative h-64 bg-[#0d1117] rounded-lg border-2 border-dashed border-cyan-500/30 flex items-center justify-center">
        <p className="text-sm text-gray-500">Chart Placeholder: {title}</p>
      </div>
    </div>
  );
}
