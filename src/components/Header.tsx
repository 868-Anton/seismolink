import { Activity } from 'lucide-react';

export default function Header() {
  return (
    <header className="border-b border-cyan-500/30 bg-[#0d1117] sticky top-0 z-50 backdrop-blur-sm">
      <div className="container mx-auto px-4 py-4 flex items-center gap-3">
        <div className="relative">
          <Activity className="w-8 h-8 text-cyan-400 animate-pulse" />
          <div className="absolute inset-0 bg-cyan-400/20 blur-xl"></div>
        </div>
        <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
          Seismolink
        </h1>
        <div className="ml-auto flex gap-2">
          <div className="h-2 w-2 rounded-full bg-cyan-500 animate-pulse"></div>
          <div className="h-2 w-2 rounded-full bg-blue-500 animate-pulse" style={{ animationDelay: '0.2s' }}></div>
          <div className="h-2 w-2 rounded-full bg-teal-500 animate-pulse" style={{ animationDelay: '0.4s' }}></div>
        </div>
      </div>
    </header>
  );
}
