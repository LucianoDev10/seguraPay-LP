const steps = [
  { num: '01', color: '#2949CE', tagBg: '#eef1fd', tagColor: '#2949CE', tag: 'Vendedor', title: 'Gera o link', desc: 'Em segundos pelo WhatsApp' },
  { num: '02', color: '#2949CE', tagBg: '#eef1fd', tagColor: '#2949CE', tag: 'Comprador', title: 'Paga via Pix', desc: 'Dinheiro retido na Segura Pay' },
  { num: '03', color: '#2949CE', tagBg: '#eef1fd', tagColor: '#2949CE', tag: 'Envio', title: 'Produto entregue', desc: 'Vendedor envia normalmente' },
  { num: '04', color: '#1AA56E', tagBg: '#dcfce7', tagColor: '#15803d', tag: '✓ Liberado!', title: 'Pix liberado', desc: 'Comprador confirma recebimento' },
];

export default function HowWorksIllustration() {
  return (
    <div className="relative w-full max-w-[480px] flex items-center justify-center">
      <div className="absolute inset-0 rounded-3xl bg-[#eef1fd]" />
      <div className="relative z-10 w-full p-8 space-y-3">
        {steps.map((s, i) => (
          <div key={i} className={`animate-float-d${i % 3 + 1} bg-white rounded-xl p-4 shadow-sm border border-[#e3e7f0] flex items-center gap-4`}>
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 text-white font-bold"
              style={{ backgroundColor: s.color, fontSize: '14px' }}
            >
              {s.num}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-0.5">
                <span
                  className="text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide"
                  style={{ backgroundColor: s.tagBg, color: s.tagColor }}
                >
                  {s.tag}
                </span>
              </div>
              <div style={{ fontSize: '13px', fontWeight: 700, color: '#061826' }}>{s.title}</div>
              <div style={{ fontSize: '11px', color: '#465070' }}>{s.desc}</div>
            </div>
            {i < steps.length - 1 && (
              <svg className="w-4 h-4 flex-shrink-0" style={{ color: '#d1d5db' }} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            )}
            {i === steps.length - 1 && (
              <svg className="w-5 h-5 flex-shrink-0" style={{ color: '#1AA56E' }} fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
