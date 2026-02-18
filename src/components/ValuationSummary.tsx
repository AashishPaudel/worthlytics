export default function ValuationSummary() {
  const skills = [
    { ticker: 'DCF', name: 'DISCOUNTED CASH FLOW', status: 'READY', indicator: '→' },
    { ticker: 'LBO', name: 'LEVERAGED BUYOUT', status: 'READY', indicator: '→' },
    { ticker: 'MAA', name: 'M&A ADVISORY', status: 'READY', indicator: '→' },
    { ticker: 'CCA', name: 'CAPITAL CALL ANALYSIS', status: 'READY', indicator: '→' },
    { ticker: 'SYN', name: 'SYNERGY MODELING', status: 'READY', indicator: '→' },
    { ticker: 'SEN', name: 'SENSITIVITY ANALYSIS', status: 'READY', indicator: '→' },
  ];

  return (
    <section className="min-h-screen bg-terminal-black text-terminal-amber font-mono p-4">
      <div className="max-w-7xl mx-auto">
        <div className="border-2 border-terminal-amber mb-6">
          <div className="bg-terminal-amber text-terminal-black px-4 py-2 text-xs font-bold">
            &lt;CMD&gt; VALUATION_SUMMARY
          </div>
          <div className="p-4 text-xs leading-relaxed">
            <div className="mb-4 text-terminal-green">$ CORE COMPETENCY MATRIX</div>
            <table className="w-full text-xs mb-4">
              <thead>
                <tr className="border-b border-terminal-amber">
                  <th className="text-left py-2">TICKER</th>
                  <th className="text-left py-2">CAPABILITY</th>
                  <th className="text-center py-2">STATUS</th>
                  <th className="text-right py-2">SIGNAL</th>
                </tr>
              </thead>
              <tbody>
                {skills.map((skill, idx) => (
                  <tr
                    key={idx}
                    className="border-b border-terminal-amber/30 hover:bg-terminal-amber/10 transition-colors"
                  >
                    <td className="py-2 text-terminal-green font-bold">{skill.ticker}</td>
                    <td className="py-2 text-white">{skill.name}</td>
                    <td className="py-2 text-center text-terminal-green">[{skill.status}]</td>
                    <td className="py-2 text-right text-terminal-green font-bold">{skill.indicator}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="border-t border-terminal-amber pt-4 mt-4">
              <div className="text-terminal-green mb-3">$ VALUATION EXPERTISE</div>
              <div className="space-y-2 text-xs text-white">
                <div className="flex justify-between">
                  <span>DCF Models (Terminal Value, WACC)...................</span>
                  <span className="text-terminal-green">███████████████ 98%</span>
                </div>
                <div className="flex justify-between">
                  <span>LBO Model Build (IRR, MoIC, Exit Scenarios)........</span>
                  <span className="text-terminal-green">███████████████ 96%</span>
                </div>
                <div className="flex justify-between">
                  <span>M&A Accretion/Dilution Analysis......................</span>
                  <span className="text-terminal-green">█████████████ 92%</span>
                </div>
                <div className="flex justify-between">
                  <span>Comparable Company Analysis (Multiples)............</span>
                  <span className="text-terminal-green">██████████████ 94%</span>
                </div>
                <div className="flex justify-between">
                  <span>Precedent Transaction Analysis.......................</span>
                  <span className="text-terminal-green">█████████████ 90%</span>
                </div>
              </div>
            </div>

            <div className="border-t border-terminal-amber pt-4 mt-4">
              <div className="text-terminal-green mb-2">$ KEY METRICS</div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs">
                <div className="border border-terminal-amber/50 p-3">
                  <div className="text-terminal-green">DEALS CLOSED</div>
                  <div className="text-white text-lg font-bold">4</div>
                </div>
                <div className="border border-terminal-amber/50 p-3">
                  <div className="text-terminal-green">AUM MANAGED</div>
                  <div className="text-white text-lg font-bold">$5.1B</div>
                </div>
                <div className="border border-terminal-amber/50 p-3">
                  <div className="text-terminal-green">MODELS BUILT</div>
                  <div className="text-white text-lg font-bold">50+</div>
                </div>
                <div className="border border-terminal-amber/50 p-3">
                  <div className="text-terminal-green">YEARS EXPERIENCE</div>
                  <div className="text-white text-lg font-bold">10+</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="text-terminal-amber text-xs p-2 border border-terminal-amber/30 bg-terminal-amber/5">
          <span className="text-terminal-green">$</span> STATUS: READY FOR DEPLOYMENT | CONNECTIVITY: STABLE | CACHE: OPTIMIZED
        </div>
      </div>
    </section>
  );
}
