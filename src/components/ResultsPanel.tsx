import { Bot, TrendingUp, AlertCircle, Target } from 'lucide-react';
import StatCard from './StatCard';
import { PredictionResults, EarthquakeData } from '../types';

interface ResultsPanelProps {
  data: EarthquakeData;
  results: PredictionResults;
}

export default function ResultsPanel({ data, results }: ResultsPanelProps) {
  return (
    <div className="space-y-6">
      {/* AI Summary */}
      <div className="bg-[#111927] rounded-2xl border border-cyan-500/20 shadow-[0_0_20px_rgba(0,255,255,0.15)] p-6">
        <div className="flex items-center gap-3 mb-4">
          <Bot className="w-6 h-6 text-cyan-400" />
          <h2 className="text-xl font-bold text-cyan-400">AI Analysis Summary</h2>
        </div>
        <p className="text-gray-300 leading-relaxed">{results.aiSummary}</p>
      </div>

      {/* Key Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Energy Released"
          value={results.energy.toExponential(2) + ' J'}
          icon={<Target className="w-5 h-5" />}
          gradient="red"
        />
        <StatCard
          title="Risk Radius"
          value={results.riskRadius + ' km'}
          icon={<AlertCircle className="w-5 h-5" />}
          gradient="orange"
        />
        <StatCard
          title="7-Day Probability"
          value={results.probability7Days + '%'}
          icon={<TrendingUp className="w-5 h-5" />}
          gradient="cyan"
        />
        <StatCard
          title="Direction"
          value={results.directionalCone.direction}
          icon={<Target className="w-5 h-5" />}
          gradient="blue"
        />
      </div>

      {/* Aftershock Forecasts */}
      <div className="bg-[#111927] rounded-2xl border border-cyan-500/20 shadow-[0_0_20px_rgba(0,255,255,0.15)] p-6">
        <h2 className="text-2xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
          Aftershock Forecast
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-cyan-500/20">
                <th className="text-left py-3 px-4 text-sm text-gray-400 uppercase">Day</th>
                <th className="text-left py-3 px-4 text-sm text-gray-400 uppercase">Count</th>
                <th className="text-left py-3 px-4 text-sm text-gray-400 uppercase">Avg Magnitude</th>
                <th className="text-left py-3 px-4 text-sm text-gray-400 uppercase">Intensity</th>
              </tr>
            </thead>
            <tbody>
              {results.aftershockForecasts.map((forecast) => (
                <tr key={forecast.day} className="border-b border-cyan-500/10 hover:bg-cyan-500/5 transition-colors">
                  <td className="py-3 px-4 text-cyan-400 font-semibold">Day {forecast.day}</td>
                  <td className="py-3 px-4 text-gray-300">{forecast.count}</td>
                  <td className="py-3 px-4 text-gray-300">M{forecast.avgMagnitude.toFixed(1)}</td>
                  <td className="py-3 px-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      forecast.intensityLevel.toLowerCase().includes('intense') || forecast.intensityLevel.toLowerCase().includes('high')
                        ? 'bg-red-500/20 text-red-400'
                        : forecast.intensityLevel.toLowerCase().includes('moderate')
                        ? 'bg-orange-500/20 text-orange-400'
                        : 'bg-green-500/20 text-green-400'
                    }`}>
                      {forecast.intensityLevel}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Probability Timeline */}
      <div className="bg-[#111927] rounded-2xl border border-cyan-500/20 shadow-[0_0_20px_rgba(0,255,255,0.15)] p-6">
        <h2 className="text-2xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
          Large Aftershock Probabilities
        </h2>
        <div className="space-y-4">
          {[
            { label: '7 Days', value: results.probability7Days, color: 'from-red-500 to-orange-500' },
            { label: '14 Days', value: results.probability14Days, color: 'from-orange-500 to-amber-500' },
            { label: '30 Days', value: results.probability30Days, color: 'from-yellow-500 to-green-500' }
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
    </div>
  );
}
