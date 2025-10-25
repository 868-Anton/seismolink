import { useState } from 'react';
import { Zap, MapPin, Calendar, Gauge, Loader } from 'lucide-react';
import { EarthquakeData } from '../types';
import { presetEarthquakes, presetResults } from '../data/presets';

interface InputFormProps {
  onAnalyze: (data: EarthquakeData, results: any) => void;
}

export default function InputForm({ onAnalyze }: InputFormProps) {
  const [formData, setFormData] = useState({
    magnitude: '',
    depth: '',
    latitude: '',
    longitude: '',
    dateTime: new Date().toISOString().slice(0, 16),
    eventName: ''
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.magnitude || !formData.depth) return;

    setLoading(true);

    const data: EarthquakeData = {
      id: Date.now().toString(),
      name: formData.eventName || `Custom Event ${new Date().toLocaleDateString()}`,
      magnitude: parseFloat(formData.magnitude),
      depth: parseFloat(formData.depth),
      latitude: parseFloat(formData.latitude) || 0,
      longitude: parseFloat(formData.longitude) || 0,
      dateTime: formData.dateTime,
      energy: 0
    };

    // Simulate API delay
    setTimeout(() => {
      const results = {
        energy: Math.pow(10, 1.5 * data.magnitude + 4.8),
        riskRadius: Math.round(Math.pow(10, 0.5 * data.magnitude) * (data.depth < 20 ? 1.2 : 1.0)),
        probability7Days: Math.min(50, 10 + data.magnitude * 4),
        probability14Days: Math.min(40, 8 + data.magnitude * 3),
        probability30Days: Math.min(25, 5 + data.magnitude * 2),
        directionalCone: { angle: 30, direction: 'Northwest' },
        aftershockForecasts: [
          { day: 1, count: Math.floor(100 * Math.pow(data.magnitude, 1.5)), avgMagnitude: 5.1, intensityLevel: 'High' },
          { day: 3, count: Math.floor(50 * Math.pow(data.magnitude, 1.3)), avgMagnitude: 4.8, intensityLevel: 'Declining' },
          { day: 5, count: Math.floor(25 * Math.pow(data.magnitude, 1.2)), avgMagnitude: 4.3, intensityLevel: 'Moderate' },
          { day: 7, count: Math.floor(12 * Math.pow(data.magnitude, 1.1)), avgMagnitude: 3.9, intensityLevel: 'Low' },
          { day: 10, count: Math.floor(6 * Math.pow(data.magnitude, 1.0)), avgMagnitude: 3.5, intensityLevel: 'Minimal' }
        ],
        aiSummary: `Analyzing ${data.name} Earthquake (M${data.magnitude}, Depth ${data.depth} km). Estimated energy: ${Math.pow(10, 1.5 * data.magnitude + 4.8).toExponential(2)} J.`
      };
      
      onAnalyze(data, results);
      setLoading(false);
    }, 1500);
  };

  const loadPreset = (presetId: string) => {
    const preset = presetEarthquakes.find(p => p.id === presetId);
    if (!preset) return;
    
    setFormData({
      magnitude: preset.magnitude.toString(),
      depth: preset.depth.toString(),
      latitude: preset.latitude.toString(),
      longitude: preset.longitude.toString(),
      dateTime: preset.dateTime,
      eventName: preset.name
    });
    
    onAnalyze(preset, presetResults[presetId]);
  };

  return (
    <div className="bg-[#111927] rounded-2xl border border-cyan-500/20 shadow-[0_0_20px_rgba(0,255,255,0.15)] p-6">
      <h2 className="text-2xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
        Earthquake Input
      </h2>

      <div className="mb-6">
        <h3 className="text-sm text-gray-400 mb-3 uppercase">Preset Earthquakes</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {presetEarthquakes.map((preset) => (
            <button
              key={preset.id}
              onClick={() => loadPreset(preset.id)}
              className="p-3 bg-[#0d1117] border border-cyan-500/20 rounded-lg hover:border-cyan-500/50 transition-all text-left"
            >
              <div className="font-semibold text-cyan-400">{preset.name}</div>
              <div className="text-sm text-gray-400">M{preset.magnitude} • {preset.depth}km</div>
            </button>
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="flex items-center gap-2 text-sm text-gray-400 mb-2">
              <Gauge className="w-4 h-4 text-cyan-400" />
              Magnitude (M)
            </label>
            <input
              type="number"
              step="0.1"
              min="0"
              max="10"
              value={formData.magnitude}
              onChange={(e) => setFormData({ ...formData, magnitude: e.target.value })}
              className="w-full px-4 py-2 bg-[#0d1117] border border-cyan-500/20 rounded-lg focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
              required
            />
          </div>

          <div>
            <label className="flex items-center gap-2 text-sm text-gray-400 mb-2">
              <Zap className="w-4 h-4 text-cyan-400" />
              Depth (km)
            </label>
            <input
              type="number"
              step="0.1"
              min="0"
              value={formData.depth}
              onChange={(e) => setFormData({ ...formData, depth: e.target.value })}
              className="w-full px-4 py-2 bg-[#0d1117] border border-cyan-500/20 rounded-lg focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
              required
            />
          </div>

          <div>
            <label className="flex items-center gap-2 text-sm text-gray-400 mb-2">
              <MapPin className="w-4 h-4 text-cyan-400" />
              Latitude
            </label>
            <input
              type="number"
              step="0.001"
              value={formData.latitude}
              onChange={(e) => setFormData({ ...formData, latitude: e.target.value })}
              className="w-full px-4 py-2 bg-[#0d1117] border border-cyan-500/20 rounded-lg focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
            />
          </div>

          <div>
            <label className="flex items-center gap-2 text-sm text-gray-400 mb-2">
              <MapPin className="w-4 h-4 text-cyan-400" />
              Longitude
            </label>
            <input
              type="number"
              step="0.001"
              value={formData.longitude}
              onChange={(e) => setFormData({ ...formData, longitude: e.target.value })}
              className="w-full px-4 py-2 bg-[#0d1117] border border-cyan-500/20 rounded-lg focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
            />
          </div>

          <div>
            <label className="flex items-center gap-2 text-sm text-gray-400 mb-2">
              <Calendar className="w-4 h-4 text-cyan-400" />
              Date & Time
            </label>
            <input
              type="datetime-local"
              value={formData.dateTime}
              onChange={(e) => setFormData({ ...formData, dateTime: e.target.value })}
              className="w-full px-4 py-2 bg-[#0d1117] border border-cyan-500/20 rounded-lg focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
            />
          </div>

          <div>
            <label className="flex items-center gap-2 text-sm text-gray-400 mb-2">
              Event Name
            </label>
            <input
              type="text"
              value={formData.eventName}
              onChange={(e) => setFormData({ ...formData, eventName: e.target.value })}
              placeholder="Optional"
              className="w-full px-4 py-2 bg-[#0d1117] border border-cyan-500/20 rounded-lg focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg font-semibold hover:from-cyan-600 hover:to-blue-600 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <Loader className="w-5 h-5 animate-spin" />
              Analyzing...
            </>
          ) : (
            <>
              <Zap className="w-5 h-5" />
              Analyze Earthquake
            </>
          )}
        </button>
      </form>
    </div>
  );
}
