import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import type { Presentation } from '../lib/database.types';
import { FileText, X, Calendar, Building } from 'lucide-react';

export default function IndustryPresentations() {
  const [presentations, setPresentations] = useState<Presentation[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedPresentation, setSelectedPresentation] = useState<Presentation | null>(null);

  useEffect(() => {
    async function fetchPresentations() {
      const { data, error } = await supabase
        .from('presentations')
        .select('*')
        .order('display_order', { ascending: true });

      if (error) {
        console.error('Error fetching presentations:', error);
      } else if (data) {
        setPresentations(data);
      }
      setLoading(false);
    }

    fetchPresentations();
  }, []);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long' });
  };

  if (loading) {
    return (
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center">Loading...</div>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="py-20 bg-white" id="presentations">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-charcoal-900 mb-4">
              Industry Presentations
            </h2>
            <div className="w-24 h-1 bg-slate-blue-600 mx-auto mb-6"></div>
            <p className="text-lg text-charcoal-600 max-w-2xl mx-auto">
              Comprehensive sector analyses and market research presentations covering key industries and emerging trends
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {presentations.map((presentation) => (
              <div
                key={presentation.id}
                className="bg-white border border-charcoal-200 hover:border-slate-blue-400 transition-all duration-300 hover:shadow-lg overflow-hidden group cursor-pointer"
                onClick={() => setSelectedPresentation(presentation)}
              >
                <div className="bg-gradient-to-br from-charcoal-900 to-slate-blue-900 p-8 flex items-center justify-center min-h-[200px]">
                  <FileText className="w-20 h-20 text-slate-blue-200 group-hover:text-white transition-colors" />
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="flex items-center gap-1 text-sm text-charcoal-600">
                      <Building className="w-4 h-4" />
                      <span>{presentation.industry}</span>
                    </div>
                    <div className="flex items-center gap-1 text-sm text-charcoal-600">
                      <Calendar className="w-4 h-4" />
                      <span>{formatDate(presentation.date)}</span>
                    </div>
                  </div>

                  <h3 className="font-serif text-xl font-bold text-charcoal-900 mb-2 group-hover:text-slate-blue-700 transition-colors">
                    {presentation.title}
                  </h3>
                  <p className="text-charcoal-600 text-sm leading-relaxed">
                    {presentation.description}
                  </p>
                </div>

                <div className="px-6 pb-6">
                  <button className="w-full bg-slate-blue-600 hover:bg-slate-blue-700 text-white py-3 rounded font-medium transition-colors">
                    View Presentation
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {selectedPresentation && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-6xl h-[90vh] flex flex-col rounded-lg overflow-hidden">
            <div className="bg-charcoal-900 text-white px-6 py-4 flex items-center justify-between">
              <div>
                <h3 className="font-serif text-xl font-bold">{selectedPresentation.title}</h3>
                <div className="flex items-center gap-4 mt-1">
                  <span className="text-slate-blue-200 text-sm">{selectedPresentation.industry}</span>
                  <span className="text-slate-blue-300 text-sm">{formatDate(selectedPresentation.date)}</span>
                </div>
              </div>
              <button
                onClick={() => setSelectedPresentation(null)}
                className="p-2 hover:bg-white/10 rounded transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex-1 overflow-hidden bg-charcoal-100">
              <iframe
                src={selectedPresentation.pdf_url}
                className="w-full h-full border-0"
                title={selectedPresentation.title}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
