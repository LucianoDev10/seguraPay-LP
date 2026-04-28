'use client';

import { useEffect, useRef, useState } from 'react';

/* ─── Stat 1: R$ 20bi+ — counts 0 → 20 with rAF ─── */
function StatMercado({ delay }: { delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(0);
  const [visible, setVisible] = useState(false);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setTimeout(() => setVisible(true), delay);
        observer.disconnect();
      }
    }, { threshold: 0.5 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [delay]);

  useEffect(() => {
    if (!visible || started.current) return;
    started.current = true;

    const duration = 1800; // ms
    const start = performance.now();

    function tick(now: number) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * 20));
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }, [visible]);

  return (
    <div
      ref={ref}
      className={`text-center transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
    >
      <div style={{ fontSize: '63px', fontWeight: 700, color: '#2949CE', lineHeight: 1.1 }}>
        R$ {count}bi+
      </div>
      <div style={{ fontSize: '18px', color: '#465070', marginTop: '8px' }}>
        mercado de usados/ano no Brasil
      </div>
    </div>
  );
}

/* ─── Stat 2: 1 em 4 — fade in only ─── */
function StatUmEmQuatro({ delay }: { delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setTimeout(() => setVisible(true), delay); observer.disconnect(); }
    }, { threshold: 0.5 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <div
      ref={ref}
      className={`text-center transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
    >
      <div style={{ fontSize: '63px', fontWeight: 700, color: '#2949CE', lineHeight: 1.1 }}>
        1 em 4
      </div>
      <div style={{ fontSize: '18px', color: '#465070', marginTop: '8px' }}>
        brasileiros já foi vítima de golpe online
      </div>
    </div>
  );
}

/* ─── Stat 3: 8.767 transações — counts 0 → 8767 with rAF ─── */
function StatTransacoes({ delay }: { delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(0);
  const [visible, setVisible] = useState(false);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setTimeout(() => setVisible(true), delay);
        observer.disconnect();
      }
    }, { threshold: 0.5 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [delay]);

  useEffect(() => {
    if (!visible || started.current) return;
    started.current = true;

    const duration = 1800;
    const start = performance.now();

    function tick(now: number) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * 8767));
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }, [visible]);

  return (
    <div
      ref={ref}
      className={`text-center transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
    >
      <div style={{ fontSize: '63px', fontWeight: 700, color: '#2949CE', lineHeight: 1.1 }}>
        {count.toLocaleString('pt-BR')}
      </div>
      <div style={{ fontSize: '18px', color: '#465070', marginTop: '8px' }}>
        transações realizadas com segurança
      </div>
    </div>
  );
}

/* ─── Section ─── */
export default function StatsSection() {
  return (
    <section style={{ backgroundColor: '#F2F4F7' }} className="py-20">
      <div className="max-w-[1300px] mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-0">

          <div className="flex items-center gap-8 md:flex-1 md:justify-center">
            <StatMercado delay={0} />
          </div>

          <div className="hidden md:block w-px h-20 bg-[#465070]/20" />

          <div className="flex items-center gap-8 md:flex-1 md:justify-center">
            <StatUmEmQuatro delay={150} />
          </div>

          <div className="hidden md:block w-px h-20 bg-[#465070]/20" />

          <div className="flex items-center gap-8 md:flex-1 md:justify-center">
            <StatTransacoes delay={300} />
          </div>

        </div>
      </div>
    </section>
  );
}
