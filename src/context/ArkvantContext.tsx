import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  BRANCHES, PHASE_META, anomalyByCam, branchStatuses, cameras, camScenes, getDemandData, getLaborData, getOffer,
  invoices, overviewKpis, roiTrend, segments, selfHealingScript, voiceScenarios,
} from '../data/mockSimulationData';
import type { BranchId, CamId, DayType, PhaseId, SegmentId, VoiceScenarioId, Weather } from '../data/mockSimulationData';

export type ChatMsg = { role: 'user' | 'assistant'; text: string; ts: number };

type Ctx = {
  activePhase: PhaseId; setActivePhase: (p: PhaseId) => void;
  branch: BranchId; setBranch: (b: BranchId) => void;
  weather: Weather; setWeather: (w: Weather) => void;
  dayType: DayType; setDayType: (d: DayType) => void;
  volume: number; setVolume: (n: number) => void;
  autoSchedule: boolean; setAutoSchedule: (v: boolean) => void;
  activeCam: CamId; setActiveCam: (c: CamId) => void;
  anomaly: { cam: CamId; active: boolean } | null; triggerAnomaly: (cam?: CamId) => void; clearAnomaly: () => void;
  segment: SegmentId; setSegment: (s: SegmentId) => void;
  scenario: VoiceScenarioId; setScenario: (s: VoiceScenarioId) => void;
  playingScenario: boolean; playScenario: (s?: VoiceScenarioId) => void;
  scenarioStep: number;
  invoiceAudited: boolean; runAudit: () => void; resetAudit: () => void;
  itEvent: 'none' | 'outage' | 'ddos'; triggerIT: (kind?: 'outage' | 'ddos') => void; resetIT: () => void;
  itLog: string[]; branchGrid: typeof branchStatuses;
  deployedOffer: string | null; deployOffer: () => void;
  totalAnnualSavings: number;
  demandData: ReturnType<typeof getDemandData>;
  offer: ReturnType<typeof getOffer>;
  laborData: ReturnType<typeof getLaborData>;
  kpis: typeof overviewKpis; roi: typeof roiTrend;
  chat: ChatMsg[]; pushChat: (role: ChatMsg['role'], text: string) => void;
  listening: boolean; setListening: (v: boolean) => void;
  speaking: boolean; setSpeaking: (v: boolean) => void;
  apiKey: string; setApiKey: (k: string) => void;
  handleCommand: (text: string) => string;
  explainPhase: (p?: PhaseId) => string;
  // exposed data
  PHASE_META: typeof PHASE_META; BRANCHES: typeof BRANCHES; cameras: typeof cameras; camScenes: typeof import('../data/mockSimulationData').camScenes;
  anomalyByCam: typeof anomalyByCam; segments: typeof segments; voiceScenarios: typeof voiceScenarios; invoices: typeof invoices;
};

const ArkvantContext = createContext<Ctx | null>(null);
export const useArkvant = () => {
  const c = useContext(ArkvantContext);
  if (!c) throw new Error('useArkvant must be used within provider');
  return c;
};

// format helper reserved for future currency display
void ((n: number, symbol: string) => symbol + n.toLocaleString());

export function ArkvantProvider({ children }: { children: React.ReactNode }) {
  const [activePhase, setActivePhase] = useState<PhaseId>('overview');
  const [branch, setBranch] = useState<BranchId>('karachi');
  const [weather, setWeather] = useState<Weather>('Rainy');
  const [dayType, setDayType] = useState<DayType>('Weekend');
  const [volume, setVolume] = useState(100);
  const [autoSchedule, setAutoSchedule] = useState(true);
  const [activeCam, setActiveCam] = useState<CamId>('assembly');
  const [anomaly, setAnomaly] = useState<{ cam: CamId; active: boolean } | null>(null);
  const [segment, setSegment] = useState<SegmentId>('vip');
  const [scenario, setScenario] = useState<VoiceScenarioId>('urdu');
  const [playingScenario, setPlayingScenario] = useState(false);
  const [scenarioStep, setScenarioStep] = useState(0);
  const [invoiceAudited, setInvoiceAudited] = useState(false);
  const [itEvent, setItEvent] = useState<'none' | 'outage' | 'ddos'>('none');
  const [itLog, setItLog] = useState<string[]>(['[--:--.---] System nominal. Monitoring 12 branches / 34 POS terminals.']);
  const [branchGrid, setBranchGrid] = useState(branchStatuses);
  const [deployedOffer, setDeployedOffer] = useState<string | null>(null);
  const [chat, setChat] = useState<ChatMsg[]>([
    { role: 'assistant', text: "I'm ARKVANT Co-Pilot. Ask me to navigate phases, change weather/branch, trigger alerts, or explain ROI. Try: \"Set weather to rainy in Karachi\".", ts: Date.now() },
  ]);
  const [listening, setListening] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [apiKey, setApiKey] = useState('');

  const demandData = useMemo(() => getDemandData(weather, dayType, branch), [weather, dayType, branch]);
  const offer = useMemo(() => getOffer(weather, branch), [weather, branch]);
  const laborData = useMemo(() => getLaborData(volume, autoSchedule), [volume, autoSchedule]);

  const totalAnnualSavings = 128000 + 214000 + 342000 + 96000; // from kpis

  const pushChat = (role: ChatMsg['role'], text: string) => setChat((c) => [...c.slice(-40), { role, text, ts: Date.now() }]);

  const deployOffer = () => {
    const msg = `${offer.title} deployed to ${offer.channel} for ${BRANCHES[branch].label}.`;
    setDeployedOffer(msg);
    pushChat('assistant', `Offer deployed: ${offer.title} (${offer.discount}) to ${offer.channel}.`);
  };

  const triggerAnomaly = (cam?: CamId) => {
    const target = cam || activeCam;
    setActiveCam(target);
    setAnomaly({ cam: target, active: true });
    setActivePhase('phase3');
  };
  const clearAnomaly = () => setAnomaly(null);

  const playScenario = (s?: VoiceScenarioId) => {
    const target = s || scenario;
    setScenario(target);
    setScenarioStep(0);
    setPlayingScenario(true);
    setActivePhase('phase5');
  };

  useEffect(() => {
    if (!playingScenario) return;
    const lines = voiceScenarios[scenario].lines.length;
    if (scenarioStep >= lines) { setPlayingScenario(false); return; }
    const t = setTimeout(() => setScenarioStep((n) => n + 1), 1200);
    return () => clearTimeout(t);
  }, [playingScenario, scenarioStep, scenario]);

  const runAudit = () => { setInvoiceAudited(true); setActivePhase('phase6'); };
  const resetAudit = () => setInvoiceAudited(false);

  const resetIT = () => { setItEvent('none'); setItLog(['[--:--.---] System nominal. Monitoring 12 branches / 34 POS terminals.']); setBranchGrid(branchStatuses); };
  const triggerIT = (kind: 'outage' | 'ddos' = 'outage') => {
    setActivePhase('phase7');
    setItEvent(kind);
    setItLog([]);
    setBranchGrid((prev) => prev.map((b) => b.name === 'Karachi - Clifton' ? { ...b, pos: 'DEGRADED', latency: 'TIMEOUT', load: 0 } : b));
    // staged log playback
    selfHealingScript.forEach((line, i) => {
      setTimeout(() => {
        setItLog((l) => [...l, (kind === 'ddos' ? line : line.replace('DDoS signature matched (SYN flood). Edge WAF rule auto-applied.', 'Network congestion detected. QoS failover rule auto-applied.')).replace('[00:00.000]', `[00:0${Math.floor(i/3)}.${(i*120).toString().padStart(3,'0')}]`)]);
        if (i === selfHealingScript.length - 1) {
          setBranchGrid((prev) => prev.map((b) => b.name === 'Karachi - Clifton' ? { ...b, pos: 'Online', latency: '26ms', load: 61 } : b));
        }
      }, 500 + i * 700);
    });
  };

  const explainPhase = (p: PhaseId = activePhase) => {
    const meta = PHASE_META.find((m) => m.id === p) || PHASE_META[0];
    return `${meta.label}: ${meta.business} ROI: ${meta.roi}`;
  };

  const handleCommand = (raw: string): string => {
    const t = raw.toLowerCase().trim();
    const replyParts: string[] = [];

    // navigation
    const phaseMap: { k: string[]; id: PhaseId }[] = [
      { k: ['overview', 'dashboard', 'executive'], id: 'overview' },
      { k: ['phase 1', 'demand', 'forecast'], id: 'phase1' },
      { k: ['phase 2', 'workforce', 'labor', 'staff'], id: 'phase2' },
      { k: ['phase 3', 'kitchen', 'vision', 'camera'], id: 'phase3' },
      { k: ['phase 4', 'customer', 'revenue', 'churn', 'personal'], id: 'phase4' },
      { k: ['phase 5', 'voice', 'ordering', 'drive'], id: 'phase5' },
      { k: ['phase 6', 'finance', 'invoice', 'procurement', 'supply'], id: 'phase6' },
      { k: ['phase 7', 'it', 'cyber', 'security', 'outage', 'self-heal', 'infrastructure'], id: 'phase7' },
    ];
    for (const p of phaseMap) {
      if (p.k.some((k) => t.includes(k)) && (t.includes('go to') || t.includes('open') || t.includes('show') || t.includes('switch') || t.includes('navigate') || t.startsWith('phase'))) {
        setActivePhase(p.id);
        const meta = PHASE_META.find((m) => m.id === p.id)!;
        replyParts.push(`Opened ${meta.label}. ${meta.business}`);
        break;
      }
    }

    // branch
    if (t.includes('karachi')) { setBranch('karachi'); replyParts.push('Branch set to Karachi - Clifton.'); }
    else if (t.includes('lahore')) { setBranch('lahore'); replyParts.push('Branch set to Lahore - Gulberg.'); }
    else if (t.includes('islamabad')) { setBranch('islamabad'); replyParts.push('Branch set to Islamabad - F-7.'); }
    else if (t.includes('dubai')) { setBranch('dubai'); replyParts.push('Branch set to Dubai - Marina.'); }

    // weather
    if (t.includes('rain')) { setWeather('Rainy'); setActivePhase('phase1'); const o = getOffer('Rainy', t.includes('lahore')?'lahore':t.includes('islamabad')?'islamabad':t.includes('dubai')?'dubai':branch); replyParts.push(`Weather set to Rainy. Demand shifted to hot snacks & chai. AI offer generated: ${o.title} (${o.discount}).`); }
    else if (t.includes('hot') || t.includes('dry') || t.includes('heat')) { setWeather('Hot & Dry'); setActivePhase('phase1'); const b = t.includes('lahore')?'lahore':t.includes('islamabad')?'islamabad':t.includes('dubai')?'dubai':branch; const o = getOffer('Hot & Dry', b as BranchId); replyParts.push(`Weather set to Hot & Dry. Cold drink & ice cream demand spiking. AI offer generated: ${o.title} (${o.discount}).`); }
    else if (t.includes('snow') || t.includes('cold')) { setWeather('Snowy/Cold'); setActivePhase('phase1'); replyParts.push('Weather set to Snowy/Cold. Comfort food demand increased; hot soup & coffee offer generated.'); }
    else if (t.includes('pleasant') || t.includes('normal weather')) { setWeather('Pleasant'); setActivePhase('phase1'); replyParts.push('Weather set to Pleasant. Balanced demand; family bundle offer generated.'); }

    // day type
    if (t.includes('weekend')) { setDayType('Weekend'); replyParts.push('Day type set to Weekend.'); }
    else if (t.includes('holiday')) { setDayType('Holiday'); replyParts.push('Day type set to Holiday.'); }
    else if (t.includes('weekday')) { setDayType('Weekday'); replyParts.push('Day type set to Weekday.'); }

    // anomaly
    if (t.includes('kitchen') && (t.includes('anomaly') || t.includes('alert') || t.includes('trigger') || t.includes('simulate'))) {
      triggerAnomaly(); replyParts.push('Kitchen anomaly simulated. Switched to Phase 3 and flagged a live issue for operator action.');
    }

    // IT
    if ((t.includes('pos') && (t.includes('outage') || t.includes('down') || t.includes('fail'))) || (t.includes('cyber') || t.includes('ddos') || t.includes('attack'))) {
      const kind = (t.includes('ddos') || t.includes('cyber') || t.includes('attack')) ? 'ddos' : 'outage';
      triggerIT(kind); replyParts.push(kind === 'ddos' ? 'DDoS/attack scenario triggered. Switched to Phase 7 — watch the AI self-healing log mitigate in real time.' : 'POS outage simulated at Karachi-Clifton. Switched to Phase 7 — AI is failing over and syncing orders automatically.');
    }

    // audit
    if (t.includes('audit') || (t.includes('invoice') && t.includes('run'))) { runAudit(); replyParts.push('Invoice audit running. Switched to Phase 6. Overcharges are highlighted in red with recoverable amounts.'); }

    // voice scenario
    if (t.includes('play') && (t.includes('call') || t.includes('scenario') || t.includes('voice'))) {
      const s: VoiceScenarioId = t.includes('urdu') ? 'urdu' : t.includes('upsell') ? 'upsell' : t.includes('noisy') ? 'noisy' : scenario;
      playScenario(s); replyParts.push(`Playing ${voiceScenarios[s].label} in Phase 5.`);
    }

    // explain
    if (t.includes('explain') || t.includes('what is this') || t.includes('roi') || t.includes('business value')) {
      replyParts.push(explainPhase(activePhase));
    }

    // deploy offer
    if (t.includes('deploy') && t.includes('offer')) { deployOffer(); replyParts.push(`Deploying current offer: ${offer.title}.`); }

    if (replyParts.length === 0) {
      // generic helpful response
      if (t.includes('hello') || t.includes('hi') || t.includes('hey')) return "Hello. I'm ARKVANT Co-Pilot. I can navigate modules, change weather/branch, trigger simulations, and explain ROI. Try: 'Set weather to hot in Dubai' or 'Simulate cyber attack'.";
      return `I can control the demo. Try: "Go to phase 1", "Set weather to rainy in Karachi", "Trigger kitchen alert", "Simulate POS outage", "Run invoice audit", or "Explain this module". Current: ${PHASE_META.find(m=>m.id===activePhase)?.label}.`;
    }
    return replyParts.join(' ');
  };

  const value: Ctx = {
    activePhase, setActivePhase, branch, setBranch, weather, setWeather, dayType, setDayType,
    volume, setVolume, autoSchedule, setAutoSchedule, activeCam, setActiveCam,
    anomaly, triggerAnomaly, clearAnomaly, segment, setSegment, scenario, setScenario,
    playingScenario, playScenario, scenarioStep, invoiceAudited, runAudit, resetAudit,
    itEvent, triggerIT, resetIT, itLog, branchGrid, deployedOffer, deployOffer,
    totalAnnualSavings, demandData, offer, laborData, kpis: overviewKpis, roi: roiTrend,
    chat, pushChat, listening, setListening, speaking, setSpeaking, apiKey, setApiKey,
    handleCommand, explainPhase, PHASE_META, BRANCHES, cameras,
    camScenes, anomalyByCam, segments, voiceScenarios, invoices,
  };

  return <ArkvantContext.Provider value={value}>{children}</ArkvantContext.Provider>;
}
