import { BarChart3, Brain, Users, Camera, HeartHandshake, Mic, Receipt, Shield, Bot } from 'lucide-react';
import { useArkvant } from '../context/ArkvantContext';
import type { PhaseId } from '../data/mockSimulationData';

const icons: Record<PhaseId, React.ReactNode> = {
  overview: <BarChart3 size={18} />,
  phase1: <Brain size={18} />,
  phase2: <Users size={18} />,
  phase3: <Camera size={18} />,
  phase4: <HeartHandshake size={18} />,
  phase5: <Mic size={18} />,
  phase6: <Receipt size={18} />,
  phase7: <Shield size={18} />,
};

export default function Sidebar() {
  const { activePhase, setActivePhase, PHASE_META } = useArkvant();
  return (
    <aside className="w-[260px] min-w-[260px] bg-[#0c0c0e] border-r border-[#27272a] flex flex-col">
      <div className="px-5 py-5 border-b border-[#27272a]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-yellow-400 text-black flex items-center justify-center font-black text-lg tracking-tight">A</div>
          <div>
            <div className="font-extrabold tracking-[0.18em] text-white text-lg leading-none">ARKVANT</div>
            <div className="text-[10px] text-zinc-400 tracking-widest mt-1 uppercase">Restaurant AI OS</div>
          </div>
        </div>
      </div>
      <nav className="flex-1 py-3 px-2 space-y-1 overflow-y-auto">
        {PHASE_META.map((p) => {
          const active = activePhase === p.id;
          return (
            <button
              key={p.id}
              onClick={() => setActivePhase(p.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-all border ${
                active
                  ? 'bg-yellow-400/10 border-yellow-400/40 text-yellow-400'
                  : 'border-transparent text-zinc-300 hover:bg-white/5 hover:text-white'
              }`}
            >
              <span className={active ? 'text-yellow-400' : 'text-zinc-400'}>{icons[p.id]}</span>
              <span className="text-[13px] font-medium leading-tight">{p.short}</span>
            </button>
          );
        })}
      </nav>
      <div className="p-4 border-t border-[#27272a]">
        <div className="rounded-lg bg-[#141416] border border-[#27272a] p-3">
          <div className="flex items-center gap-2 text-yellow-400 text-xs font-semibold mb-1"><Bot size={14}/> ARKVANT Co-Pilot</div>
          <p className="text-[11px] text-zinc-400 leading-relaxed">Voice + chat control active. Ask me to run any simulation.</p>
        </div>
      </div>
    </aside>
  );
}
