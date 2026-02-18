import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <nav className="bg-white border-b border-charcoal-200 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="font-serif text-2xl font-bold text-charcoal-900 hover:text-slate-blue-700 transition-colors"
          >
            Worthlytics
          </button>

          <div className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection('transactions')}
              className="text-charcoal-700 hover:text-slate-blue-700 font-medium transition-colors"
            >
              Transactions
            </button>
            <button
              onClick={() => scrollToSection('modeling')}
              className="text-charcoal-700 hover:text-slate-blue-700 font-medium transition-colors"
            >
              Financial Models
            </button>
            <button
              onClick={() => scrollToSection('presentations')}
              className="text-charcoal-700 hover:text-slate-blue-700 font-medium transition-colors"
            >
              Presentations
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="bg-slate-blue-600 hover:bg-slate-blue-700 text-white px-6 py-2 rounded font-medium transition-colors"
            >
              Contact
            </button>
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-charcoal-700 hover:text-slate-blue-700"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden border-t border-charcoal-200 bg-white">
          <div className="px-6 py-4 space-y-4">
            <button
              onClick={() => scrollToSection('transactions')}
              className="block w-full text-left text-charcoal-700 hover:text-slate-blue-700 font-medium py-2"
            >
              Transactions
            </button>
            <button
              onClick={() => scrollToSection('modeling')}
              className="block w-full text-left text-charcoal-700 hover:text-slate-blue-700 font-medium py-2"
            >
              Financial Models
            </button>
            <button
              onClick={() => scrollToSection('presentations')}
              className="block w-full text-left text-charcoal-700 hover:text-slate-blue-700 font-medium py-2"
            >
              Presentations
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="block w-full bg-slate-blue-600 hover:bg-slate-blue-700 text-white px-6 py-3 rounded font-medium transition-colors"
            >
              Contact
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
