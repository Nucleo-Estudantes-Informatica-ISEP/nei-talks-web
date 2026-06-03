'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { useLang } from '@/lib/i18n';
import data from '@/data/conference.json';

const NAV_ITEMS = [
  { key: 'home',      href: '/' },
  { key: 'schedule',  href: '/schedule' },
  { key: 'speakers',  href: '/speakers' },
  { key: 'resources', href: '/resources' },
] as const;

export default function Nav() {
  const pathname = usePathname();
  const { lang, setLang, t } = useLang();
  const [open, setOpen] = useState(false);

  const i = data.i18n.nav as Record<string, { pt: string; en: string }>;

  function isActive(href: string) {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  }

  return (
    <>
      {/* ── Desktop / Mobile bar ── */}
      <header
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: '4rem',
          background: '#000',
          borderBottom: '1px solid rgba(255,255,255,0.1)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 1.5rem',
          zIndex: 1000,
        }}
      >
        {/* Logo */}
        <Link href="/" onClick={() => setOpen(false)} aria-label="NEI Talks — Início">
          <Image
            src="/Artboard1.svg"
            alt="NEI Talks"
            width={120}
            height={38}
            priority
            style={{ height: '38px', width: 'auto' }}
          />
        </Link>

        {/* Desktop nav links */}
        <nav aria-label="Navegação principal" style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
          <ul
            className="hidden md:flex"
            style={{ listStyle: 'none', gap: '2rem', margin: 0, padding: 0 }}
          >
            {NAV_ITEMS.map(({ key, href }) => (
              <li key={key}>
                <Link
                  href={href}
                  style={{
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                    color: isActive(href) ? '#BF0707' : 'rgba(255,255,255,0.75)',
                    paddingBottom: '4px',
                    borderBottom: isActive(href) ? '2px solid #BF0707' : '2px solid transparent',
                    transition: 'color 150ms ease, border-color 150ms ease',
                  }}
                >
                  {t(i[key])}
                </Link>
              </li>
            ))}
          </ul>

          {/* Language toggle */}
          <div className="nei-lang-toggle" role="group" aria-label="Language / Idioma">
            <button
              className={`nei-lang-btn ${lang === 'pt' ? 'active' : ''}`}
              onClick={() => setLang('pt')}
              aria-pressed={lang === 'pt'}
            >
              PT
            </button>
            <button
              className={`nei-lang-btn ${lang === 'en' ? 'active' : ''}`}
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
            >
              EN
            </button>
          </div>

          {/* Hamburger */}
          <button
            className="md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={open}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '4px',
              display: 'flex',
              flexDirection: 'column',
              gap: '5px',
            }}
          >
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                style={{
                  display: 'block',
                  width: '22px',
                  height: '2px',
                  background: '#fff',
                  transition: 'transform 250ms ease, opacity 250ms ease',
                  transform:
                    i === 0 && open
                      ? 'rotate(45deg) translate(5px, 5px)'
                      : i === 1 && open
                        ? 'scaleX(0)'
                        : i === 2 && open
                          ? 'rotate(-45deg) translate(5px, -5px)'
                          : 'none',
                  opacity: i === 1 && open ? 0 : 1,
                }}
              />
            ))}
          </button>
        </nav>
      </header>

      {/* ── Mobile drawer ── */}
      <div
        aria-hidden={!open}
        style={{
          position: 'fixed',
          top: '4rem',
          left: 0,
          right: 0,
          background: '#000',
          borderBottom: '2px solid #BF0707',
          transform: open ? 'translateY(0)' : 'translateY(-110%)',
          transition: 'transform 300ms ease',
          zIndex: 999,
          padding: '1.5rem',
        }}
      >
        <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {NAV_ITEMS.map(({ key, href }) => (
            <li key={key}>
              <Link
                href={href}
                onClick={() => setOpen(false)}
                style={{
                  fontSize: '1.25rem',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                  color: isActive(href) ? '#BF0707' : '#fff',
                }}
              >
                {t(i[key])}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
