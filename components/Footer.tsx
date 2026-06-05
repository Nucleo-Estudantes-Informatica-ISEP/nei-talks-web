'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useLang } from '@/lib/i18n';
import data from '@/data/conference.json';

export default function Footer() {
  const { t } = useLang();
  const i = data.i18n;
  const year = new Date().getFullYear();
  const instagramUrl = 'https://www.instagram.com/nei_isep/';

  return (
    <footer
      style={{
        background: '#000',
        borderTop: '1px solid rgba(255,255,255,0.1)',
        padding: '3rem 1.5rem 2rem',
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            flexWrap: 'wrap',
            gap: '2rem',
            marginBottom: '2rem',
          }}
        >
          {/* Logo + tagline */}
          <div>
            <Link href="/">
              <Image
                src="/Artboard1.svg"
                alt="NEI Talks"
                width={100}
                height={32}
                style={{ height: '32px', width: 'auto', opacity: 0.85, marginBottom: '0.75rem' }}
              />
            </Link>
            <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
              ISEP, Porto · 2026
            </p>
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-block',
                marginTop: '0.75rem',
                fontSize: '0.72rem',
                fontWeight: 700,
                color: '#BF0707',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
              }}
            >
              Instagram @nei_isep
            </a>
          </div>

          {/* Nav links */}
          <nav>
            <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {(['home', 'schedule', 'speakers', 'resources'] as const).map((key) => (
                <li key={key}>
                  <Link
                    href={key === 'home' ? '/' : `/${key}`}
                    style={{
                      fontSize: '0.72rem',
                      fontWeight: 600,
                      textTransform: 'uppercase',
                      letterSpacing: '0.1em',
                      color: 'rgba(255,255,255,0.45)',
                      transition: 'color 150ms ease',
                    }}
                    onMouseEnter={(e) => ((e.target as HTMLElement).style.color = '#BF0707')}
                    onMouseLeave={(e) => ((e.target as HTMLElement).style.color = 'rgba(255,255,255,0.45)')}
                  >
                    {t((data.i18n.nav as Record<string, { pt: string; en: string }>)[key])}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            borderTop: '1px solid rgba(255,255,255,0.08)',
            paddingTop: '1.25rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '0.5rem',
          }}
        >
          <p style={{ fontSize: '0.68rem', color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
            {t(i.footer.org)} · © {year} {t(i.footer.copyright)}
          </p>
          <span
            style={{
              fontSize: '0.68rem',
              fontWeight: 700,
              color: '#BF0707',
              textTransform: 'uppercase',
              letterSpacing: '0.12em',
            }}
          >
            NEI TALKS 2026
          </span>
        </div>
      </div>
    </footer>
  );
}
