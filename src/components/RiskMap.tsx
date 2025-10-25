import { MapPin, Navigation, AlertCircle } from 'lucide-react';
import { AnalysisResult } from '../lib/types';

interface RiskMapProps {
  result: AnalysisResult | null;
}

export default function RiskMap({ result }: RiskMapProps) {
  if (!result) {
    return (
      <div className="bg-[#111927] rounded-2xl border border-cyan-500/20 shadow-[0_0_20px_rgba(0,255,255,0.15)] p-12 text-center">
        <MapPin className="w-16 h-16 text-cyan-500/30 mx-auto mb-4" />
        <p className="text-gray-400">Run an analysis to see risk zone map.</p>
      </div>
    );
  }

  return (
    <div className="bg-[#111927] rounded-2xl border border-cyan-500/20 shadow-[0_0_20px_rgba(0,255,255,0.15)] p-6">
      <h2 className="text-2xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
        Risk Zone Map
      </h2>
      
      <div className="relative h-96 bg-[#0d1117] rounded-xl overflow-hidden border border-cyan-500/20 mb-6">
        {/* Background Grid */}
        <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(6, 182, 212, 0.1)" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>

        {/* Risk Zones */}
        <svg className="absolute inset-0 w-full h-full">
          {/* Low Risk Zone */}
          <circle cx="50%" cy="50%" r="35%" fill="rgba(34, 197, 94, 0.1)" stroke="rgba(34, 197, 94, 0.4)" strokeWidth="2" />
          <text x="50%" y="60%" fill="#22c55e" fontSize="14" textAnchor="middle" fontWeight="bold">Low Risk</text>
          
          {/* Moderate Risk Zone */}
          <circle cx="50%" cy="50%" r="25%" fill="rgba(249, 115, 22, 0.1)" stroke="rgba(249, 115, 22, 0.4)" strokeWidth="2" />
          <text x="50%" y="45%" fill="#f97316" fontSize="14" textAnchor="middle" fontWeight="bold">Moderate Risk</text>
          
          {/* High Risk Zone */}
          <circle cx="50%" cy="50%" r="15%" fill="rgba(239, 68, 68, 0.1)" stroke="rgba(239, 68, 68, 0.5)" strokeWidth="2" />
          <text x="50%" y="35%" fill="#ef4444" fontSize="14" textAnchor="middle" fontWeight="bold">High Risk</text>

          {/* Directional Sector */}
          <g transform="translate(50%, 50%)">
            <path
              d={`M 0 0 L ${-35} ${-120} A 240 240 0 0 1 ${35} ${-120} Z`}
              fill="rgba(6, 182, 212, 0.15)"
              stroke="rgba(6, 182, 212, 0.5)"
              strokeWidth="2"
            />
            <line x1="0" y1="0" x2="0" y2="-120" stroke="#06b6d4" strokeWidth="2" strokeDasharray="5,5" />
            <text x="0" y="-140" fill="#06b6d4" fontSize="12" textAnchor="middle" fontWeight="bold">
              Directional probability sector
            </text>
          </g>

          {/* Epicenter */}
          <g transform="translate(50%, 50%)">
            <circle cx="0" cy="0" r="8" fill="#ef4444" stroke="#fff" strokeWidth="2">
              <animate attributeName="r" from="8" to="16" dur="2s" repeatCount="indefinite" />
            </circle>
            <circle cx="0" cy="0" r="8" fill="#ef4444" stroke="#fff" strokeWidth="2" opacity="0.5">
              <animate attributeName="opacity" from="0.5" to="0" dur="2s" repeatCount="indefinite" />
              <animate attributeName="r" from="8" to="30" dur="2s" repeatCount="indefinite" />
            </circle>
          </g>
        </svg>

        {/* Legend */}
        <div className="absolute bottom-4 left-4 bg-[#0d1117]/90 border border-cyan-500/20 rounded-lg p-3 space-y-2">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-red-500" />
            <span className="text-sm text-gray-300">Epicenter</span>
          </div>
          <div className="flex items-center gap-2">
            <Navigation className="w-4 h-4 text-cyan-500" />
            <span className="text-sm text-gray-300">Directional Sector</span>
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="grid grid-cols-3 gap-4">
        <div className="text-center p-3 bg-red-500/10 border border-red-500/20 rounded-lg">
          <AlertCircle className="w-6 h-6 text-red-500 mx-auto mb-2" />
          <div className="text-lg font-bold text-red-500">High Risk</div>
          <div className="text-xs text-gray-400">0-50 km</div>
        </div>
        <div className="text-center p-3 bg-orange-500/10 border border-orange-500/20 rounded-lg">
          <AlertCircle className="w-6 h-6 text-orange-500 mx-auto mb-2" />
          <div className="text-lg font-bold text-orange-500">Moderate</div>
          <div className="text-xs text-gray-400">50-150 km</div>
        </div>
        <div className="text-center p-3 bg-green-500/10 border border-green-500/20 rounded-lg">
          <AlertCircle className="w-6 h-6 text-green-500 mx-auto mb-2" />
          <div className="text-lg font-bold text-green-500">Low Risk</div>
          <div className="text-xs text-gray-400">150+ km</div>
        </div>
      </div>
    </div>
  );
}
