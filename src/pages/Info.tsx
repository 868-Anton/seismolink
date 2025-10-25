import Header from '../components/Header';
import InfoSection from '../components/InfoSection';
import { BookOpen } from 'lucide-react';

export default function InfoPage() {
  return (
    <div className="bg-[#0a0f1a] text-gray-100 min-h-screen">
      <Header currentPage="info" onPageChange={() => {}} />
      
      <main className="container mx-auto px-4 py-6 space-y-6">
        <div className="flex items-center gap-3">
          <BookOpen className="w-8 h-8 text-cyan-400" />
          <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            How This Works (Science & Safety)
          </h1>
        </div>

        <InfoSection />
      </main>
    </div>
  );
}
