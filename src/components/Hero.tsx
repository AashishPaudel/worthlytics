import { TrendingUp, BarChart3, FileText } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-charcoal-950 via-slate-blue-900 to-charcoal-900 text-white">
      <div className="max-w-7xl mx-auto px-6 py-24 lg:py-32">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold mb-6 tracking-tight">
            Worthlytics
          </h1>
          <p className="text-xl md:text-2xl text-slate-blue-200 mb-4 font-light">
            Investment Banking Advisory
          </p>
          <div className="w-24 h-1 bg-slate-blue-400 mx-auto mb-8"></div>
          <p className="text-lg md:text-xl text-slate-blue-100 leading-relaxed mb-12 max-w-3xl mx-auto">
            Delivering sophisticated financial advisory services across mergers & acquisitions,
            capital markets, and strategic transactions with precision and integrity.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg p-8 hover:bg-white/10 transition-all">
              <TrendingUp className="w-12 h-12 text-slate-blue-300 mx-auto mb-4" />
              <h3 className="font-serif text-xl font-semibold mb-2">Transaction Advisory</h3>
              <p className="text-slate-blue-200 text-sm">Strategic guidance on complex M&A and capital raising transactions</p>
            </div>

            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg p-8 hover:bg-white/10 transition-all">
              <BarChart3 className="w-12 h-12 text-slate-blue-300 mx-auto mb-4" />
              <h3 className="font-serif text-xl font-semibold mb-2">Financial Modeling</h3>
              <p className="text-slate-blue-200 text-sm">Comprehensive valuation and scenario analysis frameworks</p>
            </div>

            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg p-8 hover:bg-white/10 transition-all">
              <FileText className="w-12 h-12 text-slate-blue-300 mx-auto mb-4" />
              <h3 className="font-serif text-xl font-semibold mb-2">Industry Research</h3>
              <p className="text-slate-blue-200 text-sm">In-depth market analysis and sector-specific insights</p>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-slate-blue-400 to-transparent"></div>
    </section>
  );
}
