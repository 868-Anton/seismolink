import { Activity, BarChart3, Map, TrendingUp, Info } from 'lucide-react';

interface HeaderProps {
  currentPage: string;
  onPageChange: (page: string) => void;
}

export default function Header({ currentPage, onPageChange }: HeaderProps) {
  const navItems = [
    { id: 'analyze', label: 'Analyze', icon: Activity },
    { id: 'data', label: 'Data / Graphs', icon: BarChart3 },
    { id: 'map', label: 'Map / Risk Zone', icon: Map },
    { id: 'learning', label: 'AI Learning', icon: TrendingUp },
    { id: 'info', label: 'Info', icon: Info }
  ];

  return (
    <header className="border-b border-cyan-500/30 bg-[#0d1117] sticky top-0 z-50 backdrop-blur-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-3">
            {/* Seismic waveform icon */}
            <svg className="w-8 h-6 text-cyan-400" viewBox="0 0 40 30" fill="none">
              <path
                d="M0 15L10 10L20 20L30 5L40 15"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M5 15L8 12L11 18L14 10L17 20L20 12L23 18L26 10L29 20L32 12L35 18"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                opacity="0.6"
              />
            </svg>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Seismolink
            </h1>
          </div>
          
          <nav className="flex gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => onPageChange(item.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                    currentPage === item.id
                      ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/50 shadow-[0_0_15px_rgba(0,255,255,0.3)]'
                      : 'text-gray-400 hover:text-cyan-300 hover:bg-cyan-500/10'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="hidden md:inline">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
        
        <p className="text-xs text-gray-400 text-center">
          AI-powered Earthquake Simulation (Educational Use Only)
        </p>
      </div>
    </header>
  );
}
