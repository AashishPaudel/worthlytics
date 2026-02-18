import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import type { FinancialModel } from '../lib/database.types';
import { Sheet, X, ExternalLink } from 'lucide-react';

export default function FinancialModeling() {
  const [models, setModels] = useState<FinancialModel[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedModel, setSelectedModel] = useState<FinancialModel | null>(null);

  useEffect(() => {
    async function fetchModels() {
      const { data, error } = await supabase
        .from('financial_models')
        .select('*')
        .order('display_order', { ascending: true });

      if (error) {
        console.error('Error fetching financial models:', error);
      } else if (data) {
        setModels(data);
      }
      setLoading(false);
    }

    fetchModels();
  }, []);

  if (loading) {
    return (
      <section className="py-20 bg-charcoal-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center">Loading...</div>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="py-20 bg-charcoal-50" id="modeling">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-charcoal-900 mb-4">
              Financial Modeling Vault
            </h2>
            <div className="w-24 h-1 bg-slate-blue-600 mx-auto mb-6"></div>
            <p className="text-lg text-charcoal-600 max-w-2xl mx-auto">
              Interactive financial models demonstrating technical proficiency in valuation, transaction analysis, and strategic forecasting
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {models.map((model) => (
              <div
                key={model.id}
                className="bg-white border border-charcoal-200 hover:border-slate-blue-400 transition-all duration-300 hover:shadow-lg overflow-hidden group cursor-pointer"
                onClick={() => setSelectedModel(model)}
              >
                <div className="bg-gradient-to-br from-slate-blue-900 to-charcoal-900 p-8 flex items-center justify-center min-h-[200px]">
                  <Sheet className="w-20 h-20 text-slate-blue-200 group-hover:text-white transition-colors" />
                </div>

                <div className="p-6">
                  <div className="inline-block bg-slate-blue-50 px-3 py-1 rounded text-sm text-slate-blue-700 font-medium mb-3">
                    {model.category}
                  </div>
                  <h3 className="font-serif text-xl font-bold text-charcoal-900 mb-2 group-hover:text-slate-blue-700 transition-colors">
                    {model.title}
                  </h3>
                  <p className="text-charcoal-600 text-sm leading-relaxed mb-4">
                    {model.description}
                  </p>
                  <button className="flex items-center gap-2 text-slate-blue-600 hover:text-slate-blue-700 font-medium text-sm transition-colors">
                    <span>View Model</span>
                    <ExternalLink className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {selectedModel && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-6xl h-[90vh] flex flex-col rounded-lg overflow-hidden">
            <div className="bg-charcoal-900 text-white px-6 py-4 flex items-center justify-between">
              <div>
                <h3 className="font-serif text-xl font-bold">{selectedModel.title}</h3>
                <p className="text-slate-blue-200 text-sm">{selectedModel.category}</p>
              </div>
              <button
                onClick={() => setSelectedModel(null)}
                className="p-2 hover:bg-white/10 rounded transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex-1 overflow-hidden">
              <iframe
                src={selectedModel.google_sheets_url}
                className="w-full h-full border-0"
                title={selectedModel.title}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
