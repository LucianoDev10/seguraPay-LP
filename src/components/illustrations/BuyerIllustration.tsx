import React from 'react';

function CubeBlock({ icon, iconNode, label, color, shadowColor = '#0a1628', labelColor = 'white', delay }: { icon?: string; iconNode?: React.ReactNode; label?: string; color: string; shadowColor?: string; labelColor?: string; delay: string }) {
  return (
    <div className={`animate-float-${delay}`} style={{ position: 'relative', width: '76px', height: '76px', flexShrink: 0 }}>
      {/* 3D shadow depth */}
      <div style={{
        position: 'absolute', top: '7px', left: '7px',
        width: '76px', height: '76px',
        backgroundColor: shadowColor, borderRadius: '16px',
      }} />
      {/* Front face */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundColor: color,
        borderRadius: '16px',
        border: `2.5px solid ${shadowColor}`,
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center', gap: '2px',
      }}>
        {iconNode ?? <span style={{ fontSize: '30px', lineHeight: 1 }}>{icon}</span>}
        {label && <span style={{ fontSize: '9px', fontWeight: 800, color: labelColor, letterSpacing: '0.06em' }}>{label}</span>}
      </div>
    </div>
  );
}

export default function BuyerIllustration() {
  return (
    <div className="relative w-full max-w-[480px] flex items-center justify-center py-10">
      <div className="absolute inset-0 rounded-3xl bg-[#eef1fd]" />

      <div className="relative z-10 flex items-center gap-4 px-6">

        {/* Left: integration cubes */}
        <div className="flex flex-col gap-5 flex-shrink-0">
          <CubeBlock
            iconNode={
              // eslint-disable-next-line @next/next/no-img-element
              <img src="https://cdn.simpleicons.org/whatsapp/ffffff" width="32" height="32" alt="" />
            }
            label="WHATSAPP"
            color="#25D366"
            delay="d1"
          />
          <CubeBlock
            iconNode={
              // eslint-disable-next-line @next/next/no-img-element
              <img src="https://cdn.simpleicons.org/pix/32bcad" width="32" height="32" alt="" />
            }
            label="PIX"
            color="#e6faf8"
            shadowColor="#b2ece6"
            labelColor="#32bcad"
            delay="d2"
          />
        </div>

        {/* Connection lines */}
        <svg width="44" height="200" className="flex-shrink-0" style={{ overflow: 'visible' }}>
          <line x1="0" y1="76" x2="44" y2="105" stroke="#2949CE" strokeWidth="1.5" strokeDasharray="4 3" opacity="0.5" />
          <line x1="0" y1="152" x2="44" y2="125" stroke="#2949CE" strokeWidth="1.5" strokeDasharray="4 3" opacity="0.5" />
          <circle cx="0" cy="76" r="3" fill="#25D366" />
          <circle cx="0" cy="152" r="3" fill="#32bcad" />
          <circle cx="44" cy="105" r="3" fill="#2949CE" />
          <circle cx="44" cy="125" r="3" fill="#2949CE" />
        </svg>

        {/* Phone */}
        <div className="relative flex-shrink-0">
          <div
            className="animate-float"
            style={{ transform: 'perspective(900px) rotateY(-18deg) rotateX(3deg)' }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/iphonepronto.png"
              alt="SeguraPay no WhatsApp"
              style={{
                width: '200px',
                height: 'auto',
                display: 'block',
                filter: 'drop-shadow(16px 24px 40px rgba(41,73,206,0.30)) drop-shadow(0 8px 20px rgba(0,0,0,0.25))',
              }}
            />
          </div>

          {/* Floating badge — amount */}
          <div className="animate-float-d1" style={{
            position: 'absolute', right: '-28px', top: '40px',
            backgroundColor: '#fff', borderRadius: '12px', padding: '7px 12px',
            boxShadow: '0 8px 24px rgba(0,0,0,0.12)', border: '1px solid #e3e7f0', zIndex: 10,
          }}>
            <div style={{ fontSize: '13px', fontWeight: 800, color: '#1AA56E' }}>R$ 5.500</div>
            <div style={{ fontSize: '9px', color: '#465070' }}>protegido ✓</div>
          </div>

          {/* Floating badge — zero risk */}
          <div className="animate-float-d2" style={{
            position: 'absolute', left: '-22px', bottom: '70px',
            backgroundColor: '#2949CE', borderRadius: '12px', padding: '7px 12px',
            boxShadow: '0 8px 24px rgba(41,73,206,0.3)', zIndex: 10,
          }}>
            <div style={{ fontSize: '11px', fontWeight: 700, color: '#fff' }}>🔒 Zero golpes</div>
          </div>
        </div>
      </div>
    </div>
  );
}
