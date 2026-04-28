'use client';

import { useEffect, useState } from 'react';

const navLinks = ['', '', '', ''];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToForm = (e: React.MouseEvent) => {
    e.preventDefault();
    setMenuOpen(false);
    const el = document.getElementById('hero-email');
    if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'center' }); setTimeout(() => el.focus(), 600); }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300
        ${scrolled ? 'bg-white shadow-sm' : 'bg-white/95 backdrop-blur-sm'}`}
    >
      <div className="max-w-[1300px] mx-auto px-6 md:px-10 h-[72px] flex items-center justify-between gap-6">

        {/* Logo */}
        <a href="#" className="flex-shrink-0 flex items-center gap-2.5">
          <div style={{ width: 38, height: 36, borderRadius: 8, overflow: 'hidden', flexShrink: 0 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.svg" alt="Segura Pay" width={38} height={36} style={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }} />
          </div>
          <span className="font-bold text-[22px] tracking-tight" style={{ color: '#061826' }}>
            segura<span style={{ color: '#2949CE' }}>pay</span>
          </span>
        </a>

        {/* Nav links — desktop */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((l) => (
            <a key={l} href="#" className="px-4 py-2 text-[16px] font-semibold text-[#465070] hover:text-[#2949CE] rounded-lg hover:bg-[#f2f4f7] transition-colors">
              {l}
            </a>
          ))}
        </nav>

        {/* CTA — desktop */}
        <div className="hidden md:flex items-center gap-3">
          <a href="#" onClick={scrollToForm}
            className="text-[16px] font-bold text-[#2949CE] hover:underline transition-colors">
            Entrar na lista
          </a>
          <a href="#" onClick={scrollToForm}
            className="px-7 py-3 rounded-lg bg-[#2949CE] text-white font-bold text-[16px] hover:bg-[#1e3aaa] transition-colors">
            Quero ser avisado →
          </a>
        </div>

        {/* Hamburger — mobile */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden p-2 text-[#061826] rounded-lg hover:bg-[#f2f4f7]"
          aria-label="Menu"
        >
          {menuOpen ? (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path strokeLinecap="round" d="M6 6l12 12M6 18L18 6"/>
            </svg>
          ) : (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16"/>
            </svg>
          )}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-[#e3e7f0] px-6 py-4 flex flex-col gap-2">
          {navLinks.map((l) => (
            <a key={l} href="#" onClick={() => setMenuOpen(false)}
              className="py-3 text-[16px] font-semibold text-[#465070] border-b border-[#f2f4f7] last:border-0">
              {l}
            </a>
          ))}
          <a href="#" onClick={scrollToForm}
            className="mt-3 text-center py-3.5 rounded-lg bg-[#2949CE] text-white font-bold text-[16px]">
            Quero ser avisado →
          </a>
        </div>
      )}
    </header>
  );
}
