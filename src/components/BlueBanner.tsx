const stats = [
  { value: '8.767',   label: 'transações realizadas' },
  { value: 'R$ 3,2M', label: 'volume protegido via Pix' },
  { value: '100%',    label: 'livre de golpes em toda a história' },
  { value: '4,9 ★',  label: 'avaliação média dos usuários' },
];

export default function BlueBanner() {
  return (
    <section
      style={{ backgroundColor: '#2949CE', borderRadius: '40px 40px 0 0' }}
      className="py-20 mt-8"
    >
      <div className="max-w-[1300px] mx-auto px-6 md:px-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">

          {/* Text */}
          <div className="flex-1 text-center lg:text-left">
            <div
              className="inline-block px-3 py-1 rounded-full mb-5 text-[13px] font-bold uppercase tracking-wider"
              style={{ backgroundColor: 'rgba(255,255,255,0.15)', color: '#fff' }}
            >
              Infraestrutura
            </div>
            <h2
              style={{ fontSize: 'clamp(28px, 2.5vw, 42px)', fontWeight: 700, color: '#ffffff', lineHeight: 1.2 }}
              className="mb-5"
            >
              Pix instantâneo.<br />Segurança de banco.
            </h2>
            <p style={{ fontSize: '18px', color: 'rgba(255,255,255,0.8)', lineHeight: 1.75 }} className="max-w-[480px] mb-8 mx-auto lg:mx-0">
              A Segura Pay opera como uma instituição de pagamento regulada pelo Banco Central. Seu dinheiro fica em conta segregada e só é liberado quando você confirmar o recebimento.
            </p>
            <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
              <a
                href="#"
                style={{ backgroundColor: '#ffffff', color: '#2949CE', fontSize: '16px', fontWeight: 700 }}
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-lg hover:opacity-90 transition-opacity"
              >
                Começar agora →
              </a>
              <a
                href="#"
                style={{ border: '2px solid rgba(255,255,255,0.4)', color: '#ffffff', fontSize: '16px', fontWeight: 600 }}
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-lg hover:bg-white/10 transition-colors"
              >
                Saiba mais
              </a>
            </div>
          </div>

          {/* Stats cards */}
          <div className="flex-1 grid grid-cols-2 gap-4 w-full max-w-[440px]">
            {stats.map((stat, i) => (
              <div
                key={i}
                className="rounded-2xl p-5"
                style={{ backgroundColor: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.15)' }}
              >
                <div style={{ fontSize: '28px', fontWeight: 800, color: '#ffffff', lineHeight: 1.1, marginBottom: '6px' }}>
                  {stat.value}
                </div>
                <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.7)', lineHeight: 1.5 }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
