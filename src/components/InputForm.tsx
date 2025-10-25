import { useState } from 'react';
import { Zap, MapPin, Calendar, Gauge } from 'lucide-react';
import { EarthquakeInput } from '../lib/types';
import { presetEarthquakes } from '../data/presets';

interface InputFormProps {
  onAnalyze: (input: EarthquakeInput) => void;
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.magnitude || !formData.depth) return;

    const input: EarthquakeInput = {
      magnitude: parseFloat(formData.magnitude),
      depth: parseFloat(formData.depth),
      latitude: formData.latitude ? parseFloat(formData.latitude) : undefined,
      longitude: formData.longitude ? parseFloat(formData.longitude) : undefined,
      dateTime: formData.dateTime,
      eventName: formData.eventName || undefined
    };

    onAnalyze(input);
  };

  const loadPreset = (preset: typeof presetEarthquakes[0]) => {
    setFormData({
      magnitude: preset.magnitude.toString(),
      depth: preset.depth.toString(),
      latitude: preset.latitude?.toString() || '',
      longitude: preset.longitude?.toString() || '',
      dateTime: preset.dateTime || new Date().toISOString().slice(0, 16),
      eventName: preset.eventName || ''
    });
    
    onAnalyze(preset);
  };

  return (
    <div className="bg-[#111927] rounded-2xl border border-cyan-500/20 shadow-[0_0_20px_rgba(0,255,255,0.15)] p-6">
      <h2 className="text-2xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
        Earthquake Analysis
      </h2>

      {/* Preset Selector */}
      <div className="mb-6">
        <h3 className="text-sm text-gray-400 mb-3 uppercase">Quick Select Preset Event</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {presetEarthquakes.map((preset, idx) => (
            <button
              key={idx}
              onClick={() => loadPreset(preset)}
              className="p-3 bg-[#0d1117] border border-cyan-500/20 rounded-lg hover:border-cyan-500/50 hover:shadow-[0_0_15px_rgba(0,255,255,0.2)] transition-all text-left"
            >
              <div className="font-semibold text-cyan-400">{preset.eventName}</div>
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
              className="w-full px-4 py-2 bg-[#0d1117] border border-cyan-500/20 rounded-lg focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 text-gray-100"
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
              className="w-full px-4 py-2 bg-[#0d1117] border border-cyan-500/20 rounded-lg focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 text-gray-100"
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
              className="w-full px-4 py-2 bg-[#0d1117] border border-cyan-500/20 rounded-lg focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 text-gray-100"
              placeholder="Optional"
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
              className="w-full px-4 py-2 bg-[#0d1117] border border-cyan-500/20 rounded-lg focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 text-gray-100"
              placeholder="Optional"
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
              className="w-full px-4 py-2 bg-[#0d1117] border border-cyan-500/20 rounded-lg focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 text-gray-100"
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
              className="w-full px-4 py-2 bg-[#0d1117] border border-cyan-500/20 rounded-lg focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 text-gray-100"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full py-3 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg font-semibold hover:from-cyan-600 hover:to-blue-600 transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(0,255,255,0.3)]"
        >
          <Zap className="w-5 h-5" />
          Run Analysis
        </button>
      </form>
    </div>
  );
}
