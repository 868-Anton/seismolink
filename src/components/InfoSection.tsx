import { BookOpen, AlertTriangle } from 'lucide-react';

export default function InfoSection() {
  return (
    <div className="space-y-6">
      {/* Educational Cards */}
      <div className="bg-[#111927] rounded-2xl border border-cyan-500/20 shadow-[0_0_20px_rgba(0,255,255,0.15)] p-6">
        <div className="flex items-center gap-3 mb-6">
          <BookOpen className="w-6 h-6 text-cyan-400" />
          <h2 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Seismological Formulae
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Omori's Law */}
          <div className="bg-[#0d1117] rounded-lg border border-cyan-500/20 p-4">
            <h3 className="text-lg font-semibold text-cyan-400 mb-2">Omori's Law</h3>
            <code className="block bg-[#111927] px-3 py-2 rounded text-sm text-cyan-300 mb-3">
              n(t) = K / (c + t)^p
            </code>
            <p className="text-sm text-gray-400">
              Describes the rate of aftershock decay over time. The number of aftershocks decreases 
              following a power-law relationship, where K, c, and p are empirical constants.
            </p>
          </div>

          {/* Gutenberg-Richter Law */}
          <div className="bg-[#0d1117] rounded-lg border border-cyan-500/20 p-4">
            <h3 className="text-lg font-semibold text-cyan-400 mb-2">Gutenberg-Richter Law</h3>
            <code className="block bg-[#111927] px-3 py-2 rounded text-sm text-cyan-300 mb-3">
              log₁₀ N = a - bM
            </code>
            <p className="text-sm text-gray-400">
              Relates earthquake magnitude to frequency on a logarithmic scale. For each unit 
              increase in magnitude, there are approximately 10 times fewer earthquakes.
            </p>
          </div>

          {/* Energy Formula */}
          <div className="bg-[#0d1117] rounded-lg border border-cyan-500/20 p-4">
            <h3 className="text-lg font-semibold text-cyan-400 mb-2">Energy Release</h3>
            <code className="block bg-[#111927] px-3 py-2 rounded text-sm text-cyan-300 mb-3">
              E = 10^(1.5M + 4.8) Joules
            </code>
            <p className="text-sm text-gray-400">
              Calculates the total seismic energy released based on earthquake magnitude. 
              Energy increases exponentially—a magnitude 9 earthquake releases ~32,000× 
              more energy than a magnitude 7 event.
            </p>
          </div>

          {/* Risk Zone Formula */}
          <div className="bg-[#0d1117] rounded-lg border border-cyan-500/20 p-4">
            <h3 className="text-lg font-semibold text-cyan-400 mb-2">Risk Zone Calculation</h3>
            <code className="block bg-[#111927] px-3 py-2 rounded text-sm text-cyan-300 mb-3">
              R = (10^(0.5M)) × DepthFactor
            </code>
            <p className="text-sm text-gray-400">
              Estimates the geographic radius of potential earthquake impact. The formula 
              considers magnitude and depth to determine affected area extent.
            </p>
          </div>
        </div>
      </div>

      {/* AI Simulation Concept */}
      <div className="bg-[#111927] rounded-2xl border border-cyan-500/20 shadow-[0_0_20px_rgba(0,255,255,0.15)] p-6">
        <h2 className="text-2xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
          How Seismolink Works
        </h2>
        <div className="space-y-4 text-gray-300">
          <p>
            Seismolink uses theoretical formulas and empirical relationships from seismology to generate 
            simulated earthquake analysis. The AI component adds a machine learning layer that "learns" 
            from each analyzed event, simulating how predictive models improve over time.
          </p>
          <p>
            This educational tool demonstrates key concepts including aftershock decay patterns, 
            magnitude-energy relationships, and risk zone estimation. All calculations follow established 
            seismological principles but are simplified for educational purposes.
          </p>
        </div>
      </div>

      {/* Safety Disclaimer */}
      <div className="bg-[#111927] rounded-2xl border border-orange-500/20 shadow-[0_0_20px_rgba(255,152,0,0.15)] p-6">
        <div className="flex items-center gap-3 mb-4">
          <AlertTriangle className="w-6 h-6 text-orange-400" />
          <h2 className="text-2xl font-bold text-orange-400">Safety Disclaimer</h2>
        </div>
        <div className="space-y-3 text-gray-300">
          <p>
            <strong className="text-orange-400">Seismolink is a theoretical educational tool.</strong> All predictions, 
            probabilities, and risk assessments are simulated values for demonstration purposes only.
          </p>
          <p>
            This application does not use real-time seismic data, actual earthquake prediction systems, or 
            certified emergency response protocols. The AI learning component is a simulation of machine 
            learning concepts, not a real-world predictive model.
          </p>
          <p className="text-lg font-semibold text-red-400">
            ⚠️ NOT FOR REAL EMERGENCY RESPONSE. Do not use this tool to make safety decisions during actual earthquake events.
          </p>
        </div>
      </div>
    </div>
  );
}
