import { useState } from 'react';
import Header from '../components/Header';
import InputForm from '../components/InputForm';
import ResultsPanel from '../components/ResultsPanel';
import ChartsSection from '../components/ChartsSection';
import RiskMap from '../components/RiskMap';
import { EarthquakeInput, AnalysisResult } from '../lib/types';
import { analyzeEvent } from '../lib/calculations';
import { Shield } from 'lucide-react';

export default function AnalyzePage() {
  const [currentPage, setCurrentPage] = useState('analyze');
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const handleAnalyze = (input: EarthquakeInput) => {
    const analysis = analyzeEvent(input);
    setResult(analysis);
  };

  return (
    <div className="bg-[#0a0f1a] text-gray-100 min-h-screen">
      <Header currentPage={currentPage} onPageChange={setCurrentPage} />
      
      <main className="container mx-auto px-4 py-6 space-y-6">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
          Analyze Earthquake
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <InputForm onAnalyze={handleAnalyze} />
          <ResultsPanel result={result} />
        </div>

        <ChartsSection />

        <RiskMap result={result} />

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
