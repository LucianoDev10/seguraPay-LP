'use client';

import { useState, useEffect, useRef } from 'react';

/* ── Typing text ── */
const typingWords = ['Compradores', 'Vendedores', 'WhatsApp', 'Eletrônicos', 'Pix'];

function TypingText() {
  const [wordIndex, setWordIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [phase, setPhase] = useState<'typing' | 'pause' | 'deleting'>('typing');

  useEffect(() => {
    const word = typingWords[wordIndex];
    let timeout: ReturnType<typeof setTimeout>;
    if (phase === 'typing') {
      if (displayed.length < word.length) {
        timeout = setTimeout(() => setDisplayed(word.slice(0, displayed.length + 1)), 80);
      } else {
        timeout = setTimeout(() => setPhase('pause'), 1800);
      }
    } else if (phase === 'pause') {
      timeout = setTimeout(() => setPhase('deleting'), 200);
    } else {
      if (displayed.length > 0) {
        timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 45);
      } else {
        setWordIndex((i) => (i + 1) % typingWords.length);
        setPhase('typing');
      }
    }
    return () => clearTimeout(timeout);
  }, [displayed, phase, wordIndex]);

  return (
    <span>
      {displayed}
      <span className="cursor-blink" style={{ color: '#2949CE' }}>|</span>
    </span>
  );
}

/* ── Particle dot flowing along a line ── */
function Particle({ color, delay, reverse }: { color: string; delay: number; reverse?: boolean }) {
  return (
    <div
      style={{
        position: 'absolute',
        top: '50%',
        width: 6,
        height: 6,
        borderRadius: '50%',
        backgroundColor: color,
        boxShadow: `0 0 8px 2px ${color}`,
        transform: 'translateY(-50%)',
        animation: `${reverse ? 'particleFlowRev' : 'particleFlow'} 1.6s ${delay}s linear infinite`,
      }}
    />
  );
}

/* ── Connection line ── */
function Line({
  active,
  color,
  reverse,
  particleCount = 3,
}: {
  active: boolean;
  color: string;
  reverse?: boolean;
  particleCount?: number;
}) {
  return (
    <div style={{ flex: 1, position: 'relative', height: 2, margin: '0 6px' }}>
      {/* Track */}
      <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(255,255,255,0.07)', borderRadius: 2 }} />
      {/* Fill */}
      <div style={{
        position: 'absolute', inset: 0,
        background: `linear-gradient(${reverse ? '270deg' : '90deg'}, transparent 0%, ${color} 100%)`,
        borderRadius: 2,
        transform: active ? 'scaleX(1)' : 'scaleX(0)',
        transformOrigin: reverse ? 'right center' : 'left center',
        transition: 'transform 0.7s cubic-bezier(0.22, 1, 0.36, 1)',
      }} />
      {/* Particles */}
      {active && Array.from({ length: particleCount }).map((_, i) => (
        <Particle key={i} color={color} delay={i * (1.6 / particleCount)} reverse={reverse} />
      ))}
    </div>
  );
}

/* ── Node ── */
function Node({
  label,
  sublabel,
  active,
  color,
  size = 52,
  children,
}: {
  label: string;
  sublabel?: string;
  active: boolean;
  color: string;
  size?: number;
  children: React.ReactNode;
}) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, minWidth: 72 }}>
      <div
        style={{
          position: 'relative',
          width: size, height: size,
          borderRadius: '50%',
          background: active ? `${color}22` : 'rgba(255,255,255,0.04)',
          border: `2px solid ${active ? color : 'rgba(255,255,255,0.12)'}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          transition: 'all 0.6s cubic-bezier(0.34, 1.2, 0.64, 1)',
          boxShadow: active ? `0 0 24px ${color}55` : 'none',
          flexShrink: 0,
        }}
      >
        {/* Pulse ring */}
        {active && (
          <div
            style={{
              position: 'absolute',
              width: size + 18, height: size + 18,
              borderRadius: '50%',
              border: `1.5px solid ${color}`,
              top: '50%', left: '50%',
              transform: 'translate(-50%, -50%)',
              animation: 'pulseRing 1.8s ease-out infinite',
            }}
          />
        )}
        {children}
      </div>
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: active ? '#fff' : '#4a5568', transition: 'color 0.4s', letterSpacing: '0.02em' }}>
          {label}
        </div>
        {sublabel && (
          <div style={{ fontSize: 10, color: active ? color : '#374151', marginTop: 2, fontWeight: 600, transition: 'color 0.4s' }}>
            {sublabel}
          </div>
        )}
      </div>
    </div>
  );
}

/* ── Shield SVG ── */
function ShieldIcon({ color = '#2949CE', size = 26 }: { color?: string; size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none">
      <path
        d="M12 2L4 5.5V11C4 15.4 7.4 19.6 12 21C16.6 19.6 20 15.4 20 11V5.5L12 2Z"
        fill={color}
        fillOpacity="0.25"
        stroke={color}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M9 12L11 14L15 10"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* ── Buyer/seller avatar SVG ── */
function PersonIcon({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
      <circle cx="12" cy="8" r="4" fill={color} fillOpacity="0.9" />
      <path d="M4 20C4 16.7 7.6 14 12 14C16.4 14 20 16.7 20 20" stroke={color} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

/* ── Loading dots ── */
function LoadingDots({ color }: { color: string }) {
  return (
    <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          style={{
            width: 5, height: 5, borderRadius: '50%',
            backgroundColor: color,
            animation: `dotBounce 1.2s ${i * 0.2}s ease-in-out infinite`,
          }}
        />
      ))}
    </div>
  );
}

/* ─────────────────────────────────────────────────
   ESCROW FLOW ANIMATION
   Phase 0 → paying (line1 active, comprador lit)
   Phase 1 → holding (shield pulses, amount shows)
   Phase 2 → delivering (package icon, neutral)
   Phase 3 → releasing (line2 active, vendedor lit)
───────────────────────────────────────────────── */
function EscrowAnimation() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setPhase((p) => (p + 1) % 4), 2400);
    return () => clearInterval(t);
  }, []);

  const compradorActive = phase === 0;
  const shieldActive    = phase === 1;
  const vendedorActive  = phase === 3;
  const line1Active     = phase === 0 || phase === 1;
  const line2Active     = phase === 3;

  const statusLogs = [
    { icon: '💸', text: 'Pix de R$ 1.500 recebido',           done: phase >= 1 },
    { icon: '🔒', text: 'Valor retido em custódia segura',    done: phase >= 2 },
    { icon: '📦', text: 'Produto entregue ao comprador',      done: phase >= 3 },
    { icon: '✅', text: 'Pix liberado ao vendedor!',          done: phase >= 4 },
  ];

  const phaseLabels = [
    'Comprador enviando Pix…',
    'Pagamento em custódia',
    'Produto sendo entregue…',
    'Pix liberado ao vendedor!',
  ];
  const phaseColors = ['#2949CE', '#2949CE', '#f59e0b', '#1AA56E'];

  return (
    <div className="relative w-full flex items-center justify-center select-none">
      {/* Background radial glow */}
      <div style={{
        position: 'absolute',
        width: 520, height: 520,
        background: 'radial-gradient(ellipse at center, rgba(41,73,206,0.12) 0%, transparent 65%)',
        borderRadius: '50%',
        pointerEvents: 'none',
      }} />

      {/* Main card */}
      <div style={{
        position: 'relative',
        width: '100%',
        maxWidth: 500,
        background: 'linear-gradient(145deg, #0c1629 0%, #101827 100%)',
        border: '1px solid rgba(41,73,206,0.35)',
        borderRadius: 24,
        padding: '28px 28px 24px',
        boxShadow: '0 0 60px rgba(41,73,206,0.12), 0 30px 60px rgba(0,0,0,0.35)',
        overflow: 'hidden',
      }}>

        {/* Dot grid overlay */}
        <div style={{
          position: 'absolute', inset: 0, borderRadius: 24, pointerEvents: 'none',
          backgroundImage: 'radial-gradient(circle, rgba(41,73,206,0.18) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          opacity: 0.6,
        }} />

        {/* Top bar */}
        <div style={{ position: 'relative', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            {/* Live indicator */}
            <div style={{
              width: 8, height: 8, borderRadius: '50%',
              backgroundColor: phaseColors[phase],
              boxShadow: `0 0 8px ${phaseColors[phase]}`,
              animation: 'liveBlink 1.2s ease-in-out infinite',
            }} />
            <span style={{ fontSize: 11, color: '#727f9f', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
              Transação ao vivo
            </span>
          </div>
          <div style={{
            fontSize: 11, fontWeight: 700,
            color: phaseColors[phase],
            background: `${phaseColors[phase]}18`,
            border: `1px solid ${phaseColors[phase]}40`,
            borderRadius: 100,
            padding: '3px 10px',
            transition: 'all 0.5s',
          }}>
            {phaseLabels[phase]}
          </div>
        </div>

        {/* Amount */}
        <div style={{ position: 'relative', textAlign: 'center', marginBottom: 28 }}>
          <div style={{ fontSize: 11, color: '#4a5568', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 6 }}>
            Em custódia
          </div>
          <div style={{
            fontSize: 38, fontWeight: 800, color: '#ffffff',
            letterSpacing: '-0.03em',
            textShadow: phase === 1 ? '0 0 30px rgba(41,73,206,0.6)' : 'none',
            transition: 'text-shadow 0.5s',
          }}>
            R$ 1.500<span style={{ fontSize: 22, color: '#4a5568' }}>,00</span>
          </div>
        </div>

        {/* Flow — 3 nodes + 2 lines */}
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 28, padding: '0 4px' }}>
          {/* Comprador */}
          <Node
            label="Comprador"
            sublabel={compradorActive ? 'enviando Pix' : undefined}
            active={compradorActive}
            color="#2949CE"
            size={50}
          >
            <PersonIcon color={compradorActive ? '#2949CE' : '#4a5568'} />
          </Node>

          <Line active={line1Active} color="#2949CE" />

          {/* SeguraPay — central, larger */}
          <Node
            label="SeguraPay"
            sublabel={shieldActive ? 'em custódia' : undefined}
            active={shieldActive || line1Active || line2Active}
            color="#2949CE"
            size={64}
          >
            <ShieldIcon
              color={shieldActive ? '#2949CE' : line2Active ? '#1AA56E' : '#2949CE'}
              size={30}
            />
          </Node>

          <Line active={line2Active} color="#1AA56E" />

          {/* Vendedor */}
          <Node
            label="Vendedor"
            sublabel={vendedorActive ? 'Pix recebido!' : undefined}
            active={vendedorActive}
            color="#1AA56E"
            size={50}
          >
            <PersonIcon color={vendedorActive ? '#1AA56E' : '#4a5568'} />
          </Node>
        </div>

        {/* Divider */}
        <div style={{ height: 1, background: 'rgba(255,255,255,0.07)', marginBottom: 20, position: 'relative' }} />

        {/* Status log */}
        <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: 10 }}>
          {statusLogs.map((s, i) => {
            const isCurrent = i === phase;
            return (
              <div
                key={i}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  opacity: s.done ? 1 : isCurrent ? 0.9 : 0.3,
                  transition: 'opacity 0.5s',
                }}
              >
                {/* Step dot */}
                <div style={{
                  width: 22, height: 22, borderRadius: '50%', flexShrink: 0,
                  background: s.done ? (i === 3 ? 'rgba(26,165,110,0.2)' : 'rgba(41,73,206,0.2)') : 'rgba(255,255,255,0.06)',
                  border: `1.5px solid ${s.done ? (i === 3 ? '#1AA56E' : '#2949CE') : 'rgba(255,255,255,0.12)'}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  transition: 'all 0.5s',
                  fontSize: 10,
                }}>
                  {s.done
                    ? <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M2 5.5L4 7.5L8 3" stroke={i === 3 ? '#1AA56E' : '#2949CE'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    : <div style={{ width: 5, height: 5, borderRadius: '50%', background: 'rgba(255,255,255,0.2)' }} />
                  }
                </div>
                {/* Text */}
                <span style={{ fontSize: 12, color: s.done ? '#e2e8f0' : '#4a5568', fontWeight: s.done ? 600 : 400, flex: 1, transition: 'color 0.5s' }}>
                  {s.icon} {s.text}
                </span>
                {/* Loading dots on current step */}
                {isCurrent && phase < 4 && <LoadingDots color="#2949CE" />}
              </div>
            );
          })}
        </div>

        {/* Bottom shine line */}
        <div style={{
          position: 'absolute', bottom: 0, left: '20%', right: '20%', height: 1,
          background: 'linear-gradient(90deg, transparent, rgba(41,73,206,0.5), transparent)',
        }} />
      </div>

      {/* Floating trust badges */}
      <div
        className="animate-float"
        style={{
          position: 'absolute', top: 8, right: -16,
          background: 'white', borderRadius: 14,
          padding: '10px 14px',
          border: '1px solid #e3e7f0',
          boxShadow: '0 8px 24px rgba(41,73,206,0.12)',
          display: 'flex', alignItems: 'center', gap: 8,
          minWidth: 160,
        }}
      >
        <div style={{ width: 32, height: 32, borderRadius: 10, background: '#eef1fd', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 2L4 5.5V11C4 15.4 7.4 19.6 12 21C16.6 19.6 20 15.4 20 11V5.5L12 2Z" fill="#2949CE" fillOpacity="0.3" stroke="#2949CE" strokeWidth="1.8"/><path d="M9 12L11 14L15 10" stroke="#2949CE" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </div>
        <div>
          <div style={{ fontSize: 12, fontWeight: 700, color: '#061826' }}>Regulado pelo BC</div>
          <div style={{ fontSize: 10, color: '#727f9f' }}>custódia segregada</div>
        </div>
      </div>

      <div
        className="animate-float-d1"
        style={{
          position: 'absolute', bottom: 28, left: -16,
          background: 'white', borderRadius: 14,
          padding: '10px 14px',
          border: '1px solid #e3e7f0',
          boxShadow: '0 8px 24px rgba(26,165,110,0.12)',
          display: 'flex', alignItems: 'center', gap: 8,
          minWidth: 155,
        }}
      >
        <div style={{ width: 32, height: 32, borderRadius: 10, background: '#dcfce7', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"/></svg>
        </div>
        <div>
          <div style={{ fontSize: 12, fontWeight: 700, color: '#061826' }}>Zero golpe</div>
          <div style={{ fontSize: 10, color: '#727f9f' }}>garantia de 100%</div>
        </div>
      </div>
    </div>
  );
}

/* ── Futuristic hero background ── */
function HeroBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;

    const COLORS = ['#2949CE', '#2949CE', '#1AA56E', '#32bcad'];
    const MAX_DIST = 170;
    const COUNT = 70;

    type P = { x: number; y: number; vx: number; vy: number; r: number; color: string };
    const pts: P[] = [];

    const resize = () => {
      canvas.width  = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    for (let i = 0; i < COUNT; i++) {
      pts.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        r: Math.random() * 1.8 + 1.2,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const p of pts) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width)  p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
      }

      // Edges
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[i].x - pts[j].x;
          const dy = pts[i].y - pts[j].y;
          const d  = Math.sqrt(dx * dx + dy * dy);
          if (d < MAX_DIST) {
            const alpha = (1 - d / MAX_DIST) * 0.28;
            ctx.beginPath();
            ctx.strokeStyle = `rgba(41,73,206,${alpha})`;
            ctx.lineWidth = 0.9;
            ctx.moveTo(pts[i].x, pts[i].y);
            ctx.lineTo(pts[j].x, pts[j].y);
            ctx.stroke();
          }
        }
      }

      // Nodes
      for (const p of pts) {
        // outer glow ring
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r + 4, 0, Math.PI * 2);
        ctx.fillStyle = p.color + '22';
        ctx.fill();
        // core dot
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = 0.7;
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      animId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
      {/* Orb 1 — blue, top-left */}
      <div style={{
        position: 'absolute', width: 750, height: 750, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(41,73,206,0.18) 0%, transparent 65%)',
        top: -250, left: -200,
        animation: 'heroOrb1 16s ease-in-out infinite',
      }} />

      {/* Orb 2 — green, bottom-right */}
      <div style={{
        position: 'absolute', width: 650, height: 650, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(26,165,110,0.14) 0%, transparent 65%)',
        bottom: -180, right: -100,
        animation: 'heroOrb2 20s ease-in-out infinite',
      }} />

      {/* Orb 3 — teal accent, center */}
      <div style={{
        position: 'absolute', width: 420, height: 420, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(41,73,206,0.10) 0%, transparent 70%)',
        top: '20%', right: '20%',
        animation: 'heroOrb3 12s ease-in-out infinite',
      }} />

      {/* Canvas particle network */}
      <canvas
        ref={canvasRef}
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
      />

      {/* Scan line */}
      <div style={{
        position: 'absolute', left: '5%', right: '5%', height: '1px',
        background: 'linear-gradient(90deg, transparent, rgba(41,73,206,0.3), rgba(26,165,110,0.2), transparent)',
        animation: 'heroScan 10s linear infinite',
      }} />
    </div>
  );
}

/* ── Hero section ── */
export default function Hero() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!valid) { setError(true); setTimeout(() => setError(false), 2000); return; }
    const list = JSON.parse(localStorage.getItem('segurapay_waitlist') || '[]');
    if (!list.includes(email.trim())) localStorage.setItem('segurapay_waitlist', JSON.stringify([...list, email.trim()]));
    setSubmitted(true);
  };

  return (
    <section className="pt-[72px] min-h-screen flex items-center relative" style={{ backgroundColor: '#F2F4F7' }}>
      <HeroBackground />
      <div className="max-w-[1300px] mx-auto px-6 md:px-10 w-full relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center py-16">

          {/* Left */}
          <div>
            <h1
              style={{ fontSize: 'clamp(2.8rem, 5vw, 4.5rem)', fontWeight: 700, color: '#061826', lineHeight: 1.15 }}
              className="mb-4"
            >
              Segurança em<br />cada transação
            </h1>

            <p style={{ fontSize: '2rem', fontWeight: 700, color: '#2949CE', lineHeight: 1.2 }} className="mb-5">
              Feito para <TypingText />
            </p>

            <p style={{ fontSize: '18px', color: '#465070', lineHeight: 1.7 }} className="max-w-[480px] mb-8">
              Uma solução completa de escrow via WhatsApp que protege compradores e vendedores de eletrônicos usados. Pague via Pix, o dinheiro fica retido até confirmar que está tudo certo.
            </p>

            {!submitted ? (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-[500px]">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="seu@email.com"
                  style={{ fontSize: '16px', borderColor: error ? '#ef4444' : '#e3e7f0' }}
                  className="flex-1 px-5 py-4 rounded-lg border-2 bg-white text-[#061826] placeholder-[#b0b8c8] outline-none focus:border-[#2949CE] transition-colors"
                />
                <button
                  type="submit"
                  style={{ backgroundColor: '#2949CE', fontSize: '16px', fontWeight: 700 }}
                  className="px-8 py-4 rounded-lg text-white hover:opacity-90 transition-opacity whitespace-nowrap"
                >
                  Quero ser avisado →
                </button>
              </form>
            ) : (
              <div
                className="inline-flex items-center gap-3 px-6 py-4 rounded-xl bg-[#dcfce7] border border-[#86efac]"
                style={{ color: '#15803d', fontSize: '16px', fontWeight: 600 }}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                Você está na lista! Te avisamos em breve.
              </div>
            )}

            <p style={{ fontSize: '14px', color: '#727f9f' }} className="mt-3">
              Gratuito para começar. Sem cartão de crédito.
            </p>
          </div>

          {/* Right — escrow animation */}
          <div className="hidden lg:block">
            <EscrowAnimation />
          </div>

        </div>
      </div>
    </section>
  );
}
