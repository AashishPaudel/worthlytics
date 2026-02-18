interface NavProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
}

export default function TerminalNav({ activeSection, setActiveSection }: NavProps) {
  const navItems = [
    { key: 'F1', label: 'VALUATIONS', id: 'valuations' },
    { key: 'F2', label: 'MODELS', id: 'models' },
    { key: 'F3', label: 'PITCHBOOKS', id: 'pitchbooks' },
    { key: 'F4', label: 'CONTACT', id: 'contact' },
  ];

  return (
    <div className="bg-terminal-black border-b border-terminal-amber px-4 py-2">
      <div className="font-mono text-xs flex gap-4 flex-wrap">
        {navItems.map((item) => (
          <button
            key={item.key}
            onClick={() => setActiveSection(item.id)}
            className={`px-3 py-1 border-2 transition-colors ${
              activeSection === item.id
                ? 'border-terminal-amber bg-terminal-amber text-terminal-black font-bold'
                : 'border-terminal-amber text-terminal-amber hover:bg-terminal-amber hover:text-terminal-black'
            }`}
          >
            [{item.key}] {item.label}
          </button>
        ))}
      </div>
    </div>
  );
}
