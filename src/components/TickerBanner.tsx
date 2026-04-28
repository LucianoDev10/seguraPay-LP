/* ── Ticker banner — faixa horizontal com loop contínuo ── */

const items = [
  '🔒 Escrow via Pix',
  '✅ Zero risco de golpe',
  '📱 100% pelo WhatsApp',
  '⚡ Liberação automática',
  '🛡️ Proteção para comprador e vendedor',
  '💰 Pix retido até confirmação',
  '🤝 Transações seguras',
  '🏦 Regulado pelo Banco Central',
];

const all = [...items, ...items]; // duplica para loop contínuo

export default function TickerBanner() {
  return (
    <div
      style={{
        overflow: 'hidden',
        borderTop: '1px solid #e3e7f0',
        borderBottom: '1px solid #e3e7f0',
        backgroundColor: '#ffffff',
        padding: '14px 0',
      }}
    >
      <div
        className="marquee-track"
        style={{ gap: '48px', padding: '0' }}
      >
        {all.map((item, i) => (
          <span
            key={i}
            style={{
              fontSize: '13px',
              fontWeight: 600,
              color: '#465070',
              letterSpacing: '0.02em',
              flexShrink: 0,
              whiteSpace: 'nowrap',
            }}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
