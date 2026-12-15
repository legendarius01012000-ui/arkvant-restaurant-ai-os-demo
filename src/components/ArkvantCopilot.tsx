import { useEffect, useRef, useState } from 'react';
import { Bot, Send, Mic, MicOff, X, Settings, Volume2, Sparkles } from 'lucide-react';
import { useArkvant } from '../context/ArkvantContext';

declare global {
  interface Window {
    webkitSpeechRecognition?: any;
    SpeechRecognition?: any;
  }
}

export default function ArkvantCopilot() {
  const { chat, pushChat, handleCommand, listening, setListening, speaking, setSpeaking, apiKey, setApiKey, activePhase, PHASE_META } = useArkvant();
  const [open, setOpen] = useState(true);
  const [input, setInput] = useState('');
  const [showSettings, setShowSettings] = useState(false);
  const [draftKey, setDraftKey] = useState(apiKey);
  const [voiceSupported, setVoiceSupported] = useState(true);
  const [interim, setInterim] = useState('');
  const recognitionRef = useRef<any>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const submitRef = useRef<(t: string) => void>(() => {});

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [chat, open]);

  useEffect(() => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { setVoiceSupported(false); return; }
    const rec = new SR();
    rec.continuous = false;
    rec.interimResults = true;
    rec.lang = 'en-US';
    rec.onresult = (e: any) => {
      let final = '';
      let inter = '';
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const t = e.results[i][0].transcript;
        if (e.results[i].isFinal) final += t;
        else inter += t;
      }
      setInterim(inter);
      if (final.trim()) {
        setInput('');
        setInterim('');
        submitRef.current(final.trim());
      }
    };
    rec.onerror = () => { setListening(false); setInterim(''); };
    rec.onend = () => { setListening(false); setInterim(''); };
    recognitionRef.current = rec;
  }, []); // eslint-disable-line

  const speak = (text: string) => {
    try {
      if (!('speechSynthesis' in window)) return;
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.rate = 1.02;
      u.pitch = 1;
      u.onstart = () => setSpeaking(true);
      u.onend = () => setSpeaking(false);
      u.onerror = () => setSpeaking(false);
      window.speechSynthesis.speak(u);
    } catch { /* ignore */ }
  };

  const callLLM = async (userText: string, localReply: string): Promise<string> => {
    if (!apiKey.trim()) return localReply;
    const meta = PHASE_META.find(p => p.id === activePhase);
    const sys = `You are ARKVANT Co-Pilot for a restaurant chain AI OS demo. Current phase: ${meta?.label}. Current phase business value: ${meta?.business}. ROI: ${meta?.roi}. 
The app has already executed the user's command locally. Give a concise, helpful spoken reply (2-4 sentences max) confirming what was done and the business impact. Do not mention JSON or internal tools.`;
    try {
      if (apiKey.trim().startsWith('AIza')) {
        const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey.trim()}`, {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ contents: [{ role: 'user', parts: [{ text: sys + '\n\nUser: ' + userText }] }] })
        });
        const j = await r.json();
        const text = j?.candidates?.[0]?.content?.parts?.[0]?.text;
        return text || localReply;
      } else {
        const r = await fetch('https://api.openai.com/v1/chat/completions', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${apiKey.trim()}` },
          body: JSON.stringify({ model: 'gpt-4o-mini', messages: [{ role: 'system', content: sys }, { role: 'user', content: userText }], temperature: 0.4, max_tokens: 180 })
        });
        const j = await r.json();
        const text = j?.choices?.[0]?.message?.content;
        return text || localReply;
      }
    } catch {
      return localReply;
    }
  };

  const submitText = async (text: string) => {
    const t = text.trim();
    if (!t) return;
    pushChat('user', t);
    const localReply = handleCommand(t); // mutates app state
    if (apiKey.trim()) {
      // show local immediately, then upgrade with LLM
      pushChat('assistant', localReply);
      speak(localReply);
      const better = await callLLM(t, localReply);
      if (better && better !== localReply) {
        pushChat('assistant', better);
        speak(better);
      }
    } else {
      pushChat('assistant', localReply);
      speak(localReply);
    }
  };
  submitRef.current = submitText;

  const toggleMic = () => {
    const rec = recognitionRef.current;
    if (!rec) return;
    if (listening) {
      rec.stop();
      setListening(false);
    } else {
      try {
        setInterim('');
        rec.start();
        setListening(true);
      } catch {
        setListening(false);
      }
    }
  };

  const quick = [
    'Explain this module',
    'Set weather to rainy in Karachi',
    'Simulate kitchen alert',
    'Simulate POS outage',
  ];

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {open && (
        <div className="w-[380px] max-w-[calc(100vw-2rem)] h-[560px] max-h-[calc(100vh-7rem)] bg-[#0f0f11] border border-[#3f3f46] rounded-2xl shadow-2xl shadow-black/60 flex flex-col overflow-hidden" style={{ animation: 'slideUp .18s ease-out' }}>
          <div className="px-4 py-3 border-b border-[#27272a] bg-[#141416] flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-lg bg-yellow-400 text-black flex items-center justify-center relative">
                <Bot size={18} />
                <span className={`absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2 border-[#141416] ${speaking ? 'bg-yellow-400' : listening ? 'bg-red-400 animate-pulse' : 'bg-green-400'}`} />
              </div>
              <div>
                <div className="text-sm font-semibold text-white leading-none">ARKVANT Co-Pilot</div>
                <div className="text-[10px] text-zinc-500 mt-1">{listening ? 'Listening...' : speaking ? 'Speaking...' : apiKey.trim() ? 'LLM mode + local actions' : 'Voice + command mode'}</div>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button onClick={() => { setShowSettings(s => !s); setDraftKey(apiKey); }} className="p-2 text-zinc-400 hover:text-white hover:bg-white/5 rounded-lg" title="Settings"><Settings size={15} /></button>
              <button onClick={() => setOpen(false)} className="p-2 text-zinc-400 hover:text-white hover:bg-white/5 rounded-lg"><X size={16} /></button>
            </div>
          </div>

          {showSettings && (
            <div className="p-3 border-b border-[#27272a] bg-[#111113] space-y-2">
              <div className="text-[11px] text-zinc-400">Optional LLM API key (OpenAI `sk-...` or Gemini `AIza...`). Leave empty for zero-API local mode.</div>
              <div className="flex gap-2">
                <input value={draftKey} onChange={(e) => setDraftKey(e.target.value)} type="password" placeholder="Paste API key (optional)"
                  className="flex-1 bg-[#18181b] border border-[#3f3f46] rounded-lg px-3 py-2 text-xs text-white placeholder:text-zinc-600 focus:outline-none focus:border-yellow-400/60" />
                <button onClick={() => { setApiKey(draftKey.trim()); setShowSettings(false); pushChat('assistant', draftKey.trim() ? 'LLM mode enabled. I will use the API for richer replies while still controlling the app.' : 'Switched to zero-API local mode.'); }}
                  className="px-3 py-2 bg-yellow-400 text-black text-xs font-semibold rounded-lg">Save</button>
              </div>
            </div>
          )}

          <div className="flex-1 overflow-y-auto p-3 space-y-3">
            {chat.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                {m.role === 'assistant' && <div className="w-6 h-6 rounded bg-yellow-400/15 text-yellow-400 flex items-center justify-center mr-2 mt-0.5 shrink-0"><Sparkles size={12} /></div>}
                <div className={`max-w-[85%] px-3 py-2.5 rounded-xl text-[13px] leading-relaxed ${m.role === 'user' ? 'bg-yellow-400 text-black rounded-br-sm' : 'bg-[#1a1a1d] border border-[#2a2a2e] text-zinc-100 rounded-bl-sm'}`}>
                  {m.text}
                </div>
              </div>
            ))}
            {interim && (
              <div className="flex justify-end"><div className="max-w-[85%] px-3 py-2 rounded-xl text-[13px] bg-yellow-400/20 text-yellow-200 border border-yellow-400/30 italic">{interim}...</div></div>
            )}
            <div ref={endRef} />
          </div>

          <div className="px-3 pb-2 flex gap-1.5 flex-wrap">
            {quick.map((q) => (
              <button key={q} onClick={() => submitText(q)} className="text-[10px] px-2 py-1 rounded-full bg-[#18181b] border border-[#303034] text-zinc-400 hover:text-white hover:border-zinc-500 transition-colors">{q}</button>
            ))}
          </div>

          <div className="p-3 border-t border-[#27272a] bg-[#111113]">
            <div className="flex items-center gap-2">
              <button onClick={toggleMic} disabled={!voiceSupported}
                className={`p-2.5 rounded-lg border transition-all ${listening ? 'bg-red-500/15 border-red-500/50 text-red-400' : 'bg-[#18181b] border-[#3f3f46] text-zinc-300 hover:text-white hover:border-zinc-500'} disabled:opacity-40`}
                title={voiceSupported ? (listening ? 'Stop listening' : 'Voice input') : 'Voice not supported in this browser'}>
                {listening ? <MicOff size={17} /> : <Mic size={17} />}
              </button>
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') { submitText(input); setInput(''); } }}
                placeholder={listening ? 'Listening...' : 'Ask ARKVANT to control the demo...'}
                className="flex-1 bg-[#18181b] border border-[#3f3f46] rounded-lg px-3 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-yellow-400/60"
              />
              <button onClick={() => { submitText(input); setInput(''); }} className="p-2.5 rounded-lg bg-yellow-400 text-black hover:bg-yellow-300 transition-colors">
                <Send size={17} />
              </button>
            </div>
            <div className="mt-2 flex items-center justify-between text-[10px] text-zinc-600">
              <span className="flex items-center gap-1"><Volume2 size={10} /> Voice replies {('speechSynthesis' in window) ? 'on' : 'unavailable'}</span>
              <span>{voiceSupported ? 'Mic ready' : 'Mic unsupported (use Chrome/Edge)'}</span>
            </div>
          </div>
        </div>
      )}

      {!open && (
        <button onClick={() => setOpen(true)} className="group flex items-center gap-3 bg-yellow-400 hover:bg-yellow-300 text-black font-semibold pl-4 pr-5 py-3 rounded-full shadow-lg shadow-yellow-400/20 transition-all">
          <div className="relative">
            <Bot size={20} />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-green-500 rounded-full border border-yellow-400" />
          </div>
          <span className="text-sm">ARKVANT Co-Pilot</span>
        </button>
      )}
    </div>
  );
}
