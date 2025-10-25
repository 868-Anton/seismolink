import Header from '../components/Header';
import LearningTable from '../components/LearningTable';
import { Brain, Shield } from 'lucide-react';

export default function LearningPage() {
  return (
    <div className="bg-[#0a0f1a] text-gray-100 min-h-screen">
      <Header currentPage="learning" onPageChange={() => {}} />
      
      <main className="container mx-auto px-4 py-6 space-y-6">
        <div className="flex items-center gap-3">
          <Brain className="w-8 h-8 text-cyan-400" />
          <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            AI Learning Progress
          </h1>
        </div>

        <div className="bg-[#111927] rounded-2xl border border-cyan-500/20 shadow-[0_0_20px_rgba(0,255,255,0.15)] p-6">
          <p className="text-gray-300 leading-relaxed">
            Seismolink stores <strong className="text-cyan-400">Magnitude</strong>, <strong className="text-cyan-400">Depth</strong>, <strong className="text-cyan-400">Energy</strong>, 
            <strong className="text-cyan-400"> Predicted Aftershocks</strong>, <strong className="text-cyan-400">Direction</strong>, <strong className="text-cyan-400">Risk Radius</strong>, 
            <strong className="text-cyan-400"> AI Confidence</strong>, and updates its internal logic after each analysis. 
            This simulates how machine learning models improve their predictions through exposure to historical earthquake data.
          </p>
        </div>

        <LearningTable />

        {/* Footer Disclaimer */}
        <div className="bg-[#111927] rounded-2xl border border-orange-500/20 shadow-[0_0_20px_rgba(255,152,0,0.15)] p-6">
          <div className="flex items-center gap-3">
            <Shield className="w-6 h-6 text-orange-400" />
            <p className="text-gray-300">
              <strong className="text-orange-400">Seismolink is an educational simulator.</strong> Not for real emergency response.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
