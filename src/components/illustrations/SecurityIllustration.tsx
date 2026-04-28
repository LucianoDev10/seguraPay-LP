export default function SecurityIllustration() {
  return (
    <div className="relative w-full max-w-[480px] flex items-center justify-center py-8">
      {/* Background — lavender like Trustap */}
      <div className="absolute inset-0 rounded-3xl" style={{ backgroundColor: '#ede8fc' }} />

      {/* Dot grid pattern */}
      <svg className="absolute inset-0 w-full h-full rounded-3xl" style={{ opacity: 0.15 }}>
        <defs>
          <pattern id="dots" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.5" fill="#2949CE" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#dots)" />
      </svg>

      <div className="relative z-10 flex flex-col items-center gap-6 py-8 px-6">

        {/* === Isometric Shield (SVG) === */}
        <div className="animate-float">
          <svg viewBox="0 0 260 280" width="220" height="240" fill="none">
            {/* Shield back/depth (dark) */}
            <path
              d="M138 18 L228 52 L228 148 C228 200 188 238 138 258 C88 238 48 200 48 148 L48 52 Z"
              fill="#0a1628"
            />
            {/* Shield left face */}
            <path
              d="M130 10 L220 44 L220 140 C220 192 180 230 130 250 C80 230 40 192 40 140 L40 44 Z"
              fill="#1e38a8"
            />
            {/* Shield right highlight face */}
            <path
              d="M130 10 L220 44 L220 140 C220 192 180 230 130 250 L130 10 Z"
              fill="#2949CE"
            />
            {/* Shield top gloss */}
            <path
              d="M130 10 L220 44 L175 44 L130 28 L85 44 L40 44 Z"
              fill="#4060e0"
              opacity="0.6"
            />
            {/* Inner shield outline */}
            <path
              d="M130 38 L198 62 L198 136 C198 174 168 202 130 216 C92 202 62 174 62 136 L62 62 Z"
              fill="none"
              stroke="rgba(255,255,255,0.2)"
              strokeWidth="2"
            />
            {/* Checkmark */}
            <path
              d="M100 128 L118 148 L160 104"
              stroke="white"
              strokeWidth="10"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* === Floating Pix card (isometric) === */}
        <div className="animate-float-d1 w-full max-w-[320px]">
          <div style={{ position: 'relative' }}>
            {/* Card shadow / depth */}
            <div style={{
              position: 'absolute', top: '8px', left: '8px',
              width: '100%', height: '100%',
              backgroundColor: '#0a1628', borderRadius: '16px',
            }} />
            {/* Card face */}
            <div style={{
              position: 'relative',
              background: 'linear-gradient(135deg, #2949CE 0%, #1e38a8 100%)',
              borderRadius: '16px',
              border: '2.5px solid #0a1628',
              padding: '18px 20px',
              color: 'white',
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
                <div>
                  <div style={{ fontSize: '10px', opacity: 0.7, letterSpacing: '0.08em', textTransform: 'uppercase' }}>Custódia Segura</div>
                  <div style={{ fontSize: '20px', fontWeight: 800, marginTop: '2px' }}>R$ 5.500,00</div>
                </div>
                {/* Pix logo */}
                <div style={{
                  width: '36px', height: '36px', borderRadius: '10px',
                  backgroundColor: 'rgba(255,255,255,0.15)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '18px',
                }}>⚡</div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontSize: '9px', opacity: 0.6 }}>RETIDO ATÉ CONFIRMAÇÃO</div>
                  <div style={{ fontSize: '11px', fontWeight: 700, marginTop: '2px' }}>Segura Pay Escrow</div>
                </div>
                {/* Chip */}
                <div style={{
                  width: '32px', height: '24px', borderRadius: '5px',
                  border: '1.5px solid rgba(255,255,255,0.4)',
                  display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2px', padding: '4px',
                }}>
                  {[0,1,2,3].map(i => (
                    <div key={i} style={{ backgroundColor: 'rgba(255,255,255,0.35)', borderRadius: '1px' }} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Protection badges row */}
        <div className="flex items-center gap-3 flex-wrap justify-center">
          {[
            { icon: '🔐', text: 'CPF verificado' },
            { icon: '🏦', text: 'Regulado BC' },
            { icon: '⚡', text: 'Pix instantâneo' },
          ].map((b, i) => (
            <div
              key={i}
              className={`animate-float-d${i + 1}`}
              style={{
                backgroundColor: 'white',
                borderRadius: '10px',
                padding: '7px 12px',
                display: 'flex', alignItems: 'center', gap: '6px',
                boxShadow: '0 4px 16px rgba(41,73,206,0.12)',
                border: '1px solid rgba(41,73,206,0.12)',
              }}
            >
              <span style={{ fontSize: '14px' }}>{b.icon}</span>
              <span style={{ fontSize: '11px', fontWeight: 700, color: '#061826' }}>{b.text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
