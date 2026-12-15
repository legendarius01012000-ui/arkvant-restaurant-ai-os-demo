import { Mic, Play, Volume2, ShoppingCart, Bot, User } from 'lucide-react';
import { useArkvant } from '../../context/ArkvantContext';
import type { VoiceScenarioId } from '../../data/mockSimulationData';

export default function Phase5Voice() {
  const { scenario, setScenario, playScenario, playingScenario, scenarioStep, voiceScenarios } = useArkvant();
  const sc = voiceScenarios[scenario];
  const visibleLines = sc.lines.slice(0, scenarioStep);
  const visibleTicket = scenarioStep >= 2 ? sc.ticket.slice(0, Math.min(sc.ticket.length, Math.ceil((scenarioStep / sc.lines.length) * sc.ticket.length))) : [];
  const shownTotal = visibleTicket.reduce((a, b) => a + b.price, 0);

  return (
    <div className="space-y-5 max-w-[1600px]">
      <div>
        <p className="text-yellow-400 text-xs font-semibold tracking-widest uppercase mb-1">Phase 5</p>
        <h1 className="text-2xl font-bold text-white">Voice AI & Conversational Ordering</h1>
        <p className="text-zinc-400 text-sm mt-1">Bilingual, noise-tolerant drive-thru ordering with smart upsells synced to POS in real time.</p>
      </div>

      <div className="flex flex-wrap gap-2 items-center">
        {(Object.keys(voiceScenarios) as VoiceScenarioId[]).map((id) => (
          <button key={id} onClick={() => { setScenario(id); }}
            className={`px-4 py-2 rounded-lg text-sm border ${scenario === id ? 'bg-yellow-400 text-black border-yellow-400 font-semibold' : 'bg-[#18181b] text-zinc-300 border-[#27272a] hover:border-zinc-500'}`}>
            {voiceScenarios[id].label}
          </button>
        ))}
        <button onClick={() => playScenario(scenario)} disabled={playingScenario}
          className="ml-auto flex items-center gap-2 bg-white text-black hover:bg-zinc-200 disabled:opacity-50 px-4 py-2 rounded-lg text-sm font-semibold">
          <Play size={15} /> {playingScenario ? 'Playing...' : 'Play Simulated Call'}
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-5 gap-4">
        <div className="xl:col-span-3 bg-[#111113] border border-[#27272a] rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2 text-white font-semibold"><Volume2 size={16} className="text-yellow-400" /> Live Voice Transcript</div>
            <div className="flex items-center gap-2">
              {playingScenario && <span className="text-[11px] text-green-400 flex items-center gap-1"><span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />listening</span>}
              <span className="text-[11px] text-zinc-500 font-mono">ARKVANT-VOICE-AI</span>
            </div>
          </div>

          {/* waveform */}
          <div className="h-14 bg-[#0a0a0c] border border-[#27272a] rounded-lg mb-4 flex items-end justify-center gap-1 px-4 py-2 overflow-hidden">
            {Array.from({ length: 48 }).map((_, i) => (
              <div key={i} className="w-1.5 bg-yellow-400/80 rounded-t wave-bar" style={{ height: `${20 + (Math.sin(i * 0.7) + 1) * 35}%`, animationDelay: `${i * 0.04}s`, animationPlayState: playingScenario ? 'running' : 'paused', opacity: playingScenario ? 1 : 0.25 }} />
            ))}
          </div>

          <div className="space-y-3 min-h-[300px]">
            {visibleLines.length === 0 && <div className="text-sm text-zinc-500 text-center py-10">Press "Play Simulated Call" to hear ARKVANT handle this scenario.</div>}
            {visibleLines.map((line, i) => (
              <div key={i} className={`flex gap-3 ${line.from === 'ai' ? '' : 'justify-end'}`}>
                {line.from === 'ai' && <div className="w-8 h-8 rounded-full bg-yellow-400/15 border border-yellow-400/40 flex items-center justify-center text-yellow-400 shrink-0"><Bot size={15} /></div>}
                <div className={`max-w-[80%] rounded-xl px-4 py-3 text-sm leading-relaxed ${line.from === 'ai' ? 'bg-[#18181b] border border-[#27272a] text-zinc-100' : 'bg-yellow-400 text-black'}`}>
                  <div className={`text-[10px] font-semibold mb-1 uppercase tracking-wider ${line.from === 'ai' ? 'text-yellow-400' : 'text-black/60'}`}>{line.from === 'ai' ? 'ARKVANT AI' : 'Customer'}</div>
                  {line.text}
                </div>
                {line.from === 'customer' && <div className="w-8 h-8 rounded-full bg-white/10 border border-[#3f3f46] flex items-center justify-center text-white shrink-0"><User size={15} /></div>}
              </div>
            ))}
          </div>
        </div>

        <div className="xl:col-span-2 bg-[#111113] border border-[#27272a] rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-white flex items-center gap-2"><ShoppingCart size={16} className="text-yellow-400" /> Live POS Ticket</h2>
            <span className="text-[10px] bg-green-400/10 text-green-400 px-2 py-0.5 rounded-full border border-green-400/20">SYNCED</span>
          </div>
          <div className="bg-[#0a0a0c] border border-[#27272a] rounded-lg p-4 min-h-[260px]">
            <div className="text-[11px] text-zinc-500 font-mono mb-3 pb-2 border-b border-[#27272a]">ORDER #AUTO-{scenario.toUpperCase()}-001</div>
            {visibleTicket.length === 0 ? (
              <div className="text-sm text-zinc-600 py-8 text-center">Ticket will build as the call plays...</div>
            ) : (
              <div className="space-y-2">
                {visibleTicket.map((item, i) => (
                  <div key={i} className="flex items-center justify-between text-sm">
                    <span className="text-zinc-200">{item.item}</span>
                    <span className="text-white font-mono">Rs {item.price}</span>
                  </div>
                ))}
              </div>
            )}
            <div className="mt-4 pt-3 border-t border-dashed border-[#3f3f46] flex items-center justify-between">
              <span className="text-sm font-semibold text-zinc-300">Total</span>
              <span className="text-xl font-bold text-yellow-400">Rs {shownTotal}</span>
            </div>
          </div>
          <div className="mt-4 space-y-2">
            <div className="bg-[#18181b] border border-[#27272a] rounded-lg p-3">
              <div className="text-[11px] text-zinc-500 uppercase tracking-wider">AI Note</div>
              <div className="text-sm text-zinc-200 mt-1">{sc.note}</div>
            </div>
            <div className="flex items-center gap-2 text-xs text-green-400">
              <Mic size={13} /> Noise filtering + bilingual NLU active
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
