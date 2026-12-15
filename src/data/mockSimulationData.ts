export type PhaseId = 'overview' | 'phase1' | 'phase2' | 'phase3' | 'phase4' | 'phase5' | 'phase6' | 'phase7';
export type Weather = 'Rainy' | 'Hot & Dry' | 'Snowy/Cold' | 'Pleasant';
export type DayType = 'Weekday' | 'Weekend' | 'Holiday';
export type BranchId = 'karachi' | 'lahore' | 'islamabad' | 'dubai';

export const BRANCHES: Record<BranchId, { id: BranchId; label: string; city: string; currency: string; symbol: string; pos: number }> = {
  karachi: { id: 'karachi', label: 'Karachi - Clifton', city: 'Karachi', currency: 'PKR', symbol: 'Rs ', pos: 4 },
  lahore: { id: 'lahore', label: 'Lahore - Gulberg', city: 'Lahore', currency: 'PKR', symbol: 'Rs ', pos: 3 },
  islamabad: { id: 'islamabad', label: 'Islamabad - F-7', city: 'Islamabad', currency: 'PKR', symbol: 'Rs ', pos: 3 },
  dubai: { id: 'dubai', label: 'Dubai - Marina', city: 'Dubai', currency: 'AED', symbol: 'AED ', pos: 2 },
};

export const PHASE_META: { id: PhaseId; label: string; short: string; roi: string; business: string }[] = [
  { id: 'overview', label: 'Executive ROI Overview', short: 'Overview', roi: 'Consolidated ROI across all 7 AI modules.', business: 'A single command view of savings, uplift, and leakage recovery across the chain.' },
  { id: 'phase1', label: 'Phase 1: Demand Intelligence', short: 'Demand & Forecasting', roi: '8-15% less food waste, 4-9% higher sell-through.', business: 'Forecasts demand by weather, location, and day type; auto-creates offers to move inventory before it becomes waste.' },
  { id: 'phase2', label: 'Phase 2: Workforce Intelligence', short: 'Labor Optimization', roi: '10-18% labor cost reduction with better service levels.', business: 'Aligns staffing to forecasted order volume so you stop overstaffing slow hours and understaffing peaks.' },
  { id: 'phase3', label: 'Phase 3: Kitchen Intelligence', short: 'Computer Vision', roi: '30-50% fewer order errors, faster prep times.', business: 'Computer vision watches prep, packing, and hygiene in real time to catch mistakes before customers do.' },
  { id: 'phase4', label: 'Phase 4: Customer & Revenue', short: 'CX & Personalization', roi: '12-25% uplift in repeat visits and promo conversion.', business: 'Uses customer behavior to predict churn and generate personalized offers that actually convert.' },
  { id: 'phase5', label: 'Phase 5: Voice AI Ordering', short: 'Voice Ordering', roi: '20-35% more upsells, lower drive-thru abandonment.', business: 'Handles noisy and bilingual drive-thru orders, pushes smart upsells, and syncs tickets to POS automatically.' },
  { id: 'phase6', label: 'Phase 6: Finance & Supply Chain', short: 'Finance & Procurement', roi: '2-5% leakage recovered from invoices and contracts.', business: 'Audits vendor invoices against contracts to flag overcharges and recover hidden margin leakage.' },
  { id: 'phase7', label: 'Phase 7: IT Ops & Cybersecurity', short: 'IT Ops & Self-Healing', roi: '99.9% uptime, minutes-to-recovery vs hours.', business: 'Monitors all branches, detects POS outages/DDOS threats, and self-heals infrastructure without human intervention.' },
];

export const overviewKpis = [
  { key: 'waste', label: 'Food Waste Reduction', value: 14.2, suffix: '%', money: 128000, note: 'vs. last quarter' },
  { key: 'labor', label: 'Labor Savings', value: 16.8, suffix: '%', money: 214000, note: 'optimized scheduling' },
  { key: 'revenue', label: 'Revenue Uplift', value: 11.4, suffix: '%', money: 342000, note: 'AI offers & upsells' },
  { key: 'leakage', label: 'Leakage Recovered', value: 3.6, suffix: '%', money: 96000, note: 'invoice & contract audits' },
];

export const roiTrend = [
  { month: 'Jan', waste: 22000, labor: 28000, revenue: 30000, leakage: 8000 },
  { month: 'Feb', waste: 26000, labor: 32000, revenue: 36000, leakage: 10000 },
  { month: 'Mar', waste: 31000, labor: 38000, revenue: 42000, leakage: 12000 },
  { month: 'Apr', waste: 36000, labor: 45000, revenue: 52000, leakage: 15000 },
  { month: 'May', waste: 42000, labor: 52000, revenue: 64000, leakage: 18000 },
  { month: 'Jun', waste: 50000, labor: 60000, revenue: 78000, leakage: 21000 },
];

export const demandBase = [
  { day: 'Mon', base: 320 },
  { day: 'Tue', base: 340 },
  { day: 'Wed', base: 360 },
  { day: 'Thu', base: 390 },
  { day: 'Fri', base: 520 },
  { day: 'Sat', base: 610 },
  { day: 'Sun', base: 560 },
];

export function getDemandData(weather: Weather, dayType: DayType, branch: BranchId) {
  const weatherMul: Record<Weather, number> = { Rainy: 1.12, 'Hot & Dry': 1.08, 'Snowy/Cold': 0.92, Pleasant: 1.0 };
  const dayMul: Record<DayType, number> = { Weekday: 0.9, Weekend: 1.18, Holiday: 1.28 };
  const branchMul: Record<BranchId, number> = { karachi: 1.1, lahore: 1.0, islamabad: 0.88, dubai: 1.25 };
  const m = weatherMul[weather] * dayMul[dayType] * branchMul[branch];
  return demandBase.map((d, i) => {
    const demand = Math.round(d.base * m * (i >= 4 ? 1.05 : 1));
    const prep = Math.round(demand * (weather === 'Rainy' ? 0.9 : weather === 'Hot & Dry' ? 0.93 : 1.02));
    return { day: d.day, demand, prep, gap: demand - prep };
  });
}

export function getOffer(weather: Weather, branch: BranchId) {
  const b = BRANCHES[branch];
  const map: Record<Weather, { title: string; items: string[]; discount: string; reason: string; tag: string; channel: string }> = {
    Rainy: {
      title: 'Monsoon Crispy Roll & Samosa Platter',
      items: ['Chicken Roll (2)', 'Crispy Samosa (4)', 'Karak Chai (2)'],
      discount: '20% OFF',
      reason: `Rain detected in ${b.city}. Hot snacks & chai demand spikes +34%. Push this bundle to clear fresh prep fast.`,
      tag: 'WEATHER-TRIGGERED',
      channel: 'POS + App + WhatsApp',
    },
    'Hot & Dry': {
      title: 'Heatwave Ice Cream & Cold Drink Combo',
      items: ['Soft Serve Ice Cream (2)', 'Chilled Lemonade / Cola (2)', 'Mango Sundae (1)'],
      discount: 'Buy 1 Get 1 50%',
      reason: `High temperature in ${b.city}. Cold beverage & dessert demand spikes +41%. Ideal for margin uplift.`,
      tag: 'WEATHER-TRIGGERED',
      channel: 'POS + App + Delivery',
    },
    'Snowy/Cold': {
      title: 'Cozy Soup & Hot Coffee Comfort Deal',
      items: ['Chicken Corn Soup (2)', 'Hot Coffee (2)', 'Garlic Bread'],
      discount: '15% OFF',
      reason: `Cold weather in ${b.city}. Hot comfort items trend up +29%. Promotes high-margin warm beverages.`,
      tag: 'WEATHER-TRIGGERED',
      channel: 'POS + App',
    },
    Pleasant: {
      title: 'Family Sharing Feast Deal',
      items: ['Signature Burger (2)', 'Fries (L)', 'Drink (2)', 'Soft Serve (2)'],
      discount: 'Family Bundle 18% OFF',
      reason: `Pleasant conditions in ${b.city}. Balanced footfall expected. Family bundles maximize ticket size.`,
      tag: 'DEMAND-OPTIMIZED',
      channel: 'POS + App + In-Store',
    },
  };
  return map[weather];
}

export function getLaborData(volumePct: number, aiEnabled: boolean) {
  const hours = ['8am', '10am', '12pm', '2pm', '4pm', '6pm', '8pm', '10pm'];
  const baseDemand = [20, 35, 80, 65, 40, 85, 95, 55];
  return hours.map((h, i) => {
    const demand = Math.round(baseDemand[i] * (volumePct / 100));
    const staticStaff = 10;
    const aiStaff = Math.max(4, Math.min(14, Math.round(demand / 7)));
    return { hour: h, demand, static: staticStaff, ai: aiEnabled ? aiStaff : staticStaff };
  });
}

export type CamId = 'grill' | 'assembly' | 'drivethru';
export const cameras: { id: CamId; label: string }[] = [
  { id: 'grill', label: 'Grill Station' },
  { id: 'assembly', label: 'Assembly & Packing' },
  { id: 'drivethru', label: 'Drive-Thru Lane' },
];
export const camScenes: Record<CamId, { boxes: { label: string; conf: number; x: number; y: number; w: number; h: number; tone: 'ok' | 'warn' | 'bad' }[]; metrics: { label: string; value: string; tone: string }[]; feed: string[] }> = {
  grill: {
    boxes: [
      { label: 'Patty', conf: 98, x: 12, y: 30, w: 22, h: 28, tone: 'ok' },
      { label: 'Gloves OK', conf: 96, x: 55, y: 18, w: 28, h: 38, tone: 'ok' },
      { label: 'Grill Temp Zone', conf: 99, x: 8, y: 22, w: 40, h: 55, tone: 'ok' },
    ],
    metrics: [{ label: 'Prep Timer', value: '02:14', tone: 'text-yellow-400' }, { label: 'Hygiene', value: 'PASS', tone: 'text-green-400' }, { label: 'Order Queue', value: '4', tone: 'text-white' }],
    feed: ['[12:01:04] Grill Station: patty flip detected, cook cycle normal.', '[12:01:18] Hygiene check: gloves detected (96%).', '[12:01:39] Prep time within SLA (target < 3:00).'],
  },
  assembly: {
    boxes: [
      { label: 'Burger Box', conf: 97, x: 10, y: 35, w: 20, h: 25, tone: 'ok' },
      { label: 'Fries', conf: 95, x: 36, y: 40, w: 16, h: 22, tone: 'ok' },
      { label: 'Drink Cup', conf: 99, x: 60, y: 28, w: 14, h: 30, tone: 'ok' },
    ],
    metrics: [{ label: 'Pack Timer', value: '00:48', tone: 'text-yellow-400' }, { label: 'Order Accuracy', value: '99.2%', tone: 'text-green-400' }, { label: 'Bags/Min', value: '6', tone: 'text-white' }],
    feed: ['[12:02:02] Assembly: 3/3 items detected for Order #408.', '[12:02:20] Bag seal verified.', '[12:02:33] Handoff to counter - on time.'],
  },
  drivethru: {
    boxes: [
      { label: 'Vehicle', conf: 99, x: 18, y: 20, w: 55, h: 55, tone: 'ok' },
      { label: 'Window Handoff', conf: 94, x: 68, y: 45, w: 20, h: 25, tone: 'ok' },
    ],
    metrics: [{ label: 'Lane Wait', value: '01:36', tone: 'text-yellow-400' }, { label: 'Cars in Lane', value: '3', tone: 'text-white' }, { label: 'Service SLA', value: 'ON TRACK', tone: 'text-green-400' }],
    feed: ['[12:03:01] Drive-thru: vehicle detected at window.', '[12:03:15] Order #409 handed off.', '[12:03:40] Lane throughput stable.'],
  },
};
export const anomalyByCam: Record<CamId, { label: string; conf: number; x: number; y: number; w: number; h: number; tone: 'bad'; feed: string; metric: { label: string; value: string; tone: string } }> = {
  grill: { label: 'NO GLOVES', conf: 93, x: 55, y: 18, w: 28, h: 38, tone: 'bad', feed: '[ALERT] Grill Station: missing gloves detected. Supervisor notified; prep paused for compliance.', metric: { label: 'Hygiene', value: 'FAIL', tone: 'text-red-400' } },
  assembly: { label: 'MISSING FRIES', conf: 97, x: 36, y: 40, w: 16, h: 22, tone: 'bad', feed: '[ALERT] Order #408: Missing Fries flagged before bag seal. Rider hold applied.', metric: { label: 'Order Accuracy', value: 'AT RISK', tone: 'text-red-400' } },
  drivethru: { label: 'LONG WAIT', conf: 91, x: 18, y: 20, w: 55, h: 55, tone: 'bad', feed: '[ALERT] Drive-thru wait exceeded 4:00. Auto-dispatching extra runner to window.', metric: { label: 'Service SLA', value: 'BREACH', tone: 'text-red-400' } },
};

export type SegmentId = 'vip' | 'atrisk' | 'family';
export const segments: Record<SegmentId, { id: SegmentId; name: string; label: string; visits: number; avgTicket: string; favs: string[]; churn: number; risk: 'Low' | 'Medium' | 'High'; lastVisit: string; channel: string; promo: string; uplift: string }> = {
  vip: { id: 'vip', name: 'Ayesha Khan', label: 'VIP Frequent Diner', visits: 18, avgTicket: 'Rs 2,850', favs: ['Zinger Burger', 'Loaded Fries', 'Iced Latte'], churn: 8, risk: 'Low', lastVisit: '2 days ago', channel: 'WhatsApp', promo: "Hi Ayesha! As a VIP, enjoy a free Iced Latte with your favorite Zinger Burger today. Reserved for you till 9 PM.", uplift: '+24% conversion' },
  atrisk: { id: 'atrisk', name: 'Hamza R.', label: 'At-Risk Churner', visits: 3, avgTicket: 'Rs 1,450', favs: ['Chicken Roll', 'Chai'], churn: 68, risk: 'High', lastVisit: '26 days ago', channel: 'Push + SMS', promo: "We miss you, Hamza! Your Chicken Roll & Chai combo is waiting — 25% off for the next 24 hours. Come back and treat yourself.", uplift: '+31% win-back' },
  family: { id: 'family', name: 'The Siddiqui Family', label: 'Weekend Family', visits: 9, avgTicket: 'Rs 6,200', favs: ['Family Feast', 'Kids Meal', 'Sundae'], churn: 22, risk: 'Medium', lastVisit: '6 days ago', channel: 'App Push', promo: "Weekend plans? Get a free Kids Meal with your Family Feast this Saturday. Perfect for the Siddiqui family table!", uplift: '+19% ticket lift' },
};

export type VoiceScenarioId = 'noisy' | 'urdu' | 'upsell';
export const voiceScenarios: Record<VoiceScenarioId, { id: VoiceScenarioId; label: string; lines: { from: 'customer' | 'ai'; text: string }[]; ticket: { item: string; price: number }[]; total: number; note: string }> = {
  noisy: {
    id: 'noisy', label: 'Noisy Drive-Thru Order',
    lines: [
      { from: 'customer', text: "[noisy background] Uh... yeah, can I get... one zinger burger and... a regular fries?" },
      { from: 'ai', text: "Got it in this noisy lane: 1 Zinger Burger and 1 Regular Fries. Would you like to make that a meal with a drink for just Rs 250 more?" },
      { from: 'customer', text: "Sure, add a Coke." },
      { from: 'ai', text: "Perfect. 1 Zinger Meal with Coke and regular fries. Anything else?" },
      { from: 'customer', text: "No, that's it." },
      { from: 'ai', text: "Order confirmed. Total is Rs 1,290. Please move to the next window." },
    ],
    ticket: [{ item: 'Zinger Burger Meal', price: 990 }, { item: 'Regular Fries', price: 180 }, { item: 'Coke (Meal Drink)', price: 120 }],
    total: 1290, note: 'Noise-filtered. Upsell accepted (+Rs 250).',
  },
  urdu: {
    id: 'urdu', label: 'English + Urdu Mixed Order',
    lines: [
      { from: 'customer', text: "Assalam o alaikum, mujhe do chicken rolls aur ek karak chai chahiye." },
      { from: 'ai', text: "Wa alaikum assalam! 2 Chicken Rolls aur 1 Karak Chai. Kya aap is ke saath crispy samosa add karna chahein? Sirf Rs 180." },
      { from: 'customer', text: "Haan, do samosay bhi de dein." },
      { from: 'ai', text: "Theek hai. 2 Chicken Rolls, 1 Karak Chai, aur 2 Samosay. Total Rs 860. Order confirm kar doon?" },
      { from: 'customer', text: "Jee, confirm kar dein." },
      { from: 'ai', text: "Shukriya! Order confirmed. Aapka order 5 minute mein ready ho jayega." },
    ],
    ticket: [{ item: 'Chicken Roll x2', price: 480 }, { item: 'Karak Chai', price: 200 }, { item: 'Samosa x2 (Upsell)', price: 180 }],
    total: 860, note: 'Bilingual (Urdu+English) detected. Upsell accepted.',
  },
  upsell: {
    id: 'upsell', label: 'Smart Upsell Flow',
    lines: [
      { from: 'customer', text: "Hi, one grilled chicken burger please." },
      { from: 'ai', text: "Sure! One Grilled Chicken Burger. Customers who ordered this also loved our loaded fries — add them for Rs 220?" },
      { from: 'customer', text: "Okay, add fries." },
      { from: 'ai', text: "Added. And for dessert, our new mango sundae is 30% off right now. Would you like one?" },
      { from: 'customer', text: "Yes, why not." },
      { from: 'ai', text: "Great choice! 1 Grilled Chicken Burger, Loaded Fries, and Mango Sundae. Total Rs 1,340." },
    ],
    ticket: [{ item: 'Grilled Chicken Burger', price: 750 }, { item: 'Loaded Fries (Upsell)', price: 220 }, { item: 'Mango Sundae 30% off (Upsell)', price: 370 }],
    total: 1340, note: 'Two smart upsells accepted (+Rs 590).',
  },
};

export const invoices = [
  { id: 'INV-1042', vendor: 'Fresh Farms Poultry', item: 'Chicken Fillet (kg)', qty: 200, invoiced: 1450, contract: 1280, unit: 'Rs' },
  { id: 'INV-1043', vendor: 'Golden Oil Supplies', item: 'Cooking Oil (L)', qty: 150, invoiced: 980, contract: 980, unit: 'Rs' },
  { id: 'INV-1044', vendor: 'CoolBev Distributors', item: 'Soft Drink Crate', qty: 80, invoiced: 3200, contract: 2850, unit: 'Rs' },
  { id: 'INV-1045', vendor: 'BakeWell Buns', item: 'Burger Buns (pack)', qty: 300, invoiced: 420, contract: 390, unit: 'Rs' },
];

export const branchStatuses = [
  { name: 'Karachi - Clifton', pos: 'Online', latency: '24ms', load: 62 },
  { name: 'Karachi - DHA', pos: 'Online', latency: '28ms', load: 55 },
  { name: 'Lahore - Gulberg', pos: 'Online', latency: '31ms', load: 71 },
  { name: 'Lahore - DHA', pos: 'Online', latency: '35ms', load: 48 },
  { name: 'Islamabad - F-7', pos: 'Online', latency: '22ms', load: 44 },
  { name: 'Islamabad - G-11', pos: 'Online', latency: '26ms', load: 39 },
  { name: 'Rawalpindi - Saddar', pos: 'Online', latency: '33ms', load: 52 },
  { name: 'Faisalabad - D Ground', pos: 'Online', latency: '41ms', load: 36 },
  { name: 'Multan - Cantt', pos: 'Online', latency: '45ms', load: 33 },
  { name: 'Peshawar - University Rd', pos: 'Online', latency: '52ms', load: 29 },
  { name: 'Dubai - Marina', pos: 'Online', latency: '18ms', load: 67 },
  { name: 'Dubai - JBR', pos: 'Online', latency: '19ms', load: 59 },
];

export const selfHealingScript = [
  '[00:00.000] ⚠ ANOMALY DETECTED: POS heartbeat lost at Karachi - Clifton (Terminal 2).',
  '[00:00.120] AI triage: classifying incident as POS_OUTAGE + NETWORK_LATENCY_SPIKE.',
  '[00:00.340] Failover: switching Terminal 2 to offline-safe mode. Local queue enabled.',
  '[00:00.610] Sync: 14 pending orders preserved to encrypted local buffer.',
  '[00:01.020] Network: rerouting traffic via backup gateway (GW-PAK-2).',
  '[00:01.480] Security: DDoS signature matched (SYN flood). Edge WAF rule auto-applied.',
  '[00:01.940] Threat blocked: 12,480 malicious packets dropped at edge. Legit traffic restored.',
  '[00:02.300] POS heartbeat restored. Syncing buffered orders to cloud ledger.',
  '[00:02.740] Integrity check: 14/14 orders reconciled. No data loss. No duplicates.',
  '[00:03.100] ✅ INCIDENT RESOLVED automatically. MTTR 3.1s. No human intervention required.',
];
