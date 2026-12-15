import { Users, Zap, Clock, DollarSign } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { useArkvant } from '../../context/ArkvantContext';

export default function Phase2Workforce() {
  const { volume, setVolume, autoSchedule, setAutoSchedule, laborData } = useArkvant();
  const staticTotal = laborData.reduce((a, b) => a + b.static, 0);
  const aiTotal = laborData.reduce((a, b) => a + b.ai, 0);
  const savedHours = Math.max(0, staticTotal - aiTotal);
  const laborPct = autoSchedule ? Math.max(18, Math.round(28 - savedHours * 0.4)) : 28;
  const monthlySavings = savedHours * 30 * 850; // Rs per hour approx

  return (
    <div className="space-y-5 max-w-[1600px]">
      <div>
        <p className="text-yellow-400 text-xs font-semibold tracking-widest uppercase mb-1">Phase 2</p>
        <h1 className="text-2xl font-bold text-white">Workforce Intelligence & Labor Optimization</h1>
        <p className="text-zinc-400 text-sm mt-1">Match staffing to real demand. Cut idle labor without hurting service speed.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-[#111113] border border-[#27272a] rounded-xl p-4">
          <div className="text-[11px] text-zinc-500 uppercase tracking-wider mb-2">Expected Order Volume</div>
          <div className="flex items-end gap-2 mb-3"><span className="text-3xl font-bold text-yellow-400">{volume}%</span><span className="text-zinc-500 text-sm mb-1">of baseline</span></div>
          <input type="range" min={50} max={150} value={volume} onChange={(e) => setVolume(Number(e.target.value))} className="w-full accent-yellow-400" />
          <div className="flex justify-between text-[10px] text-zinc-500 mt-1"><span>50%</span><span>150%</span></div>
        </div>
        <div className="bg-[#111113] border border-[#27272a] rounded-xl p-4">
          <div className="text-[11px] text-zinc-500 uppercase tracking-wider mb-2">AI Auto-Scheduling</div>
          <button onClick={() => setAutoSchedule(!autoSchedule)} className={`mt-2 w-full py-3 rounded-lg font-semibold border transition-all ${autoSchedule ? 'bg-yellow-400 text-black border-yellow-400' : 'bg-[#18181b] text-zinc-300 border-[#3f3f46]'}`}>
            {autoSchedule ? 'ENABLED' : 'DISABLED'}
          </button>
          <p className="text-[11px] text-zinc-500 mt-2">{autoSchedule ? 'AI is aligning shifts to demand curve.' : 'Using static roster (fixed staffing).'}</p>
        </div>
        <div className="bg-[#111113] border border-[#27272a] rounded-xl p-4">
          <div className="flex items-center gap-2 text-zinc-400 text-[11px] uppercase tracking-wider mb-2"><DollarSign size={14} className="text-green-400" /> Labor Cost</div>
          <div className="text-3xl font-bold text-white">{laborPct}%</div>
          <p className="text-xs text-green-400 mt-2">{autoSchedule ? `↓ ${(28 - laborPct).toFixed(0)} pts vs. static` : 'Static baseline'}</p>
        </div>
        <div className="bg-[#111113] border border-[#27272a] rounded-xl p-4">
          <div className="flex items-center gap-2 text-zinc-400 text-[11px] uppercase tracking-wider mb-2"><Clock size={14} className="text-yellow-400" /> Monthly Savings</div>
          <div className="text-3xl font-bold text-green-400">Rs {(monthlySavings/1000).toFixed(0)}k</div>
          <p className="text-xs text-zinc-500 mt-2">{savedHours} staff-hours saved / day</p>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <div className="xl:col-span-2 bg-[#111113] border border-[#27272a] rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="font-semibold text-white">Hourly Shift Allocation: Static vs. AI Optimized</h2>
              <p className="text-xs text-zinc-500 mt-0.5">Staff count per hour based on forecasted order volume</p>
            </div>
            <div className="flex items-center gap-3 text-xs text-zinc-400">
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded bg-zinc-500" />Static</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded bg-yellow-400" />AI Optimized</span>
            </div>
          </div>
          <div className="h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={laborData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                <XAxis dataKey="hour" stroke="#71717a" tick={{ fontSize: 12 }} />
                <YAxis stroke="#71717a" tick={{ fontSize: 12 }} />
                <Tooltip contentStyle={{ background: '#18181b', border: '1px solid #3f3f46', borderRadius: 8, color: '#fff' }} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="static" name="Static Schedule" fill="#52525b" radius={[4,4,0,0]} />
                <Bar dataKey="ai" name="AI Optimized" fill="#facc15" radius={[4,4,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-[#111113] border border-[#27272a] rounded-xl p-5">
          <h2 className="font-semibold text-white mb-1 flex items-center gap-2"><Zap size={16} className="text-yellow-400" /> AI Scheduling Insights</h2>
          <p className="text-xs text-zinc-500 mb-4">Live recommendations for this branch</p>
          <div className="space-y-3">
            {[
              { t: 'Lunch peak (12-2pm)', d: `Add +${Math.max(1, Math.round(volume/40)-1)} runners. Demand at ${Math.round(80*volume/100)} orders/hr.`, tone: 'border-yellow-400/30' },
              { t: 'Afternoon lull (2-4pm)', d: 'Reduce front counter by 2 staff. Redeploy to prep & cleaning.', tone: 'border-green-400/30' },
              { t: 'Dinner rush (6-8pm)', d: `Keep full kitchen crew. Predicted ${Math.round(95*volume/100)} orders/hr.`, tone: 'border-yellow-400/30' },
              { t: 'Close (10pm)', d: 'Early cut 2 staff. Save overtime without service impact.', tone: 'border-green-400/30' },
            ].map((i) => (
              <div key={i.t} className={`bg-[#18181b] border ${i.tone} rounded-lg p-3`}>
                <div className="text-sm text-white font-medium">{i.t}</div>
                <div className="text-xs text-zinc-400 mt-1 leading-relaxed">{i.d}</div>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-[#27272a] flex items-center gap-2 text-xs text-zinc-400">
            <Users size={14} className="text-yellow-400" /> {autoSchedule ? 'AI schedule applied to POS roster.' : 'Enable AI to apply optimized roster.'}
          </div>
        </div>
      </div>
    </div>
  );
}
