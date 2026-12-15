import { MessageSquare, TrendingUp, User, AlertCircle, Sparkles } from 'lucide-react';
import { useArkvant } from '../../context/ArkvantContext';
import type { SegmentId } from '../../data/mockSimulationData';

export default function Phase4CX() {
  const { segment, setSegment, segments } = useArkvant();
  const s = segments[segment];
  const riskColor = s.risk === 'High' ? 'text-red-400' : s.risk === 'Medium' ? 'text-amber-400' : 'text-green-400';
  const riskBg = s.risk === 'High' ? 'bg-red-400' : s.risk === 'Medium' ? 'bg-amber-400' : 'bg-green-400';

  return (
    <div className="space-y-5 max-w-[1600px]">
      <div>
        <p className="text-yellow-400 text-xs font-semibold tracking-widest uppercase mb-1">Phase 4</p>
        <h1 className="text-2xl font-bold text-white">Customer Experience & Revenue Intelligence</h1>
        <p className="text-zinc-400 text-sm mt-1">Predict churn, understand customers, and generate personalized offers that lift repeat visits.</p>
      </div>

      <div className="flex gap-2 flex-wrap">
        {(Object.keys(segments) as SegmentId[]).map((id) => (
          <button key={id} onClick={() => setSegment(id)}
            className={`px-4 py-2 rounded-lg text-sm border transition-all ${segment === id ? 'bg-yellow-400 text-black border-yellow-400 font-semibold' : 'bg-[#18181b] text-zinc-300 border-[#27272a] hover:border-zinc-500'}`}>
            {segments[id].label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <div className="bg-[#111113] border border-[#27272a] rounded-xl p-5">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-12 h-12 rounded-full bg-yellow-400/15 border border-yellow-400/40 flex items-center justify-center text-yellow-400">
              <User size={22} />
            </div>
            <div>
              <div className="text-white font-semibold text-lg">{s.name}</div>
              <div className="text-xs text-zinc-500">{s.label}</div>
            </div>
          </div>
          <div className="space-y-3">
            <Row label="Total Visits" value={`${s.visits}`} />
            <Row label="Avg. Ticket" value={s.avgTicket} />
            <Row label="Last Visit" value={s.lastVisit} />
            <Row label="Preferred Channel" value={s.channel} />
            <div>
              <div className="text-[11px] text-zinc-500 uppercase tracking-wider mb-2">Favorite Items</div>
              <div className="flex flex-wrap gap-1.5">
                {s.favs.map((f) => <span key={f} className="text-[11px] bg-[#18181b] border border-[#3f3f46] text-zinc-200 px-2 py-1 rounded">{f}</span>)}
              </div>
            </div>
          </div>
        </div>

        <div className="bg-[#111113] border border-[#27272a] rounded-xl p-5">
          <h2 className="font-semibold text-white flex items-center gap-2 mb-1"><AlertCircle size={16} className="text-yellow-400" /> Churn Risk Score</h2>
          <p className="text-xs text-zinc-500 mb-5">AI prediction based on recency, frequency, and spend</p>
          <div className="flex items-end gap-3 mb-3">
            <span className={`text-5xl font-bold ${riskColor}`}>{s.churn}%</span>
            <span className={`mb-2 text-sm font-semibold px-2 py-0.5 rounded ${s.risk === 'High' ? 'bg-red-500/15 text-red-400' : s.risk === 'Medium' ? 'bg-amber-500/15 text-amber-400' : 'bg-green-500/15 text-green-400'}`}>{s.risk} Risk</span>
          </div>
          <div className="w-full h-3 bg-[#27272a] rounded-full overflow-hidden">
            <div className={`h-full ${riskBg} rounded-full transition-all`} style={{ width: `${s.churn}%` }} />
          </div>
          <div className="flex justify-between text-[10px] text-zinc-500 mt-1"><span>Low</span><span>High</span></div>
          <div className="mt-6 space-y-3">
            <div className="bg-[#18181b] border border-[#27272a] rounded-lg p-3">
              <div className="text-xs text-zinc-500">Recommended action</div>
              <div className="text-sm text-white mt-1">{s.risk === 'High' ? 'Trigger win-back offer within 24 hours with a strong incentive.' : s.risk === 'Medium' ? 'Send a personalized bundle this weekend to increase habit.' : 'Reward loyalty with a surprise perk to protect retention.'}</div>
            </div>
            <div className="bg-[#18181b] border border-[#27272a] rounded-lg p-3 flex items-center justify-between">
              <span className="text-xs text-zinc-500">Predicted conversion uplift</span>
              <span className="text-green-400 font-bold">{s.uplift}</span>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-b from-yellow-400/10 to-transparent border border-yellow-400/30 rounded-xl p-5">
          <div className="flex items-center gap-2 text-yellow-400 font-semibold mb-1"><Sparkles size={16} /> AI Personalization Engine</div>
          <p className="text-xs text-zinc-500 mb-4">Generated promo for {s.name} via {s.channel}</p>
          <div className="bg-[#0f0f11] border border-[#3f3f46] rounded-xl p-4">
            <div className="flex items-center gap-2 mb-3 text-xs text-zinc-400"><MessageSquare size={14} className="text-green-400" /> {s.channel} Preview</div>
            <p className="text-sm text-zinc-100 leading-relaxed whitespace-pre-wrap">{s.promo}</p>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="bg-[#18181b] border border-[#27272a] rounded-lg p-3">
              <div className="text-[11px] text-zinc-500">Target</div>
              <div className="text-sm text-white font-medium mt-1">{s.label}</div>
            </div>
            <div className="bg-[#18181b] border border-[#27272a] rounded-lg p-3">
              <div className="text-[11px] text-zinc-500">Expected uplift</div>
              <div className="text-sm text-green-400 font-bold mt-1">{s.uplift}</div>
            </div>
          </div>
          <button onClick={() => alert(`Promo queued for ${s.name} via ${s.channel} (simulation).`)} className="mt-4 w-full bg-yellow-400 hover:bg-yellow-300 text-black font-semibold py-2.5 rounded-lg transition-colors flex items-center justify-center gap-2">
            <TrendingUp size={15} /> Send Personalized Promo
          </button>
          <p className="text-[10px] text-zinc-500 mt-2 text-center">Simulation only — no real message sent.</p>
        </div>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between py-2 border-b border-[#27272a] last:border-0">
      <span className="text-sm text-zinc-500">{label}</span>
      <span className="text-sm text-white font-medium">{value}</span>
    </div>
  );
}
