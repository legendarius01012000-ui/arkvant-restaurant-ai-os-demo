import { MapPin, TrendingUp, ChevronDown } from 'lucide-react';
import { useArkvant } from '../context/ArkvantContext';
import type { BranchId } from '../data/mockSimulationData';

export default function Header() {
  const { branch, setBranch, BRANCHES, totalAnnualSavings, activePhase, PHASE_META } = useArkvant();
  const meta = PHASE_META.find((p) => p.id === activePhase)!;
  return (
    <header className="h-16 border-b border-[#27272a] bg-[#0c0c0e]/90 backdrop-blur flex items-center justify-between px-5 gap-4">
      <div className="min-w-0">
        <div className="text-sm font-semibold text-white truncate">{meta.label}</div>
        <div className="text-[11px] text-zinc-500 truncate">ARKVANT Restaurant Chain AI Operating System</div>
      </div>
      <div className="flex items-center gap-3">
        <div className="hidden md:flex items-center gap-2 bg-[#141416] border border-[#27272a] rounded-lg px-3 py-2">
          <TrendingUp size={15} className="text-green-400" />
          <span className="text-[11px] text-zinc-400">Simulated Annual Savings</span>
          <span className="text-sm font-bold text-green-400">${totalAnnualSavings.toLocaleString()}</span>
        </div>
        <div className="relative">
          <MapPin size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-yellow-400 pointer-events-none" />
          <select
            value={branch}
            onChange={(e) => setBranch(e.target.value as BranchId)}
            className="appearance-none bg-[#141416] border border-[#27272a] text-sm text-white pl-8 pr-8 py-2 rounded-lg focus:outline-none focus:border-yellow-400/60"
          >
            {Object.values(BRANCHES).map((b) => (
              <option key={b.id} value={b.id}>{b.label}</option>
            ))}
          </select>
          <ChevronDown size={14} className="absolute right-2 top-1/2 -translate-y-1/2 text-zinc-400 pointer-events-none" />
        </div>
        <div className="flex items-center gap-2 pl-2">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span className="text-[11px] text-zinc-400 hidden sm:inline">Live Simulation</span>
        </div>
      </div>
    </header>
  );
}
