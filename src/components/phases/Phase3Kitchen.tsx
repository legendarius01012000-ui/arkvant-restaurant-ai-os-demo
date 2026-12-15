import { Camera, AlertTriangle, CheckCircle2, ShieldCheck, Timer, RefreshCw } from 'lucide-react';
import { useArkvant } from '../../context/ArkvantContext';
import type { CamId } from '../../data/mockSimulationData';

export default function Phase3Kitchen() {
  const { activeCam, setActiveCam, cameras, camScenes, anomaly, triggerAnomaly, clearAnomaly, anomalyByCam } = useArkvant();
  const base = camScenes[activeCam];
  const isAnomaly = anomaly?.active && anomaly.cam === activeCam;
  const a = anomalyByCam[activeCam];
  const boxes = isAnomaly ? [...base.boxes.map((b, i) => i === 1 && activeCam !== 'drivethru' ? { ...a } : b), ...(activeCam === 'drivethru' ? [a] : [])] : base.boxes;
  const metrics = isAnomaly ? base.metrics.map((m) => m.label === a.metric.label ? a.metric : m) : base.metrics;
  const feed = isAnomaly ? [a.feed, ...base.feed] : base.feed;

  return (
    <div className="space-y-5 max-w-[1600px]">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <p className="text-yellow-400 text-xs font-semibold tracking-widest uppercase mb-1">Phase 3</p>
          <h1 className="text-2xl font-bold text-white">Computer Vision & Kitchen Intelligence</h1>
          <p className="text-zinc-400 text-sm mt-1">Real-time camera AI for prep accuracy, hygiene compliance, and service speed.</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => triggerAnomaly(activeCam)} className="flex items-center gap-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/40 px-4 py-2 rounded-lg text-sm font-semibold">
            <AlertTriangle size={15} /> Simulate Kitchen Anomaly
          </button>
          {anomaly?.active && <button onClick={clearAnomaly} className="flex items-center gap-2 bg-[#18181b] hover:bg-[#27272a] text-zinc-200 border border-[#3f3f46] px-4 py-2 rounded-lg text-sm"><RefreshCw size={14}/> Clear</button>}
        </div>
      </div>

      <div className="flex gap-2 flex-wrap">
        {cameras.map((c) => (
          <button key={c.id} onClick={() => setActiveCam(c.id as CamId)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm border ${activeCam === c.id ? 'bg-yellow-400 text-black border-yellow-400 font-semibold' : 'bg-[#18181b] text-zinc-300 border-[#27272a] hover:border-zinc-500'}`}>
            <Camera size={15} /> {c.label}
            {anomaly?.active && anomaly.cam === c.id && <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <div className="xl:col-span-2 bg-[#111113] border border-[#27272a] rounded-xl p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2 text-sm text-zinc-300"><span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" /> LIVE · {cameras.find(c=>c.id===activeCam)?.label}</div>
            <div className="text-[11px] text-zinc-500 font-mono">ARKVANT-VISION v2.4 · 30 FPS</div>
          </div>
          <div className="relative rounded-lg overflow-hidden border border-[#3f3f46] bg-[#0a0a0c] aspect-[16/9]">
            {/* stylized kitchen scene */}
            <div className="absolute inset-0">
              <div className="absolute inset-0 opacity-20" style={{backgroundImage:'linear-gradient(#27272a 1px,transparent 1px),linear-gradient(90deg,#27272a 1px,transparent 1px)', backgroundSize:'40px 40px'}} />
              <div className="absolute left-[5%] top-[55%] w-[90%] h-[30%] bg-[#1a1a1d] border border-[#3f3f46] rounded-sm" />
              <div className="absolute left-[8%] top-[60%] w-[25%] h-[18%] bg-[#232326] border border-[#52525b] rounded-sm" />
              <div className="absolute left-[38%] top-[58%] w-[18%] h-[20%] bg-[#232326] border border-[#52525b] rounded-sm" />
              <div className="absolute left-[62%] top-[60%] w-[22%] h-[18%] bg-[#232326] border border-[#52525b] rounded-sm" />
              <div className="absolute left-[15%] top-[35%] w-[10%] h-[8%] rounded-full bg-[#3f3f46]" />
              <div className="absolute left-[42%] top-[40%] w-[8%] h-[6%] bg-[#3f3f46] rounded" />
              <div className="absolute left-[66%] top-[36%] w-[7%] h-[12%] bg-[#3f3f46] rounded" />
              {/* scan line */}
              <div className="absolute left-0 right-0 h-[2px] bg-yellow-400/40" style={{ animation: 'scan 4s linear infinite' }} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            </div>
            {/* bounding boxes */}
            {boxes.map((b, i) => {
              const color = b.tone === 'bad' ? '#ef4444' : b.tone === 'warn' ? '#f59e0b' : '#facc15';
              return (
                <div key={i} className="absolute" style={{ left: `${b.x}%`, top: `${b.y}%`, width: `${b.w}%`, height: `${b.h}%` }}>
                  <div className="absolute inset-0 border-2 rounded-sm" style={{ borderColor: color, boxShadow: `0 0 0 1px ${color}33, inset 0 0 20px ${color}11` }} />
                  <div className="absolute -top-5 left-0 text-[10px] font-mono px-1.5 py-0.5 rounded-sm text-black font-bold whitespace-nowrap" style={{ background: color }}>
                    {b.label} {b.conf}%
                  </div>
                  {/* corners */}
                  <div className="absolute -left-[2px] -top-[2px] w-3 h-3 border-l-2 border-t-2" style={{borderColor: color}} />
                  <div className="absolute -right-[2px] -top-[2px] w-3 h-3 border-r-2 border-t-2" style={{borderColor: color}} />
                  <div className="absolute -left-[2px] -bottom-[2px] w-3 h-3 border-l-2 border-b-2" style={{borderColor: color}} />
                  <div className="absolute -right-[2px] -bottom-[2px] w-3 h-3 border-r-2 border-b-2" style={{borderColor: color}} />
                </div>
              );
            })}
            {isAnomaly && (
              <div className="absolute top-3 right-3 bg-red-500 text-white text-xs font-bold px-3 py-1.5 rounded flex items-center gap-2 animate-pulse">
                <AlertTriangle size={14} /> ANOMALY DETECTED
              </div>
            )}
            <div className="absolute bottom-3 left-3 bg-black/70 border border-[#3f3f46] rounded px-2.5 py-1.5 text-[10px] font-mono text-zinc-300">
              {BRANCH_LABEL()}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 mt-4">
            {metrics.map((m) => (
              <div key={m.label} className="bg-[#18181b] border border-[#27272a] rounded-lg p-3">
                <div className="text-[11px] text-zinc-500 uppercase tracking-wider">{m.label}</div>
                <div className={`text-xl font-bold mt-1 ${m.tone}`}>{m.value}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-[#111113] border border-[#27272a] rounded-xl p-4 flex flex-col">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-semibold text-white flex items-center gap-2"><ShieldCheck size={16} className="text-yellow-400" /> Live Incident Feed</h2>
            <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${isAnomaly ? 'bg-red-500/15 text-red-400' : 'bg-green-500/15 text-green-400'}`}>{isAnomaly ? 'ACTION NEEDED' : 'ALL CLEAR'}</span>
          </div>
          <div className="space-y-2 flex-1 overflow-y-auto min-h-[280px]">
            {feed.map((f, i) => {
              const bad = f.includes('[ALERT]') || f.includes('Missing');
              return (
                <div key={i} className={`text-[12px] leading-relaxed p-2.5 rounded-lg border ${bad ? 'bg-red-500/10 border-red-500/30 text-red-200' : 'bg-[#18181b] border-[#27272a] text-zinc-300'}`}>
                  <div className="flex items-start gap-2">
                    {bad ? <AlertTriangle size={14} className="text-red-400 mt-0.5 shrink-0" /> : <CheckCircle2 size={14} className="text-green-400 mt-0.5 shrink-0" />}
                    <span className="font-mono">{f}</span>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-4 pt-3 border-t border-[#27272a] space-y-2">
            <div className="flex items-center justify-between text-xs"><span className="text-zinc-500 flex items-center gap-1"><Timer size={13}/> Avg Prep Time</span><span className="text-white font-medium">2m 18s</span></div>
            <div className="flex items-center justify-between text-xs"><span className="text-zinc-500">Order Accuracy (today)</span><span className="text-green-400 font-medium">99.2%</span></div>
            <div className="flex items-center justify-between text-xs"><span className="text-zinc-500">Hygiene Compliance</span><span className={isAnomaly ? 'text-red-400 font-medium' : 'text-green-400 font-medium'}>{isAnomaly ? '1 violation flagged' : '100% pass'}</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}

function BRANCH_LABEL() {
  // simple static label inside camera overlay; context not needed for display flavor
  return 'CAM-AI / LIVE FEED / ARKVANT EDGE NODE';
}
