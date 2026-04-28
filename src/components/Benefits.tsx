const items = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
    title: 'Dinheiro 100% protegido',
    desc: 'O Pix fica retido até você confirmar que está tudo certo. Você não perde nada se algo der errado.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3" />
      </svg>
    ),
    title: 'Tudo pelo WhatsApp',
    desc: 'Nenhum app para baixar. Funciona onde todo mundo já está, direto no celular.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
    title: 'Liberação instantânea',
    desc: 'Confirmou o recebimento? O vendedor recebe via Pix na hora, sem atrasos ou burocracia.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
      </svg>
    ),
    title: 'Protege os dois lados',
    desc: 'Comprador não perde o dinheiro. Vendedor tem garantia total de recebimento.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
      </svg>
    ),
    title: 'Disputa em caso de problema',
    desc: 'Produto não chegou ou veio diferente? Abrimos uma disputa e garantimos o reembolso.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: 'Zero custo fixo',
    desc: 'Só pagamos quando a transação acontece. Sem mensalidade, sem surpresas.',
  },
];

export default function Benefits() {
  return (
    <section id="beneficios" className="py-20 bg-[#f2f4f7]">
      <div className="max-w-[1300px] mx-auto px-6">

        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <div className="max-w-xl reveal">
            <p className="text-[#2949CE] font-bold text-[13px] tracking-widest uppercase mb-3">Benefícios</p>
            <h2 className="text-[clamp(26px,3vw,38px)] font-bold text-[#061826] leading-tight">
              Por que usar a Segura<span className="text-[#2949CE]">Pay</span>
            </h2>
          </div>
          <p className="text-[#465070] text-[15px] max-w-sm reveal">
            A única solução de escrow C2C via WhatsApp do Brasil. Simples, rápida e confiável.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((item, i) => (
            <div
              key={i}
              className="reveal bg-white p-6 rounded-2xl border border-[#e3e7f0] hover:shadow-[0_5px_20px_rgba(41,73,206,0.08)] hover:border-[#2949CE]/20 transition-all duration-300 group"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <div className="w-12 h-12 rounded-xl bg-[#eef1fd] flex items-center justify-center mb-4 text-[#2949CE] group-hover:bg-[#2949CE] group-hover:text-white transition-colors duration-300">
                {item.icon}
              </div>
              <h3 className="font-bold text-[#061826] text-[16px] mb-2">{item.title}</h3>
              <p className="text-[14px] text-[#465070] leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
