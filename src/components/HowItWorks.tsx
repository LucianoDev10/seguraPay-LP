'use client';

import { useEffect, useRef, useState } from 'react';

const steps = [
  {
    num: 1,
    color: 'bg-[#2949CE] text-white',
    ring: 'ring-[#2949CE]/20',
    tag: 'Vendedor',
    tagColor: 'text-[#2949CE] bg-[#eef1fd]',
    title: 'Vendedor gera o link',
    desc: 'Em segundos, pelo WhatsApp. Informa o produto, o valor e o prazo de entrega.',
  },
  {
    num: 2,
    color: 'bg-[#2949CE] text-white',
    ring: 'ring-[#2949CE]/20',
    tag: 'Comprador',
    tagColor: 'text-[#2949CE] bg-[#eef1fd]',
    title: 'Comprador paga via Pix',
    desc: 'O dinheiro vai para a Segura Pay — não para o vendedor. Fica retido com segurança.',
  },
  {
    num: 3,
    color: 'bg-[#2949CE] text-white',
    ring: 'ring-[#2949CE]/20',
    tag: 'Envio',
    tagColor: 'text-[#2949CE] bg-[#eef1fd]',
    title: 'Produto é entregue',
    desc: 'O vendedor envia normalmente. O comprador recebe e inspeciona com calma.',
  },
  {
    num: 4,
    color: 'bg-[#1AA56E] text-white',
    ring: 'ring-[#1AA56E]/20',
    tag: '✓ Liberado!',
    tagColor: 'text-[#15803d] bg-[#dcfce7]',
    title: 'Comprador libera o pagamento',
    desc: 'Tudo certo? Confirma pelo WhatsApp e o dinheiro vai para o vendedor na hora.',
  },
];

export default function HowItWorks() {
  const lineRef = useRef<HTMLDivElement>(null);
  const [lineVisible, setLineVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setLineVisible(true); observer.disconnect(); } },
      { threshold: 0.3 }
    );
    if (lineRef.current) observer.observe(lineRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="como-funciona" className="py-20 bg-white">
      <div className="max-w-[1300px] mx-auto px-6">

        <div className="text-center max-w-xl mx-auto mb-14 reveal">
          <p className="text-[#2949CE] font-bold text-[13px] tracking-widest uppercase mb-3">Como funciona</p>
          <h2 className="text-[clamp(26px,3vw,38px)] font-bold text-[#061826] leading-tight">
            Quatro passos para uma transação segura.
          </h2>
        </div>

        {/* Grid + connector line wrapper */}
        <div className="relative" ref={lineRef}>

          {/* ── Animated connector line (desktop only) ── */}
          <div className="hidden lg:block absolute" style={{
            // vertically centered on the number badges (w-11 h-11 = 44px, p-6 = 24px top → center at 24+22=46px)
            top: '46px',
            // start after first number badge center, end before last number badge center
            left: 'calc(12.5% + 22px)',
            right: 'calc(12.5% + 22px)',
            height: '2px',
            backgroundColor: '#e3e7f0',
            overflow: 'hidden',
            borderRadius: '2px',
          }}>
            {/* Blue fill that animates scaleX from 0 → 1 */}
            <div style={{
              position: 'absolute',
              inset: 0,
              backgroundColor: '#2949CE',
              transformOrigin: 'left center',
              transform: lineVisible ? 'scaleX(1)' : 'scaleX(0)',
              transition: 'transform 1.5s cubic-bezier(0.22, 1, 0.36, 1)',
            }} />
          </div>

          {/* Step cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((s, i) => (
              <div
                key={i}
                className="reveal group p-6 rounded-2xl border border-[#e3e7f0] hover:shadow-[0_5px_20px_rgba(41,73,206,0.10)] hover:border-[#2949CE]/20 transition-all duration-300 bg-white"
                style={{ transitionDelay: `${i * 70}ms` }}
              >
                {/* Number badge — sits above the connector line */}
                <div className={`relative z-10 w-11 h-11 rounded-xl flex items-center justify-center font-bold text-[15px] mb-5 ring-4 ${s.color} ${s.ring} group-hover:scale-110 transition-transform`}>
                  {String(s.num).padStart(2, '0')}
                </div>
                {/* Tag */}
                <span className={`inline-block text-[11px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-full mb-3 ${s.tagColor}`}>
                  {s.tag}
                </span>
                <h3 className="font-bold text-[#061826] text-[16px] leading-snug mb-2">{s.title}</h3>
                <p className="text-[14px] text-[#465070] leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
