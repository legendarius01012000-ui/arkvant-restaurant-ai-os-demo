import { Shield, Server, Wifi, Activity, AlertOctagon, RefreshCw, CheckCircle2 } from 'lucide-react';
import { useArkvant } from '../../context/ArkvantContext';

export default function Phase7ITOps() {
  const { branchGrid, itEvent, triggerIT, resetIT, itLog } = useArkvant();
  const online = branchGrid.filter((b) => b.pos === 'Online').length;

  return (
    <div className="space-y-5 max-w-[1600px]">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <p className="text-yellow-400 text-xs font-semibold tracking-widest uppercase mb-1">Phase 7</p>
          <h1 className="text-2xl font-bold text-white">Enterprise IT Operations, Cybersecurity & Infrastructure</h1>
          <p className="text-zinc-400 text-sm mt-1">Always-on monitoring with AI self-healing for POS, network, and security incidents.</p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <button onClick={() => triggerIT('outage')} className="flex items-center gap-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/40 px-4 py-2.5 rounded-lg text-sm font-semibold">
            <AlertOctagon size={15} /> Simulate POS Outage
          </button>
          <button onClick={() => triggerIT('ddos')} className="flex items-center gap-2 bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 border border-amber-500/40 px-4 py-2.5 rounded-lg text-sm font-semibold">
            <Shield size={15} /> Simulate DDoS Threat
          </button>
          {itEvent !== 'none' && <button onClick={resetIT} className="flex items-center gap-2 bg-[#18181b] hover:bg-[#27272a] text-zinc-200 border border-[#3f3f46] px-4 py-2.5 rounded-lg text-sm"><RefreshCw size={14}/> Reset</button>}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Stat icon={<Server size={16} />} label="Branches Online" value={`${online}/12`} tone={online === 12 ? 'text-green-400' : 'text-amber-400'} />
        <Stat icon={<Wifi size={16} />} label="POS Terminals" value="34/34" tone="text-green-400" />
        <Stat icon={<Activity size={16} />} label="Avg Latency" value="32ms" tone="text-yellow-400" />
        <Stat icon={<Shield size={16} />} label="Threat Level" value={itEvent === 'ddos' ? 'MITIGATING' : itEvent === 'outage' ? 'ELEVATED' : 'NORMAL'} tone={itEvent === 'none' ? 'text-green-400' : 'text-amber-400'} />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <div className="xl:col-span-2 bg-[#111113] border border-[#27272a] rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-white">12-Branch Live Status Grid</h2>
            <span className="text-[11px] text-zinc-500">Real-time heartbeat monitoring</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {branchGrid.map((b) => {
              const ok = b.pos === 'Online';
              const degraded = b.pos === 'DEGRADED';
              return (
                <div key={b.name} className={`rounded-lg border p-3 ${degraded ? 'border-red-500/50 bg-red-500/5' : 'border-[#27272a] bg-[#18181b]'}`}>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm text-white font-medium truncate">{b.name}</span>
                    <span className={`w-2 h-2 rounded-full shrink-0 ${ok ? 'bg-green-400' : degraded ? 'bg-red-500 animate-pulse' : 'bg-amber-400'}`} />
                  </div>
                  <div className="mt-2 flex items-center justify-between text-[11px]">
                    <span className={`${ok ? 'text-green-400' : degraded ? 'text-red-400' : 'text-amber-400'} font-semibold`}>{b.pos}</span>
                    <span className="text-zinc-500">{b.latency}</span>
                  </div>
                  <div className="mt-2">
                    <div className="flex justify-between text-[10px] text-zinc-500 mb-1"><span>Load</span><span>{b.load}%</span></div>
                    <div className="h-1.5 bg-[#27272a] rounded-full overflow-hidden">
                      <div className={`h-full rounded-full ${degraded ? 'bg-red-500' : 'bg-yellow-400'}`} style={{ width: `${b.load}%` }} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-[#0a0a0c] border border-[#27272a] rounded-xl p-4 flex flex-col">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-semibold text-white flex items-center gap-2"><Activity size={16} className="text-yellow-400" /> AI Self-Healing Log</h2>
            <span className={`text-[10px] px-2 py-0.5 rounded-full ${itEvent === 'none' ? 'bg-green-400/10 text-green-400' : 'bg-amber-400/10 text-amber-400 animate-pulse'}`}>
              {itEvent === 'none' ? 'NOMINAL' : 'AUTO-REMEDIATING'}
            </span>
          </div>
          <div className="flex-1 bg-black/60 border border-[#27272a] rounded-lg p-3 font-mono text-[11px] leading-relaxed overflow-y-auto min-h-[360px] space-y-1.5">
            {itLog.map((line, i) => {
              const isWarn = line.includes('⚠') || line.includes('ANOMALY') || line.includes('Threat');
              const isOk = line.includes('✅') || line.includes('restored') || line.includes('RESOLVED') || line.includes('reconciled');
              return (
                <div key={i} className={`${isWarn ? 'text-amber-300' : isOk ? 'text-green-400' : 'text-zinc-300'}`}>
                  {line}
                </div>
              );
            })}
            {itEvent !== 'none' && itLog.length < 10 && (
              <div className="text-yellow-400 animate-pulse">▍</div>
            )}
          </div>
          <div className="mt-3 flex items-center gap-2 text-[11px] text-zinc-500">
            <CheckCircle2 size={13} className="text-green-400" />
            No human intervention required for standard incidents.
          </div>
        </div>
      </div>
    </div>
  );
}

function Stat({ icon, label, value, tone }: { icon: React.ReactNode; label: string; value: string; tone: string }) {
  return (
    <div className="bg-[#111113] border border-[#27272a] rounded-xl p-4">
      <div className="flex items-center gap-2 text-zinc-500 text-[11px] uppercase tracking-wider">{icon}{label}</div>
      <div className={`text-2xl font-bold mt-2 ${tone}`}>{value}</div>
    </div>
  );
}
