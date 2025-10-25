import { MapPin, Navigation } from 'lucide-react';
import { EarthquakeData, PredictionResults } from '../types';

interface RiskMapProps {
  data: EarthquakeData;
  results: PredictionResults;
}

export default function RiskMap({ data, results }: RiskMapProps) {
  return (
    <div className="bg-[#111927] rounded-2xl border border-cyan-500/20 shadow-[0_0_20px_rgba(0,255,255,0.15)] p-6">
      <h2 className="text-2xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
        Risk Zone Map
      </h2>
      
      <div className="relative h-96 bg-[#0d1117] rounded-xl overflow-hidden border border-cyan-500/20">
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
          {/* High Risk Zone */}
          <circle
            cx="50%"
            cy="50%"
            r="25%"
            fill="rgba(239, 68, 68, 0.15)"
            stroke="rgba(239, 68, 68, 0.5)"
            strokeWidth="2"
          />
          <text x="50%" y="35%" fill="#ef4444" fontSize="12" textAnchor="middle" fontWeight="bold">
            High Risk
          </text>
          
          {/* Moderate Risk Zone */}
          <circle
            cx="50%"
            cy="50%"
            r="40%"
            fill="rgba(249, 115, 22, 0.15)"
            stroke="rgba(249, 115, 22, 0.5)"
            strokeWidth="2"
          />
          <text x="50%" y="55%" fill="#f97316" fontSize="12" textAnchor="middle" fontWeight="bold">
            Moderate Risk
          </text>
          
          {/* Low Risk Zone */}
          <circle
            cx="50%"
            cy="50%"
            r="55%"
            fill="rgba(34, 197, 94, 0.15)"
            stroke="rgba(34, 197, 94, 0.5)"
            strokeWidth="2"
          />
          <text x="50%" y="75%" fill="#22c55e" fontSize="12" textAnchor="middle" fontWeight="bold">
            Low Risk
          </text>

          {/* Directional Cone */}
          <g transform="translate(50%, 50%)">
            <path
              d={`M 0 0 L ${-50} ${-100} A 200 200 0 0 1 ${50} ${-100} Z`}
              fill="rgba(6, 182, 212, 0.2)"
              stroke="rgba(6, 182, 212, 0.6)"
              strokeWidth="2"
              opacity="0.8"
            />
            <line x1="0" y1="0" x2="0" y2="-100" stroke="#06b6d4" strokeWidth="3" strokeDasharray="5,5" />
            <text x="0" y="-115" fill="#06b6d4" fontSize="14" textAnchor="middle" fontWeight="bold">
              {results.directionalCone.direction}
            </text>
            <text x="0" y="-130" fill="#06b6d4" fontSize="10" textAnchor="middle">
              ±{results.directionalCone.angle}°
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
            <span className="text-sm text-gray-300">Directional Cone</span>
          </div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-4">
        <div className="text-center p-3 bg-red-500/10 border border-red-500/20 rounded-lg">
          <div className="text-2xl font-bold text-red-500">{results.riskRadius}km</div>
          <div className="text-sm text-gray-400">High Risk</div>
        </div>
        <div className="text-center p-3 bg-orange-500/10 border border-orange-500/20 rounded-lg">
          <div className="text-2xl font-bold text-orange-500">{(results.riskRadius * 1.5).toFixed(0)}km</div>
          <div className="text-sm text-gray-400">Moderate Risk</div>
        </div>
        <div className="text-center p-3 bg-green-500/10 border border-green-500/20 rounded-lg">
          <div className="text-2xl font-bold text-green-500">{(results.riskRadius * 2).toFixed(0)}km</div>
          <div className="text-sm text-gray-400">Low Risk</div>
        </div>
      </div>
    </div>
  );
}
