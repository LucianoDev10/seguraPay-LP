'use client';

import { useState } from 'react';

const faqs = [
  { q: 'O que acontece se o produto não chegar?', a: 'O dinheiro permanece retido. Abrimos uma disputa e analisamos o caso. Se confirmado o problema, o valor é devolvido integralmente ao comprador.' },
  { q: 'Precisa baixar algum aplicativo?', a: 'Não. Todo o processo acontece pelo WhatsApp, que você já tem. O vendedor gera o link, o comprador paga o Pix e confirma por lá mesmo.' },
  { q: 'Quanto custa usar a Segura Pay?', a: 'A Segura Pay cobra uma pequena taxa por transação concluída — só quando a venda acontece. Nenhum custo fixo, nenhuma mensalidade.' },
  { q: 'É seguro deixar meu dinheiro retido?', a: 'Sim. Os valores ficam em conta segregada, regulamentada, sem acesso do vendedor até a liberação. Você tem total rastreabilidade via WhatsApp.' },
  { q: 'Funciona para qualquer produto?', a: 'Por enquanto, focamos em eletrônicos usados — iPhones, notebooks, consoles. Em breve expandimos para outras categorias.' },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 bg-[#f2f4f7]">
      <div className="max-w-[1300px] mx-auto px-6">
        <div className="grid lg:grid-cols-[380px_1fr] gap-16 items-start">

          {/* Left */}
          <div className="reveal lg:sticky lg:top-24">
            <p className="text-[#2949CE] font-bold text-[13px] tracking-widest uppercase mb-3">FAQ</p>
            <h2 className="text-[clamp(26px,3vw,36px)] font-bold text-[#061826] leading-tight mb-4">
              Perguntas frequentes
            </h2>
            <p className="text-[#465070] text-[15px] leading-relaxed">
              Tem alguma dúvida? Fala com a nossa equipe pelo WhatsApp, estamos aqui para ajudar.
            </p>
          </div>

          {/* Right */}
          <div className="space-y-2 reveal">
            {faqs.map((item, i) => {
              const isOpen = open === i;
              return (
                <div
                  key={i}
                  className={`rounded-xl border transition-all duration-200 overflow-hidden
                    ${isOpen ? 'border-[#2949CE]/30 bg-white shadow-sm' : 'border-[#e3e7f0] bg-white hover:border-[#2949CE]/20'}`}
                >
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className={`font-semibold text-[15px] transition-colors ${isOpen ? 'text-[#2949CE]' : 'text-[#061826]'}`}>
                      {item.q}
                    </span>
                    <span className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300
                      ${isOpen ? 'bg-[#2949CE] text-white rotate-45' : 'bg-[#f2f4f7] text-[#465070]'}`}>
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                      </svg>
                    </span>
                  </button>
                  <div
                    className="overflow-hidden transition-all duration-300"
                    style={{ maxHeight: isOpen ? '200px' : '0px' }}
                  >
                    <p className="px-6 pb-5 text-[14px] text-[#465070] leading-relaxed">{item.a}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
