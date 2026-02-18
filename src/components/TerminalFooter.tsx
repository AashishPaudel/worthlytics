export default function TerminalFooter() {
  return (
    <footer className="bg-terminal-black border-t-2 border-terminal-amber">
      <div className="font-mono text-terminal-amber text-xs p-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <div className="text-terminal-green">$ WORTHLYTICS_v2024.1</div>
            <div className="text-white text-xs mt-1">Investment Banking Terminal</div>
          </div>
          <div className="text-xs space-y-1 md:space-y-0 md:space-x-6">
            <span className="text-terminal-green">●</span>
            <span>SYSTEM: ONLINE</span>
            <span className="text-terminal-green ml-4">●</span>
            <span>UPTIME: 99.99%</span>
            <span className="text-terminal-green ml-4">●</span>
            <span>NODES: 4</span>
          </div>
          <div className="text-xs text-terminal-amber">© 2024 WORTHLYTICS - ALL RIGHTS RESERVED</div>
        </div>
      </div>
    </footer>
  );
}
