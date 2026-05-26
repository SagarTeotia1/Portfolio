import React, { useState, useEffect } from 'react';

const navLinks = [
  { href: '#about',       label: 'About' },
  { href: '#recognition', label: 'Recognition' },
  { href: '#experience',  label: 'Experience' },
  { href: '#projects',    label: 'Projects' },
  { href: '#contact',     label: 'Contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen]         = useState(false);
  const [scrolled, setScrolled]     = useState(false);
  const [active, setActive]         = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const ids = navLinks.map((l) => l.href.slice(1));
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); });
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );
    ids.forEach((id) => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0, left: 0, right: 0,
        zIndex: 1000,
        background: scrolled ? 'rgba(250,248,242,0.96)' : '#FAF8F2',
        borderBottom: '2px solid #1A1A1A',
        backdropFilter: scrolled ? 'blur(8px)' : 'none',
        transition: 'background 0.2s, backdrop-filter 0.2s',
      }}
    >
      <div
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '0 24px',
          height: scrolled ? '56px' : '64px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          transition: 'height 0.2s',
        }}
      >
        {/* Logo */}
        <a href="#home" style={{ display: 'flex', alignItems: 'center', flexShrink: 0 }}>
          <img
            src="/ST.png"
            alt="Sagar Teotia"
            style={{ height: scrolled ? '32px' : '38px', width: 'auto', display: 'block', objectFit: 'contain', transition: 'height 0.2s' }}
          />
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex" style={{ alignItems: 'center', gap: '0' }}>
          {navLinks.map((link) => {
            const isActive = active === link.href.slice(1);
            return (
              <a
                key={link.href}
                href={link.href}
                style={{
                  position: 'relative',
                  fontFamily: 'Space Grotesk, sans-serif',
                  fontWeight: isActive ? '700' : '500',
                  fontSize: '0.75rem',
                  color: isActive ? '#8B6244' : '#1A1A1A',
                  padding: '6px 16px',
                  letterSpacing: '0.07em',
                  textTransform: 'uppercase',
                  transition: 'color 0.15s',
                  display: 'block',
                }}
                onMouseEnter={(e) => { if (!isActive) e.currentTarget.style.color = '#8B6244'; }}
                onMouseLeave={(e) => { if (!isActive) e.currentTarget.style.color = '#1A1A1A'; }}
              >
                {link.label}
                {isActive && (
                  <span
                    style={{
                      position: 'absolute',
                      bottom: '-2px',
                      left: '16px',
                      right: '16px',
                      height: '2px',
                      background: '#8B6244',
                    }}
                  />
                )}
              </a>
            );
          })}

          <a
            href="#contact"
            style={{
              marginLeft: '16px',
              background: '#1A1A1A',
              color: '#FAF8F2',
              padding: '7px 18px',
              fontFamily: 'Space Grotesk, sans-serif',
              fontSize: '0.72rem',
              fontWeight: '700',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              border: '2px solid #1A1A1A',
              boxShadow: '2px 2px 0 #8B6244',
              display: 'block',
              transition: 'background 0.12s, box-shadow 0.12s, transform 0.12s',
              textDecoration: 'none',
              whiteSpace: 'nowrap',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = '#8B6244';
              e.currentTarget.style.borderColor = '#8B6244';
              e.currentTarget.style.transform = 'translate(-1px,-1px)';
              e.currentTarget.style.boxShadow = '3px 3px 0 #3D2B1F';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = '#1A1A1A';
              e.currentTarget.style.borderColor = '#1A1A1A';
              e.currentTarget.style.transform = 'translate(0,0)';
              e.currentTarget.style.boxShadow = '2px 2px 0 #8B6244';
            }}
          >
            Let's Talk →
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden"
          onClick={() => setIsOpen(!isOpen)}
          style={{
            background: isOpen ? '#1A1A1A' : 'transparent',
            border: '2px solid #1A1A1A',
            padding: '5px 11px',
            cursor: 'pointer',
            fontFamily: 'Space Mono, monospace',
            fontSize: '0.62rem',
            fontWeight: '700',
            letterSpacing: '0.1em',
            color: isOpen ? '#FAF8F2' : '#1A1A1A',
            borderRadius: 0,
            transition: 'background 0.15s, color 0.15s',
          }}
        >
          {isOpen ? '✕' : 'MENU'}
        </button>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div
          style={{
            background: '#FAF8F2',
            borderTop: '2px solid #1A1A1A',
            padding: '8px 24px 28px',
          }}
        >
          {navLinks.map((link, i) => {
            const isActive = active === link.href.slice(1);
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  fontFamily: 'Space Grotesk, sans-serif',
                  fontWeight: '700',
                  fontSize: '1.3rem',
                  color: isActive ? '#8B6244' : '#1A1A1A',
                  padding: '14px 0',
                  borderBottom: i < navLinks.length - 1 ? '1px solid #EDE6D3' : 'none',
                  letterSpacing: '-0.01em',
                }}
              >
                {link.label}
                <span style={{ fontFamily: 'Space Mono, monospace', fontSize: '0.6rem', color: '#8B6244', opacity: 0.6 }}>
                  0{i + 1}
                </span>
              </a>
            );
          })}
          <a
            href="#contact"
            onClick={() => setIsOpen(false)}
            style={{
              display: 'block',
              marginTop: '20px',
              background: '#1A1A1A',
              color: '#FAF8F2',
              padding: '14px 20px',
              fontFamily: 'Space Grotesk, sans-serif',
              fontWeight: '700',
              fontSize: '0.82rem',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              textAlign: 'center',
              border: '2px solid #1A1A1A',
              boxShadow: '3px 3px 0 #8B6244',
            }}
          >
            Let's Talk →
          </a>
        </div>
      )}
    </nav>
  );
}
