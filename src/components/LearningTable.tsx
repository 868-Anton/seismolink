import { TrendingUp, Calendar, Activity } from 'lucide-react';
import { LearningEntry } from '../types';

const mockLearningData: LearningEntry[] = [
  {
    date: '2024-01-15',
    event: 'Haiti 2010',
    improvement: 'Improved Omori decay parameter',
    accuracy: 5
  },
  {
    date: '2024-02-10',
    event: 'Japan 2011',
    improvement: 'Enhanced directional prediction',
    accuracy: 3
  },
  {
    date: '2024-03-20',
    event: 'Turkey-Syria 2023',
    improvement: 'Optimized risk radius calculation',
    accuracy: 4
  }
];

export default function LearningTable() {
  return (
    <div className="bg-[#111927] rounded-2xl border border-cyan-500/20 shadow-[0_0_20px_rgba(0,255,255,0.15)] p-6">
      <div className="flex items-center gap-3 mb-6">
        <TrendingUp className="w-6 h-6 text-cyan-400" />
        <h2 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
          AI Learning Progress
        </h2>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-cyan-500/20">
              <th className="text-left py-3 px-4 text-sm text-gray-400 uppercase">Date</th>
              <th className="text-left py-3 px-4 text-sm text-gray-400 uppercase">Event</th>
              <th className="text-left py-3 px-4 text-sm text-gray-400 uppercase">Improvement</th>
              <th className="text-left py-3 px-4 text-sm text-gray-400 uppercase">Accuracy</th>
            </tr>
          </thead>
          <tbody>
            {mockLearningData.map((entry, index) => (
              <tr key={index} className="border-b border-cyan-500/10 hover:bg-cyan-500/5 transition-colors">
                <td className="py-3 px-4">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-cyan-400" />
                    <span className="text-gray-300">{entry.date}</span>
                  </div>
                </td>
                <td className="py-3 px-4 text-gray-300 font-semibold">{entry.event}</td>
                <td className="py-3 px-4 text-gray-400 text-sm">{entry.improvement}</td>
                <td className="py-3 px-4">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-green-500" />
                    <span className="text-green-400 font-semibold">+{entry.accuracy}%</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-6 p-4 bg-[#0d1117] rounded-lg border border-cyan-500/20">
        <div className="flex items-center gap-3 mb-2">
          <Activity className="w-5 h-5 text-cyan-400" />
          <h3 className="font-semibold text-cyan-400">Current Model Status</h3>
        </div>
        <p className="text-sm text-gray-400">
          The Seismolink AI continuously improves its predictions by learning from historical earthquake data. 
          Each analyzed event enhances the model's accuracy in forecasting aftershock patterns, risk zones, and probability estimates.
        </p>
      </div>
    </div>
  );
}
