import { ArrowUpRight, DollarSign, TrendingDown, Users, ShoppingBag, ShieldCheck } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { useArkvant } from '../context/ArkvantContext';

const iconMap: Record<string, React.ReactNode> = {
  waste: <TrendingDown size={18} />,
  labor: <Users size={18} />,
  revenue: <ShoppingBag size={18} />,
  leakage: <ShieldCheck size={18} />,
};

export default function OverviewDashboard() {
  const { kpis, roi, setActivePhase, totalAnnualSavings } = useArkvant();
  return (
    <div className="space-y-5 max-w-[1600px]">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-yellow-400 text-xs font-semibold tracking-widest uppercase mb-1">Executive Command Center</p>
          <h1 className="text-2xl font-bold text-white">Restaurant Chain AI Operating System</h1>
          <p className="text-zinc-400 text-sm mt-1">Real-time ROI across demand, labor, kitchen, CX, voice, finance, and IT operations.</p>
        </div>
        <div className="hidden lg:flex items-center gap-2 text-xs text-zinc-400 bg-[#141416] border border-[#27272a] rounded-lg px-3 py-2">
          <span className="w-2 h-2 rounded-full bg-yellow-400" /> All 7 modules active
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {kpis.map((k) => (
          <div key={k.key} className="bg-[#111113] border border-[#27272a] rounded-xl p-4 hover:border-yellow-400/30 transition-colors">
            <div className="flex items-center justify-between mb-3">
              <div className="w-9 h-9 rounded-lg bg-yellow-400/10 text-yellow-400 flex items-center justify-center">{iconMap[k.key]}</div>
              <span className="text-[11px] text-green-400 flex items-center gap-1 bg-green-400/10 px-2 py-0.5 rounded-full"><ArrowUpRight size={12} />{k.note}</span>
            </div>
            <div className="text-2xl font-bold text-white">{k.value}{k.suffix}</div>
            <div className="text-sm text-zinc-400 mt-0.5">{k.label}</div>
            <div className="mt-3 pt-3 border-t border-[#27272a] flex items-center justify-between">
              <span className="text-[11px] text-zinc-500">Annualized impact</span>
              <span className="text-sm font-semibold text-green-400">${k.money.toLocaleString()}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <div className="xl:col-span-2 bg-[#111113] border border-[#27272a] rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="font-semibold text-white">Combined ROI Projection</h2>
              <p className="text-xs text-zinc-500 mt-0.5">Monthly value generated across all ARKVANT modules (USD)</p>
            </div>
            <div className="text-xs text-zinc-400 bg-[#18181b] px-3 py-1.5 rounded-lg border border-[#27272a]">6-month trajectory</div>
          </div>
          <div className="h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={roi} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="gWaste" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#facc15" stopOpacity={0.35}/><stop offset="95%" stopColor="#facc15" stopOpacity={0}/></linearGradient>
                  <linearGradient id="gLabor" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#60a5fa" stopOpacity={0.3}/><stop offset="95%" stopColor="#60a5fa" stopOpacity={0}/></linearGradient>
                  <linearGradient id="gRev" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#22c55e" stopOpacity={0.3}/><stop offset="95%" stopColor="#22c55e" stopOpacity={0}/></linearGradient>
                  <linearGradient id="gLeak" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#fb7185" stopOpacity={0.25}/><stop offset="95%" stopColor="#fb7185" stopOpacity={0}/></linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                <XAxis dataKey="month" stroke="#71717a" tick={{ fontSize: 12 }} />
                <YAxis stroke="#71717a" tick={{ fontSize: 12 }} tickFormatter={(v) => `$${v/1000}k`} />
                <Tooltip contentStyle={{ background: '#18181b', border: '1px solid #3f3f46', borderRadius: 8, color: '#fff' }} formatter={(v) => `$${Number(v ?? 0).toLocaleString()}`} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Area type="monotone" dataKey="revenue" name="Revenue Uplift" stroke="#22c55e" fill="url(#gRev)" strokeWidth={2} />
                <Area type="monotone" dataKey="labor" name="Labor Savings" stroke="#60a5fa" fill="url(#gLabor)" strokeWidth={2} />
                <Area type="monotone" dataKey="waste" name="Waste Reduction" stroke="#facc15" fill="url(#gWaste)" strokeWidth={2} />
                <Area type="monotone" dataKey="leakage" name="Leakage Recovered" stroke="#fb7185" fill="url(#gLeak)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-[#111113] border border-[#27272a] rounded-xl p-5 flex flex-col">
          <h2 className="font-semibold text-white mb-1">Module Status</h2>
          <p className="text-xs text-zinc-500 mb-4">All systems running in simulation mode</p>
          <div className="space-y-2.5 flex-1">
            {[
              { name: 'Demand Intelligence', phase: 'phase1' as const, val: 'Forecasts live', color: 'text-yellow-400' },
              { name: 'Workforce Optimization', phase: 'phase2' as const, val: 'Schedule synced', color: 'text-yellow-400' },
              { name: 'Kitchen Vision', phase: 'phase3' as const, val: '3 cams active', color: 'text-green-400' },
              { name: 'Customer & Revenue', phase: 'phase4' as const, val: 'Segments ready', color: 'text-green-400' },
              { name: 'Voice AI Ordering', phase: 'phase5' as const, val: 'Agent online', color: 'text-green-400' },
              { name: 'Finance & Procurement', phase: 'phase6' as const, val: 'Audit ready', color: 'text-yellow-400' },
              { name: 'IT Ops & Cyber', phase: 'phase7' as const, val: '12 branches OK', color: 'text-green-400' },
            ].map((m) => (
              <button key={m.name} onClick={() => setActivePhase(m.phase)} className="w-full flex items-center justify-between bg-[#18181b] hover:bg-[#1f1f23] border border-[#27272a] rounded-lg px-3 py-2.5 text-left transition-colors">
                <div className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                  <span className="text-sm text-zinc-200">{m.name}</span>
                </div>
                <span className={`text-[11px] ${m.color}`}>{m.val}</span>
              </button>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-[#27272a] flex items-center gap-2 text-green-400">
            <DollarSign size={16} />
            <span className="text-sm font-semibold">${totalAnnualSavings.toLocaleString()}</span>
            <span className="text-xs text-zinc-500">projected annualized ROI</span>
          </div>
        </div>
      </div>
    </div>
  );
}
