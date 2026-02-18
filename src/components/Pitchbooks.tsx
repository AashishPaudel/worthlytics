import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import type { Presentation } from '../lib/database.types';

export default function Pitchbooks() {
  const [presentations, setPresentations] = useState<Presentation[]>([]);
  const [loading, setLoading] = useState(true);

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

  if (loading) {
    return (
      <section className="min-h-screen bg-terminal-black text-terminal-amber font-mono p-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-terminal-amber">$ LOADING PITCHBOOKS...</div>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-terminal-black text-terminal-amber font-mono p-4">
      <div className="max-w-7xl mx-auto">
        <div className="border-2 border-terminal-amber mb-6">
          <div className="bg-terminal-amber text-terminal-black px-4 py-2 text-xs font-bold">
            &lt;CMD&gt; PITCHBOOKS - INDUSTRY RESEARCH DOCUMENTS
          </div>
          <div className="p-4 text-xs">
            <div className="mb-4 text-terminal-green">$ AVAILABLE DOCUMENTS [{presentations.length}]</div>

            <div className="space-y-2">
              {presentations.map((doc, idx) => (
                <div
                  key={doc.id}
                  className="border border-terminal-amber/50 p-3 hover:bg-terminal-amber/10 transition-colors"
                >
                  <div className="flex justify-between items-start mb-2 flex-col md:flex-row">
                    <div className="flex-1">
                      <div className="text-terminal-green font-bold">
                        [{idx + 1}] {doc.title}
                      </div>
                      <div className="text-terminal-amber text-xs mt-1">
                        SECTOR: {doc.industry} | DATE: {new Date(doc.date).toLocaleDateString()}
                      </div>
                    </div>
                    <div className="text-terminal-green text-xs mt-2 md:mt-0">PAGES: 45</div>
                  </div>

                  <div className="text-white text-xs mb-3">{doc.description}</div>

                  <div className="flex gap-2 flex-wrap">
                    <a
                      href={doc.pdf_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="border border-terminal-green text-terminal-green px-3 py-1 hover:bg-terminal-green hover:text-terminal-black transition-colors text-xs"
                    >
                      [OPEN_PDF]
                    </a>
                    <button className="border border-terminal-amber text-terminal-amber px-3 py-1 hover:bg-terminal-amber hover:text-terminal-black transition-colors text-xs">
                      [DOWNLOAD]
                    </button>
                    <span className="text-terminal-amber text-xs py-1"># {doc.id.slice(0, 8)}</span>
                  </div>
                </div>
              ))}
            </div>

            {presentations.length === 0 && (
              <div className="text-terminal-amber text-xs p-3 border border-terminal-amber/30">
                $ NO DOCUMENTS FOUND IN DATABASE
              </div>
            )}
          </div>
        </div>

        <div className="text-terminal-amber text-xs p-2 border border-terminal-amber/30 bg-terminal-amber/5">
          <span className="text-terminal-green">$</span> DOCUMENTS INDEXED: {presentations.length} | TOTAL SIZE: ~1.2GB | LAST SYNC: 2024-02-18T00:00:00Z
        </div>
      </div>
    </section>
  );
}
