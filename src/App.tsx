import { ArkvantProvider, useArkvant } from './context/ArkvantContext';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import OverviewDashboard from './components/OverviewDashboard';
import Phase1Demand from './components/phases/Phase1Demand';
import Phase2Workforce from './components/phases/Phase2Workforce';
import Phase3Kitchen from './components/phases/Phase3Kitchen';
import Phase4CX from './components/phases/Phase4CX';
import Phase5Voice from './components/phases/Phase5Voice';
import Phase6Finance from './components/phases/Phase6Finance';
import Phase7ITOps from './components/phases/Phase7ITOps';
import ArkvantCopilot from './components/ArkvantCopilot';

function Main() {
  const { activePhase } = useArkvant();
  return (
    <div className="h-full flex bg-[#09090b] text-white overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Header />
        <main className="flex-1 overflow-y-auto p-5 lg:p-6 grid-bg">
          {activePhase === 'overview' && <OverviewDashboard />}
          {activePhase === 'phase1' && <Phase1Demand />}
          {activePhase === 'phase2' && <Phase2Workforce />}
          {activePhase === 'phase3' && <Phase3Kitchen />}
          {activePhase === 'phase4' && <Phase4CX />}
          {activePhase === 'phase5' && <Phase5Voice />}
          {activePhase === 'phase6' && <Phase6Finance />}
          {activePhase === 'phase7' && <Phase7ITOps />}
        </main>
      </div>
      <ArkvantCopilot />
    </div>
  );
}

export default function App() {
  return (
    <ArkvantProvider>
      <Main />
    </ArkvantProvider>
  );
}
