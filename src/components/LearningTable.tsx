import { presetEarthquakes } from '../data/presets';
import { calculateConfidence } from '../lib/calculations';

export default function LearningTable() {
  const demoRows = [
    {
      event: presetEarthquakes[0].eventName,
      mag: presetEarthquakes[0].magnitude,
      depth: presetEarthquakes[0].depth,
      energy: '2.0×10¹⁵ J',
      aftershocks: 45,
      direction: 'Northwest',
      riskRadius: 140,
      confidence: calculateConfidence(presetEarthquakes[0].magnitude, 7),
      progress: '+5%'
    },
    {
      event: presetEarthquakes[1].eventName,
      mag: presetEarthquakes[1].magnitude,
      depth: presetEarthquakes[1].depth,
      energy: '1.9×10¹⁸ J',
      aftershocks: 300,
      direction: 'East',
      riskRadius: 450,
      confidence: calculateConfidence(presetEarthquakes[1].magnitude, 7),
      progress: '+3%'
    },
    {
      event: presetEarthquakes[2].eventName,
      mag: presetEarthquakes[2].magnitude,
      depth: presetEarthquakes[2].depth,
      energy: '7.1×10¹⁶ J',
      aftershocks: 70,
      direction: 'Northeast',
      riskRadius: 180,
      confidence: calculateConfidence(presetEarthquakes[2].magnitude, 7),
      progress: '+4%'
    }
  ];

  return (
    <div className="bg-[#111927] rounded-2xl border border-cyan-500/20 shadow-[0_0_20px_rgba(0,255,255,0.15)] p-6">
      <h2 className="text-2xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
        AI Learning Progress
      </h2>
      
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-cyan-500/20">
              <th className="text-left py-3 px-4 text-gray-400 uppercase">Event</th>
              <th className="text-left py-3 px-4 text-gray-400 uppercase">Mag</th>
              <th className="text-left py-3 px-4 text-gray-400 uppercase">Depth</th>
              <th className="text-left py-3 px-4 text-gray-400 uppercase">Energy</th>
              <th className="text-left py-3 px-4 text-gray-400 uppercase">Pred AS (Day1)</th>
              <th className="text-left py-3 px-4 text-gray-400 uppercase">Direction</th>
              <th className="text-left py-3 px-4 text-gray-400 uppercase">Risk Radius</th>
              <th className="text-left py-3 px-4 text-gray-400 uppercase">AI Confidence</th>
              <th className="text-left py-3 px-4 text-gray-400 uppercase">Learning</th>
            </tr>
          </thead>
          <tbody>
            {demoRows.map((row, idx) => (
              <tr key={idx} className="border-b border-cyan-500/10 hover:bg-cyan-500/5 transition-colors">
                <td className="py-3 px-4 text-cyan-400 font-semibold">{row.event}</td>
                <td className="py-3 px-4 text-gray-300">M{row.mag}</td>
                <td className="py-3 px-4 text-gray-300">{row.depth}km</td>
                <td className="py-3 px-4 text-gray-300">{row.energy}</td>
                <td className="py-3 px-4 text-gray-300">{row.aftershocks}</td>
                <td className="py-3 px-4 text-gray-300">{row.direction}</td>
                <td className="py-3 px-4 text-gray-300">{row.riskRadius}km</td>
                <td className="py-3 px-4 text-gray-300">{row.confidence}%</td>
                <td className="py-3 px-4">
                  <span className="px-2 py-1 bg-green-500/20 text-green-400 rounded text-xs font-semibold">
                    {row.progress}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-6 p-4 bg-[#0d1117] rounded-lg border border-cyan-500/20">
        <p className="text-sm text-gray-400">
          <strong className="text-cyan-400">Learning Progress:</strong> Seismolink improved prediction accuracy by +5%, +3%, and +4% 
          after analyzing each historical event. The AI model continuously refines its parameters based on observed data patterns.
        </p>
      </div>
    </div>
  );
}

function calculateConfidence(magnitude: number, days: number): number {
  const baseConfidence = magnitude * 4;
  const timeDecay = days / 7;
  const confidence = Math.min(50, baseConfidence - (timeDecay * 5));
  return Math.max(5, Math.round(confidence));
}
