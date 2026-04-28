export default function Personas() {
  return (
    <section id="para-voce" className="py-20 bg-white">
      <div className="max-w-[1300px] mx-auto px-6">

        <div className="text-center max-w-xl mx-auto mb-14 reveal">
          <p className="text-[#2949CE] font-bold text-[13px] tracking-widest uppercase mb-3">Para todos</p>
          <h2 className="text-[clamp(26px,3vw,38px)] font-bold text-[#061826] leading-tight">
            Segurança para quem compra<br className="hidden sm:block" /> e para quem vende.
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">

          {/* Comprador */}
          <div className="reveal rounded-2xl border border-[#e3e7f0] overflow-hidden hover:shadow-[0_5px_20px_rgba(41,73,206,0.1)] transition-shadow">
            <div className="bg-[#eef1fd] px-8 py-6 border-b border-[#d7ccfb]">
              <span className="inline-block text-[11px] font-bold tracking-wider uppercase px-3 py-1 rounded-full bg-[#2949CE] text-white mb-4">
                Para quem compra
              </span>
              <h3 className="text-[22px] font-bold text-[#061826] leading-snug">
                Você controla.<br />Você libera.
              </h3>
            </div>
            <div className="px-8 py-6 bg-white">
              <p className="text-[#465070] text-[15px] leading-relaxed mb-5">
                Seu dinheiro só vai para o vendedor quando você quiser. Nunca mais pague e torça para o produto chegar.
              </p>
              <ul className="space-y-3">
                {['Pagamento retido até sua confirmação', 'Disputa automática se algo der errado', 'Reembolso integral garantido'].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-[14px] text-[#465070]">
                    <span className="w-5 h-5 rounded-full bg-[#eef1fd] border border-[#d7ccfb] flex items-center justify-center flex-shrink-0">
                      <svg className="w-3 h-3 text-[#2949CE]" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Vendedor */}
          <div className="reveal rounded-2xl border border-[#e3e7f0] overflow-hidden hover:shadow-[0_5px_20px_rgba(26,165,110,0.1)] transition-shadow">
            <div className="bg-[#dcfce7] px-8 py-6 border-b border-[#86efac]">
              <span className="inline-block text-[11px] font-bold tracking-wider uppercase px-3 py-1 rounded-full bg-[#1AA56E] text-white mb-4">
                Para quem vende
              </span>
              <h3 className="text-[22px] font-bold text-[#061826] leading-snug">
                Mais credibilidade,<br />mais vendas.
              </h3>
            </div>
            <div className="px-8 py-6 bg-white">
              <p className="text-[#465070] text-[15px] leading-relaxed mb-5">
                Anúncios com Segura Pay geram mais confiança. Compradores fecham mais rápido quando sabem que estão protegidos.
              </p>
              <ul className="space-y-3">
                {['Garantia de recebimento após confirmação', 'Maior conversão nos seus anúncios', 'Diferencial competitivo nas vendas'].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-[14px] text-[#465070]">
                    <span className="w-5 h-5 rounded-full bg-[#dcfce7] border border-[#86efac] flex items-center justify-center flex-shrink-0">
                      <svg className="w-3 h-3 text-[#1AA56E]" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
