import { Target, AlertCircle, TrendingUp, Shield } from 'lucide-react';
import { AnalysisResult } from '../lib/types';
import StatCard from './StatCard';

interface ResultsPanelProps {
  result: AnalysisResult | null;
}

export default function ResultsPanel({ result }: ResultsPanelProps) {
  if (!result) {
    return (
      <div className="bg-[#111927] rounded-2xl border border-cyan-500/20 shadow-[0_0_20px_rgba(0,255,255,0.15)] p-12 text-center">
        <Target className="w-16 h-16 text-cyan-500/30 mx-auto mb-4" />
        <p className="text-gray-400 text-lg">Run an analysis to see results.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* AI Summary */}
      <div className="bg-[#111927] rounded-2xl border border-cyan-500/20 shadow-[0_0_20px_rgba(0,255,255,0.15)] p-6">
        <h2 className="text-xl font-bold mb-4 text-cyan-400">AI Analysis Summary</h2>
        <p className="text-gray-300 leading-relaxed">{result.summary}</p>
      </div>

      {/* Key Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <StatCard
          title="Energy Released"
          value={result.energyJoules}
          icon={<Target className="w-5 h-5" />}
        />
        <StatCard
          title="Risk Radius"
          value={result.riskRadiusKm + " km"}
          icon={<AlertCircle className="w-5 h-5" />}
        />
        <StatCard
          title="Directional Trend"
          value={result.directionText.split('.')[0].replace('Likely direction: ', '')}
          note={result.directionText.split('.')[1]}
        />
        <StatCard
          title="7-Day Probability"
          value={result.aiConfidence7d + "%"}
          icon={<TrendingUp className="w-5 h-5" />}
        />
      </div>

      {/* Aftershock Forecast Table */}
      <div className="bg-[#111927] rounded-2xl border border-cyan-500/20 shadow-[0_0_20px_rgba(0,255,255,0.15)] p-6">
        <h3 className="text-lg font-bold mb-4 text-cyan-400">Predicted Aftershock Forecast</h3>
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="p-4 bg-[#0d1117] rounded-lg border border-cyan-500/20">
            <div className="text-sm text-gray-400 mb-1">Day 1</div>
            <div className="text-2xl font-bold text-red-400">{result.aftershockForecast[0]?.count || 0}</div>
            <div className="text-xs text-gray-500">aftershocks predicted</div>
          </div>
          <div className="p-4 bg-[#0d1117] rounded-lg border border-cyan-500/20">
            <div className="text-sm text-gray-400 mb-1">Day 10</div>
            <div className="text-2xl font-bold text-green-400">{result.aftershockForecast[4]?.count || 0}</div>
            <div className="text-xs text-gray-500">aftershocks predicted</div>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-cyan-500/20">
                <th className="text-left py-3 px-4 text-gray-400 uppercase">Day</th>
                <th className="text-left py-3 px-4 text-gray-400 uppercase">Predicted Count</th>
                <th className="text-left py-3 px-4 text-gray-400 uppercase">Avg Magnitude</th>
                <th className="text-left py-3 px-4 text-gray-400 uppercase">Intensity</th>
              </tr>
            </thead>
            <tbody>
              {result.aftershockForecast.map((point) => (
                <tr key={point.day} className="border-b border-cyan-500/10 hover:bg-cyan-500/5 transition-colors">
                  <td className="py-3 px-4 text-cyan-400 font-semibold">Day {point.day}</td>
                  <td className="py-3 px-4 text-gray-300">{point.count}</td>
                  <td className="py-3 px-4 text-gray-300">M{point.avgMagnitude.toFixed(1)}</td>
                  <td className="py-3 px-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      point.intensityLevel.toLowerCase().includes('intense') || point.intensityLevel.toLowerCase().includes('high')
                        ? 'bg-red-500/20 text-red-400'
                        : point.intensityLevel.toLowerCase().includes('moderate')
                        ? 'bg-orange-500/20 text-orange-400'
                        : 'bg-green-500/20 text-green-400'
                    }`}>
                      {point.intensityLevel}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* AI Probability Forecast */}
      <div className="bg-[#111927] rounded-2xl border border-cyan-500/20 shadow-[0_0_20px_rgba(0,255,255,0.15)] p-6">
        <h3 className="text-lg font-bold mb-4 text-cyan-400">AI Probability Forecast: Major Aftershock</h3>
        <div className="space-y-4">
          {[
            { label: '7 Days', value: result.aiConfidence7d, color: 'from-red-500 to-orange-500' },
            { label: '14 Days', value: result.aiConfidence14d, color: 'from-orange-500 to-yellow-500' },
            { label: '30 Days', value: result.aiConfidence30d, color: 'from-yellow-500 to-green-500' }
          ].map((item) => (
            <div key={item.label}>
              <div className="flex justify-between mb-2">
                <span className="text-sm text-gray-400">{item.label}</span>
                <span className="text-sm font-semibold text-cyan-400">{item.value}%</span>
              </div>
              <div className="h-3 bg-[#0d1117] rounded-full overflow-hidden">
                <div
                  className={`h-full bg-gradient-to-r ${item.color} rounded-full transition-all duration-1000`}
                  style={{ width: `${item.value}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Educational Disclaimer */}
      <div className="bg-[#111927] rounded-2xl border border-orange-500/20 shadow-[0_0_20px_rgba(255,152,0,0.15)] p-6">
        <div className="flex items-center gap-3 mb-2">
          <Shield className="w-5 h-5 text-orange-400" />
          <h4 className="font-semibold text-orange-400">Educational Disclaimer</h4>
        </div>
        <p className="text-sm text-gray-400">
          Seismolink is an educational simulator. Not for real emergency response.
        </p>
      </div>
    </div>
  );
}
