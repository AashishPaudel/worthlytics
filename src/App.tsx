import { useState } from 'react';
import TerminalHeader from './components/TerminalHeader';
import TerminalNav from './components/TerminalNav';
import ValuationSummary from './components/ValuationSummary';
import ModelVault from './components/ModelVault';
import Pitchbooks from './components/Pitchbooks';
import Contact from './components/Contact';
import TerminalFooter from './components/TerminalFooter';

function App() {
  const [activeSection, setActiveSection] = useState('valuations');

  const renderSection = () => {
    switch (activeSection) {
      case 'valuations':
        return <ValuationSummary />;
      case 'models':
        return <ModelVault />;
      case 'pitchbooks':
        return <Pitchbooks />;
      case 'contact':
        return <Contact />;
      default:
        return <ValuationSummary />;
    }
  };

  return (
    <div className="min-h-screen bg-terminal-black text-terminal-amber font-mono">
      <TerminalHeader />
      <TerminalNav activeSection={activeSection} setActiveSection={setActiveSection} />
      {renderSection()}
      <TerminalFooter />
    </div>
  );
}

export default App;
