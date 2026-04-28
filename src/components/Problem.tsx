'use client';

/* Card 1 — Alert triangle (red, pulse on border) */
function IconAlert() {
  return (
    <div className="flex-shrink-0 mt-0.5">
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path
          d="M14 3L26 24H2L14 3Z"
          fill="#fee2e2"
          stroke="#ef4444"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <line x1="14" y1="11" x2="14" y2="17" stroke="#ef4444" strokeWidth="2.2" strokeLinecap="round"/>
        <circle cx="14" cy="21" r="1.3" fill="#ef4444"/>
      </svg>
    </div>
  );
}

/* Card 2 — Package / box (amber) */
function IconPackage() {
  return (
    <div className="flex-shrink-0 mt-0.5">
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <rect x="3" y="10" width="22" height="15" rx="2" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2"/>
        <path d="M3 10L14 4L25 10" stroke="#f59e0b" strokeWidth="2" strokeLinejoin="round"/>
        <path d="M14 4V25" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="2 2"/>
        <path d="M8 13H12" stroke="#f59e0b" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    </div>
  );
}

/* Card 3 — Shield with X (default), transitions to shield+check on hover */
function IconShieldToggle() {
  return (
    <div
      className="flex-shrink-0 mt-0.5 group-hover:[--x-op:0] group-hover:[--check-op:1]"
      style={{ ['--x-op' as string]: 1, ['--check-op' as string]: 0 }}
    >
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        {/* Shield body */}
        <path
          d="M14 2L4 6V14C4 19.5 8.5 24.3 14 26C19.5 24.3 24 19.5 24 14V6L14 2Z"
          fill="#eef1fd"
          stroke="#2949CE"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {/* X mark — shown by default */}
        <path
          d="M10 10L18 18M18 10L10 18"
          stroke="#ef4444"
          strokeWidth="2.2"
          strokeLinecap="round"
          style={{
            opacity: 'var(--x-op)',
            transition: 'opacity 0.3s ease',
          }}
        />
        {/* Check mark — shown on hover */}
        <path
          d="M9 14L12.5 18L19 10"
          stroke="#1AA56E"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{
            opacity: 'var(--check-op)',
            transition: 'opacity 0.3s ease',
          }}
        />
      </svg>
    </div>
  );
}

const cards = [
  {
    Icon: IconAlert,
    bg: 'bg-red-50',
    border: 'border-red-100',
    pulse: true,
    title: 'Golpe após o Pix',
    desc: 'Transferência feita, vendedor sumiu. Sem recurso, sem reembolso.',
  },
  {
    Icon: IconPackage,
    bg: 'bg-amber-50',
    border: 'border-amber-100',
    pulse: false,
    title: 'Produto diferente do anunciado',
    desc: 'Fotos editadas, defeitos escondidos, especificações falsas.',
  },
  {
    Icon: IconShieldToggle,
    bg: 'bg-[#eef1fd]',
    border: 'border-[#c7d2f8]',
    pulse: false,
    title: 'Nenhuma proteção disponível',
    desc: 'Não existe escrow C2C via WhatsApp no Brasil. Até hoje.',
  },
];

export default function Problem() {
  return (
    <section className="py-20 bg-[#f2f4f7]">
      <div className="max-w-[1300px] mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left */}
          <div className="reveal">
            <p className="text-[#2949CE] font-bold text-[13px] tracking-widest uppercase mb-3">O Problema</p>
            <h2 className="text-[clamp(28px,3vw,40px)] font-bold text-[#061826] leading-tight mb-5">
              Você já pagou o Pix e torcia para o produto chegar?
            </h2>
            <p className="text-[16px] text-[#465070] leading-relaxed mb-4">
              Comprar eletrônico usado de desconhecido é sempre uma aposta. Você transfere, o vendedor some — ou o produto chega completamente diferente do anunciado.
            </p>
            <p className="text-[16px] text-[#465070] leading-relaxed">
              O mercado de usados movimenta mais de{' '}
              <strong className="text-[#061826]">R$ 20 bilhões por ano no Brasil</strong>.
              Mas a segurança ficou pra depois — até agora.
            </p>
          </div>

          {/* Right — pain cards */}
          <div className="flex flex-col gap-4 reveal">
            {cards.map(({ Icon, bg, border, pulse, title, desc }, i) => (
              <div
                key={i}
                className={`group relative flex items-start gap-4 p-5 rounded-xl border ${bg} ${border} transition-all duration-300 ${
                  pulse ? 'animate-pulse-glow' : 'hover:shadow-md'
                }`}
              >
                <Icon />
                <div>
                  <p className="font-bold text-[#061826] text-[15px] mb-1">{title}</p>
                  <p className="text-[14px] text-[#465070] leading-snug">{desc}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
