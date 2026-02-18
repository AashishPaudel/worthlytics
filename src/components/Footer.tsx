import { Mail, Linkedin, Building2 } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-charcoal-950 text-white" id="contact">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <h3 className="font-serif text-2xl font-bold mb-4">Worthlytics</h3>
            <p className="text-slate-blue-200 leading-relaxed">
              Investment Banking Advisory
            </p>
            <p className="text-slate-blue-300 text-sm mt-4">
              Delivering sophisticated financial advisory services with precision and integrity.
            </p>
          </div>

          <div>
            <h4 className="font-serif text-lg font-bold mb-4">Expertise</h4>
            <ul className="space-y-2 text-slate-blue-200">
              <li>Mergers & Acquisitions</li>
              <li>Capital Markets Advisory</li>
              <li>Financial Restructuring</li>
              <li>Valuation Services</li>
              <li>Strategic Advisory</li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg font-bold mb-4">Connect</h4>
            <div className="space-y-4">
              <a
                href="mailto:contact@worthlytics.com"
                className="flex items-center gap-3 text-slate-blue-200 hover:text-white transition-colors"
              >
                <Mail className="w-5 h-5" />
                <span>contact@worthlytics.com</span>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-slate-blue-200 hover:text-white transition-colors"
              >
                <Linkedin className="w-5 h-5" />
                <span>LinkedIn</span>
              </a>
              <div className="flex items-center gap-3 text-slate-blue-200">
                <Building2 className="w-5 h-5" />
                <span>New York, NY</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-blue-800 mt-12 pt-8 text-center text-slate-blue-300 text-sm">
          <p>&copy; {new Date().getFullYear()} Worthlytics. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
