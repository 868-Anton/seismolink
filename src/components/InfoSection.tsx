import { BookOpen, Zap, TrendingDown, BarChart3, AlertCircle, Brain } from 'lucide-react';

export default function InfoSection() {
  const formulas = [
    {
      title: "Omori's Law",
      icon: <TrendingDown className="w-6 h-6" />,
      formula: "n(t) = K / (c + t)^p",
      description: "Describes the rate of aftershock decay over time after a main earthquake event."
    },
    {
      title: "Gutenberg-Richter Law",
      icon: <BarChart3 className="w-6 h-6" />,
      formula: "log₁₀ N = a - bM",
      description: "Relates the frequency of earthquakes to their magnitude on a logarithmic scale."
    },
    {
      title: "Energy Formula",
      icon: <Zap className="w-6 h-6" />,
      formula: "E = 10^(1.5M + 4.8) Joules",
      description: "Calculates the total seismic energy released based on earthquake magnitude."
    },
    {
      title: "Risk Zone",
      icon: <AlertCircle className="w-6 h-6" />,
      formula: "R = (10^(0.5M)) × DepthFactor",
      description: "Estimates the potential risk radius affected by earthquake activity."
    }
  ];

  return (
    <div className="space-y-6">
      <div className="bg-[#111927] rounded-2xl border border-cyan-500/20 shadow-[0_0_20px_rgba(0,255,255,0.15)] p-6">
        <div className="flex items-center gap-3 mb-6">
          <BookOpen className="w-6 h-6 text-cyan-400" />
          <h2 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Seismological Formulas
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {formulas.map((formula, index) => (
            <div key={index} className="bg-[#0d1117] rounded-lg border border-cyan-500/20 p-4 hover:border-cyan-500/50 transition-all">
              <div className="flex items-center gap-3 mb-3">
                <div className="text-cyan-400">{formula.icon}</div>
                <h3 className="font-semibold text-cyan-400">{formula.title}</h3>
              </div>
              <div className="mb-2">
                <code className="text-sm bg-[#111927] px-3 py-1 rounded border border-cyan-500/20 text-cyan-300">
                  {formula.formula}
                </code>
              </div>
              <p className="text-sm text-gray-400">{formula.description}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-[#111927] rounded-2xl border border-cyan-500/20 shadow-[0_0_20px_rgba(0,255,255,0.15)] p-6">
        <div className="flex items-center gap-3 mb-4">
          <Brain className="w-6 h-6 text-cyan-400" />
          <h2 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            AI Simulation Disclaimer
          </h2>
        </div>
        <div className="space-y-4 text-gray-300">
          <p>
            <strong className="text-cyan-400">Seismolink is an educational simulator.</strong> All predictions, probabilities, 
            and risk assessments are simulated values for educational and demonstration purposes only.
          </p>
          <p>
            This application does not use real-time seismic data or actual earthquake prediction systems. 
            The AI learning progress shown is a demonstration of how machine learning concepts could be applied 
            to earthquake forecasting, not a real-world system.
          </p>
          <p className="text-orange-400">
            <strong>⚠️ Not for real emergency response.</strong> Do not use this application for making 
            actual safety decisions during earthquake events.
          </p>
        </div>
      </div>

      <div className="bg-[#111927] rounded-2xl border border-cyan-500/20 shadow-[0_0_20px_rgba(0,255,255,0.15)] p-6">
        <h2 className="text-2xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
          About Seismolink
        </h2>
        <div className="space-y-3 text-gray-300">
          <p>
            Seismolink is a science-fair style simulation tool designed to help students and educators 
            understand earthquake mechanics, aftershock patterns, and risk assessment methodologies.
          </p>
          <p>
            The application demonstrates key seismological concepts including Omori's Law for aftershock decay, 
            the Gutenberg-Richter relationship, and how various factors contribute to earthquake risk assessment.
          </p>
        </div>
      </div>
    </div>
  );
}
