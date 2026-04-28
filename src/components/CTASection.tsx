'use client';

import { useState } from 'react';

export default function CTASection() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!valid) { setError(true); setTimeout(() => setError(false), 2000); return; }
    const list = JSON.parse(localStorage.getItem('segurapay_waitlist') || '[]');
    if (!list.includes(email.trim())) localStorage.setItem('segurapay_waitlist', JSON.stringify([...list, email.trim()]));
    setSubmitted(true);
  };

  return (
    <section className="py-20 bg-[#2949CE]">
      <div className="max-w-[1300px] mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Left */}
          <div className="reveal">
            <h2 className="text-[clamp(28px,3.5vw,44px)] font-bold text-white leading-tight mb-4">
              Sua próxima compra<br />vai ser diferente.
            </h2>
            <p className="text-white/70 text-[16px] leading-relaxed">
              Entre na lista e seja um dos primeiros a usar a Segura Pay quando abrirmos o acesso.
            </p>
          </div>

          {/* Right */}
          <div className="reveal">
            {!submitted ? (
              <>
                <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="seu@email.com"
                    className={`flex-1 px-4 py-3.5 rounded-lg bg-white/10 border-2 text-white placeholder-white/40 text-[15px] outline-none transition-all
                      ${error ? 'border-red-300' : 'border-white/20 focus:border-white/60'}`}
                  />
                  <button
                    type="submit"
                    className="px-6 py-3.5 rounded-lg bg-white text-[#2949CE] font-bold text-[15px] hover:bg-white/90 transition-colors whitespace-nowrap"
                  >
                    Garantir acesso →
                  </button>
                </form>
                <p className="mt-3 text-white/40 text-[13px]">Gratuito para começar. Sem compromisso.</p>
              </>
            ) : (
              <div className="flex items-center gap-3 px-5 py-4 rounded-xl bg-white/10 border border-white/20 text-white font-medium">
                <svg className="w-5 h-5 text-[#4ade80]" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                Você está na lista! Te avisamos em breve.
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
