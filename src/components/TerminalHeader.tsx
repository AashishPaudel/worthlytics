import { useState, useEffect } from 'react';

export default function TerminalHeader() {
  const [time, setTime] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString('en-US', { hour12: false }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-terminal-black border-b-2 border-terminal-amber p-0">
      <div className="font-mono text-terminal-amber text-xs leading-tight">
        <div className="flex justify-between items-center px-4 py-2">
          <span className="flex-1">WORTHLYTICS [IB-READY] EQUITY</span>
          <span className="text-terminal-green">●</span>
          <span className="ml-2">LAST: 500.00</span>
          <span className="ml-4 text-terminal-green">+12.50 +2.56%</span>
          <span className="ml-4 text-terminal-amber">{time}</span>
        </div>
        <div className="border-t-2 border-terminal-amber px-4 py-1 text-terminal-amber flex justify-between text-xs">
          <span>VOL: 2.45M | BIDASK: 499.85/500.15 | 52WK: 425-525 | MKTCAP: $127.5B</span>
          <span className="text-terminal-green">LIVE</span>
        </div>
      </div>
    </div>
  );
}
