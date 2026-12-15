import { CloudRain, Sun, Snowflake, CloudSun, Sparkles, Send, TrendingUp, AlertTriangle } from 'lucide-react';
import { Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, Bar, ComposedChart, Line } from 'recharts';
import { useArkvant } from '../../context/ArkvantContext';
import type { Weather, DayType } from '../../data/mockSimulationData';

const weatherMeta: { id: Weather; icon: React.ReactNode; label: string }[] = [
  { id: 'Rainy', icon: <CloudRain size={16} />, label: 'Rainy' },
  { id: 'Hot & Dry', icon: <Sun size={16} />, label: 'Hot & Dry' },
  { id: 'Snowy/Cold', icon: <Snowflake size={16} />, label: 'Snowy/Cold' },
  { id: 'Pleasant', icon: <CloudSun size={16} />, label: 'Pleasant' },
];

export default function Phase1Demand() {
  const { weather, setWeather, dayType, setDayType, demandData, offer, deployOffer, deployedOffer, BRANCHES, branch } = useArkvant();
  const wasteRisk = weather === 'Rainy' ? 'High (over-prep risk on cold items)' : weather === 'Hot & Dry' ? 'Medium (melt/hold risk)' : 'Low';
  const wasteColor = weather === 'Rainy' ? 'text-red-400' : weather === 'Hot & Dry' ? 'text-amber-400' : 'text-green-400';

  return (
    <div className="space-y-5 max-w-[1600px]">
      <div>
        <p className="text-yellow-400 text-xs font-semibold tracking-widest uppercase mb-1">Phase 1</p>
        <h1 className="text-2xl font-bold text-white">Demand Intelligence & Forecasting</h1>
        <p className="text-zinc-400 text-sm mt-1">Weather-aware demand prediction with automatic offer generation to cut waste and lift revenue.</p>
      </div>

      <div className="bg-[#111113] border border-[#27272a] rounded-xl p-4 flex flex-wrap gap-4 items-end">
        <div>
          <label className="block text-[11px] text-zinc-500 mb-2 uppercase tracking-wider">Weather Signal</label>
          <div className="flex flex-wrap gap-2">
            {weatherMeta.map((w) => (
              <button key={w.id} onClick={() => setWeather(w.id)}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm border transition-all ${weather === w.id ? 'bg-yellow-400 text-black border-yellow-400 font-semibold' : 'bg-[#18181b] text-zinc-300 border-[#27272a] hover:border-zinc-500'}`}>
                {w.icon}{w.label}
              </button>
            ))}
          </div>
        </div>
        <div>
          <label className="block text-[11px] text-zinc-500 mb-2 uppercase tracking-wider">Day Type</label>
          <div className="flex gap-2">
            {(['Weekday', 'Weekend', 'Holiday'] as DayType[]).map((d) => (
              <button key={d} onClick={() => setDayType(d)}
                className={`px-3 py-2 rounded-lg text-sm border ${dayType === d ? 'bg-white text-black border-white font-semibold' : 'bg-[#18181b] text-zinc-300 border-[#27272a] hover:border-zinc-500'}`}>{d}</button>
            ))}
          </div>
        </div>
        <div className="ml-auto text-right">
          <div className="text-[11px] text-zinc-500 uppercase tracking-wider">Active Branch</div>
          <div className="text-white font-semibold mt-1">{BRANCHES[branch].label}</div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <div className="xl:col-span-2 bg-[#111113] border border-[#27272a] rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="font-semibold text-white">7-Day Demand vs. Prep Forecast</h2>
              <p className="text-xs text-zinc-500 mt-0.5">AI-adjusted for {weather.toLowerCase()} weather · {dayType.toLowerCase()} pattern</p>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <span className="flex items-center gap-1 text-zinc-400"><span className="w-2 h-2 rounded-full bg-yellow-400" />Demand</span>
              <span className="flex items-center gap-1 text-zinc-400"><span className="w-2 h-2 rounded-full bg-white" />Planned Prep</span>
            </div>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={demandData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                <XAxis dataKey="day" stroke="#71717a" tick={{ fontSize: 12 }} />
                <YAxis stroke="#71717a" tick={{ fontSize: 12 }} />
                <Tooltip contentStyle={{ background: '#18181b', border: '1px solid #3f3f46', borderRadius: 8, color: '#fff' }} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Area type="monotone" dataKey="demand" name="Forecasted Demand" stroke="#facc15" fill="rgba(250,204,21,0.18)" strokeWidth={2} />
                <Line type="monotone" dataKey="prep" name="Planned Prep" stroke="#ffffff" strokeWidth={2} dot={{ r: 3 }} />
                <Bar dataKey="gap" name="Gap (Risk)" fill="#3f3f46" radius={[4,4,0,0]} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-[#111113] border border-[#27272a] rounded-xl p-4">
            <div className="flex items-center gap-2 text-amber-400 mb-2"><AlertTriangle size={16} /><span className="font-semibold text-sm">Inventory Waste Alert</span></div>
            <p className="text-sm text-zinc-300">Risk level: <span className={`font-semibold ${wasteColor}`}>{wasteRisk}</span></p>
            <p className="text-xs text-zinc-500 mt-2 leading-relaxed">ARKVANT adjusts prep guidance and pushes targeted offers to convert forecast surplus into revenue.</p>
          </div>

          <div className="bg-gradient-to-b from-yellow-400/10 to-transparent border border-yellow-400/30 rounded-xl p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2 text-yellow-400 font-semibold text-sm"><Sparkles size={16} /> AI Dynamic Offer</div>
              <span className="text-[10px] bg-yellow-400 text-black font-bold px-2 py-0.5 rounded-full">{offer.tag}</span>
            </div>
            <h3 className="text-white font-bold text-lg leading-tight">{offer.title}</h3>
            <div className="flex flex-wrap gap-1.5 mt-3">
              {offer.items.map((it) => <span key={it} className="text-[11px] bg-[#18181b] border border-[#3f3f46] text-zinc-200 px-2 py-1 rounded">{it}</span>)}
            </div>
            <div className="mt-3 flex items-center gap-2">
              <span className="text-green-400 font-bold text-lg">{offer.discount}</span>
              <span className="text-[11px] text-zinc-500">| {offer.channel}</span>
            </div>
            <p className="text-xs text-zinc-400 mt-3 leading-relaxed">{offer.reason}</p>
            <button onClick={deployOffer} className="mt-4 w-full flex items-center justify-center gap-2 bg-yellow-400 hover:bg-yellow-300 text-black font-semibold py-2.5 rounded-lg transition-colors">
              <Send size={15} /> Deploy Offer to App & POS
            </button>
            {deployedOffer && <p className="mt-2 text-[11px] text-green-400 flex items-center gap-1"><TrendingUp size={12} /> {deployedOffer}</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
