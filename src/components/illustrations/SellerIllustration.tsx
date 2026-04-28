export default function SellerIllustration() {
  return (
    <div className="relative w-full max-w-[480px] aspect-[480/420] flex items-center justify-center">
      <div className="absolute inset-0 rounded-3xl bg-[#f0fdf4]" />

      <div className="relative z-10 w-[380px] space-y-4">
        {/* Anúncio card */}
        <div className="animate-float bg-white rounded-2xl shadow-xl p-5 border border-[#e3e7f0]">
          <div className="flex items-start justify-between mb-4">
            <div>
              <div style={{ fontSize: '13px', color: '#465070' }}>Seu anúncio</div>
              <div style={{ fontSize: '16px', fontWeight: 700, color: '#061826' }}>MacBook Pro 14" M3</div>
            </div>
            <span className="px-2.5 py-1 rounded-full text-[11px] font-bold" style={{ backgroundColor: '#dcfce7', color: '#15803d' }}>
              SEGURA AI ✓
            </span>
          </div>

          <div className="grid grid-cols-3 gap-3 mb-4">
            {[
              { icon: '👁', val: '847', label: 'visualizações' },
              { icon: '💬', val: '23', label: 'mensagens' },
              { icon: '🤝', val: '3', label: 'propostas' },
            ].map((m) => (
              <div key={m.label} className="text-center p-2 rounded-xl" style={{ backgroundColor: '#f2f4f7' }}>
                <div style={{ fontSize: '11px' }}>{m.icon}</div>
                <div style={{ fontSize: '16px', fontWeight: 700, color: '#2949CE' }}>{m.val}</div>
                <div style={{ fontSize: '10px', color: '#465070' }}>{m.label}</div>
              </div>
            ))}
          </div>

          {/* Pix received notification */}
          <div className="flex items-center gap-3 p-3 rounded-xl" style={{ backgroundColor: '#dcfce7' }}>
            <span style={{ fontSize: '20px' }}>💰</span>
            <div>
              <div style={{ fontSize: '12px', fontWeight: 700, color: '#15803d' }}>R$ 4.200 recebido!</div>
              <div style={{ fontSize: '11px', color: '#15803d', opacity: 0.8 }}>Pix liberado pelo comprador • agora</div>
            </div>
          </div>
        </div>

        {/* Trust badge */}
        <div className="bg-white rounded-xl shadow-md px-4 py-3 flex items-center gap-3 border border-[#e3e7f0]">
          <div className="w-8 h-8 rounded-lg bg-[#1AA56E] flex items-center justify-center flex-shrink-0">
            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75M15 10.5a3 3 0 11-6 0 3 3 0 016 0zm3 0h.008v.008H18V10.5zm-12 0h.008v.008H6V10.5z" />
            </svg>
          </div>
          <div>
            <div style={{ fontSize: '12px', fontWeight: 700, color: '#061826' }}>Receba com garantia</div>
            <div style={{ fontSize: '11px', color: '#465070' }}>Nunca mais risco de chargeback ou golpe</div>
          </div>
        </div>
      </div>
    </div>
  );
}
