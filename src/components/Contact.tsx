import { useState } from 'react';

export default function Contact() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setEmail('');
      setMessage('');
      setSubmitted(false);
    }, 3000);
  };

  return (
    <section className="min-h-screen bg-terminal-black text-terminal-amber font-mono p-4">
      <div className="max-w-7xl mx-auto">
        <div className="border-2 border-terminal-amber mb-6">
          <div className="bg-terminal-amber text-terminal-black px-4 py-2 text-xs font-bold">
            &lt;CMD&gt; CONTACT_INTERFACE - SECURE COMMUNICATION CHANNEL
          </div>
          <div className="p-4 text-xs">
            <div className="mb-6 text-terminal-green">$ DIRECT_MESSAGE_PROTOCOL</div>

            {submitted ? (
              <div className="bg-terminal-green text-terminal-black p-4 mb-6">
                <div className="text-xs font-bold mb-2">MESSAGE TRANSMITTED SUCCESSFULLY</div>
                <div className="text-xs">
                  CONFIRMATION CODE: WLT-{Math.random().toString(36).substring(2, 9).toUpperCase()}
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="border border-terminal-amber/50 p-3 bg-terminal-black">
                  <label className="block text-terminal-green text-xs mb-2">
                    &gt; YOUR_EMAIL_ADDRESS
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full bg-terminal-black text-terminal-amber border-none outline-none font-mono text-xs placeholder-terminal-amber/50"
                    placeholder="user@domain.com"
                  />
                </div>

                <div className="border border-terminal-amber/50 p-3 bg-terminal-black">
                  <label className="block text-terminal-green text-xs mb-2">
                    &gt; MESSAGE_CONTENT
                  </label>
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                    rows={6}
                    className="w-full bg-terminal-black text-terminal-amber border-none outline-none font-mono text-xs placeholder-terminal-amber/50 resize-none"
                    placeholder="Enter your inquiry..."
                  />
                </div>

                <div className="flex gap-3">
                  <button
                    type="submit"
                    className="border-2 border-terminal-green text-terminal-green px-6 py-3 hover:bg-terminal-green hover:text-terminal-black transition-colors font-bold text-xs"
                  >
                    [TRANSMIT_MESSAGE]
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setEmail('');
                      setMessage('');
                    }}
                    className="border-2 border-terminal-amber text-terminal-amber px-6 py-3 hover:bg-terminal-amber hover:text-terminal-black transition-colors font-bold text-xs"
                  >
                    [CLEAR_FORM]
                  </button>
                </div>
              </form>
            )}

            <div className="border-t border-terminal-amber/30 mt-8 pt-6">
              <div className="text-terminal-green mb-4">$ ALTERNATIVE_CONTACT_METHODS</div>
              <div className="space-y-3 text-xs text-white">
                <div className="border border-terminal-amber/30 p-3 bg-terminal-black">
                  <span className="text-terminal-amber">EMAIL:</span> contact@worthlytics.com
                </div>
                <div className="border border-terminal-amber/30 p-3 bg-terminal-black">
                  <span className="text-terminal-amber">PHONE:</span> +1 (555) IB-READY
                </div>
                <div className="border border-terminal-amber/30 p-3 bg-terminal-black">
                  <span className="text-terminal-amber">LOCATION:</span> New York, NY | London, UK
                </div>
                <div className="border border-terminal-amber/30 p-3 bg-terminal-black">
                  <span className="text-terminal-amber">LINKEDIN:</span> linkedin.com/company/worthlytics
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="text-terminal-amber text-xs p-2 border border-terminal-amber/30 bg-terminal-amber/5">
          <span className="text-terminal-green">$</span> ENCRYPTION: TLS 1.3 | STATUS: SECURE | RESPONSE_TIME: &lt;24HRS
        </div>
      </div>
    </section>
  );
}
