import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import type { FinancialModel } from '../lib/database.types';

export default function ModelVault() {
  const [models, setModels] = useState<FinancialModel[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchModels() {
      const { data, error } = await supabase
        .from('financial_models')
        .select('*')
        .order('display_order', { ascending: true });

      if (error) {
        console.error('Error fetching models:', error);
      } else if (data) {
        setModels(data);
      }
      setLoading(false);
    }

    fetchModels();
  }, []);

  if (loading) {
    return (
      <section className="min-h-screen bg-terminal-black text-terminal-amber font-mono p-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-terminal-amber">$ LOADING MODEL_VAULT...</div>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-terminal-black text-terminal-amber font-mono p-4">
      <div className="max-w-7xl mx-auto">
        <div className="border-2 border-terminal-amber mb-6">
          <div className="bg-terminal-amber text-terminal-black px-4 py-2 text-xs font-bold">
            &lt;CMD&gt; MODEL_VAULT - SECURITY DESCRIPTION (DES)
          </div>
          <div className="p-4 text-xs">
            <div className="mb-4 text-terminal-green">$ AVAILABLE MODELS [{models.length}]</div>

            {models.map((model, idx) => (
              <div key={model.id} className="mb-6 border-b border-terminal-amber/30 pb-6 last:border-0">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <div className="text-terminal-amber font-bold text-sm">&gt; {model.title}</div>
                    <div className="text-terminal-green text-xs mt-1">TICKER: {model.category.toUpperCase()}</div>
                  </div>
                  <div className="text-terminal-green text-xs">[MODEL_ID: {idx + 1}]</div>
                </div>

                <div className="bg-terminal-black border border-terminal-amber/30 p-3 mb-3">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
                    <div>
                      <span className="text-terminal-green">CATEGORY:</span>
                      <div className="text-white">{model.category}</div>
                    </div>
                    <div>
                      <span className="text-terminal-green">STATUS:</span>
                      <div className="text-terminal-green">LIVE</div>
                    </div>
                    <div>
                      <span className="text-terminal-green">VERSION:</span>
                      <div className="text-white">2.0</div>
                    </div>
                    <div>
                      <span className="text-terminal-green">LAST UPDATE:</span>
                      <div className="text-white">TODAY</div>
                    </div>
                  </div>
                </div>

                <div className="text-white text-xs mb-3 leading-relaxed">
                  {model.description}
                </div>

                <div className="flex gap-3 flex-wrap">
                  <a
                    href={model.google_sheets_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border-2 border-terminal-green text-terminal-green px-4 py-2 hover:bg-terminal-green hover:text-terminal-black transition-colors font-bold text-xs"
                  >
                    [VIEW_LIVE_EXCEL]
                  </a>
                  <button className="border-2 border-terminal-amber text-terminal-amber px-4 py-2 hover:bg-terminal-amber hover:text-terminal-black transition-colors font-bold text-xs">
                    [DOWNLOAD_XLSX]
                  </button>
                  <button className="border-2 border-terminal-amber text-terminal-amber px-4 py-2 hover:bg-terminal-amber hover:text-terminal-black transition-colors font-bold text-xs">
                    [RUN_ANALYSIS]
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="text-terminal-amber text-xs p-2 border border-terminal-amber/30 bg-terminal-amber/5">
          <span className="text-terminal-green">$</span> MODELS INDEXED: {models.length} | TOTAL SIZE: ~47MB | COMPRESSION: ENABLED
        </div>
      </div>
    </section>
  );
}
