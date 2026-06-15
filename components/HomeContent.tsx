'use client';

import Link from 'next/link';
import { useLang } from '@/lib/i18n';
import data from '@/data/conference.json';
import Countdown from './Countdown';
import Reveal from './Reveal';
import type { ScheduleSlot, Speaker } from '@/lib/types';

const speakers = data.speakers as unknown as Speaker[];

// Parse time string like "11:10 - 11:40" to minutes for sorting
function parseTimeToMinutes(timeStr: string): number {
  const match = timeStr.match(/(\d{1,2}):(\d{2})/);
  if (match) {
    return parseInt(match[1], 10) * 60 + parseInt(match[2], 10);
  }
  return 0;
}

// Sort speakers by day, then by talk time
const sortedSpeakers = [...speakers].sort((a, b) => {
  if (a.day !== b.day) return a.day - b.day;
  return parseTimeToMinutes(a.talk.time) - parseTimeToMinutes(b.talk.time);
});

type DayKey = 'day1' | 'day2' | 'day3';

const DAY_THEMES = [
  { day: 1, date: '16 Jun', theme: { pt: 'Abertura · Workshops · Alumnis', en: 'Opening · Workshops · Alumni' }, color: '#BF0707' },
  { day: 2, date: '17 Jun', theme: { pt: 'Career Paths · Churrasco', en: 'Career Paths · Barbecue' }, color: '#BF0707' },
  { day: 3, date: '18 Jun', theme: { pt: 'Dia AWS · Encerramento', en: 'AWS Day · Closing' }, color: '#BF0707' },
];

function initials(name: string) {
  return name.split(' ').slice(0, 2).map((w) => w[0]).join('');
}

export default function HomeContent() {
  const { t } = useLang();
  const i = data.i18n;

  return (
    <>
      {/* ── Countdown ── */}
      <section style={{ background: '#000', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="nei-section">
          <Reveal>
            <h2 className="nei-section-title">{t(i.countdown.title)}</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Countdown />
          </Reveal>
        </div>
      </section>

      {/* ── 3 Days ── */}
      <section style={{ background: '#050505', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="nei-section">
          <Reveal>
            <h2 className="nei-section-title">{t(i.days_section.title)}</h2>
          </Reveal>
          <div className="nei-days-grid">
            {DAY_THEMES.map(({ day, date, theme }, idx) => {
              const daySlots = (data.schedule as Record<DayKey, ScheduleSlot[]>)[`day${day}` as DayKey]
                .filter((slot) => slot.type !== 'break')
                .filter((slot, slotIdx, slots) => slots.findIndex((s) => t(s.title) === t(slot.title)) === slotIdx)
                .slice(0, 5);
              return (
                <Reveal key={day} delay={0.1 * idx}>
                  <div className="nei-card" style={{ height: '100%' }}>
                    <span
                      style={{
                        display: 'block',
                        fontSize: 'clamp(3rem, 7vw, 5rem)',
                        fontWeight: 700,
                        color: '#BF0707',
                        lineHeight: 1,
                        marginBottom: '0.5rem',
                        letterSpacing: '-0.03em',
                      }}
                    >
                      0{day}
                    </span>
                    <h3
                      style={{
                        fontSize: '0.9rem',
                        letterSpacing: '0.1em',
                        marginBottom: '0.5rem',
                        color: 'rgba(255,255,255,0.6)',
                      }}
                    >
                      {date}
                    </h3>
                    <p
                      style={{
                        fontSize: '0.78rem',
                        color: '#BF0707',
                        textTransform: 'uppercase',
                        letterSpacing: '0.08em',
                        marginBottom: '1.25rem',
                        fontWeight: 600,
                      }}
                    >
                      {t(theme)}
                    </p>
                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.4rem',
                        marginBottom: '1.5rem',
                      }}
                    >
                      {daySlots.length > 0 ? (
                        daySlots.map((slot) => (
                          <p key={`${day}-${slot.time}-${t(slot.title)}`} style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.65)' }}>
                            {t(slot.title)}
                            <span style={{ color: 'rgba(255,255,255,0.3)', marginLeft: '0.4rem', fontSize: '0.72rem' }}>
                              · {slot.time}
                            </span>
                          </p>
                        ))
                      ) : (
                        <p style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.45)' }}>
                          {t({ pt: 'Programa a anunciar', en: 'Program to be announced' })}
                        </p>
                      )}
                    </div>
                    <Link
                      href={`/schedule#day${day}`}
                      className="nei-btn-outline nei-btn-sm"
                    >
                      {t(i.days_section.view)}
                    </Link>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Speakers ── */}
      <section style={{ background: '#000', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="nei-section">
          <Reveal>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem', marginBottom: '3rem' }}>
              <h2 style={{ fontSize: 'clamp(1.5rem, 4vw, 2.25rem)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em', borderBottom: '2px solid #BF0707', paddingBottom: '1rem' }}>
                {t(i.speakers_section.title)}
              </h2>
              <Link
                href="/speakers"
                style={{ fontSize: '0.78rem', fontWeight: 700, color: '#BF0707', textTransform: 'uppercase', letterSpacing: '0.1em', whiteSpace: 'nowrap' }}
              >
                {t(i.speakers_section.cta)}
              </Link>
            </div>
          </Reveal>
          <div className="nei-speakers-grid">
            {sortedSpeakers.map((s, idx) => (
              <Reveal key={s.id} delay={0.07 * idx}>
                <Link href={`/speakers/${s.id}`} className="nei-card-link">
                  <div className="nei-card" style={{ cursor: 'pointer' }}>
                    <div className="nei-avatar">
                      {s.photo ? (
                        <img
                          src={s.photo}
                          alt={s.name}
                          style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }}
                        />
                      ) : (
                        initials(s.name)
                      )}
                    </div>
                    <div style={{ display: 'flex', gap: '0.4rem', marginBottom: '0.75rem', flexWrap: 'wrap' }}>
                      <span className={`nei-badge nei-badge-day`}>Dia {s.day}</span>
                      <span className={`nei-badge nei-badge-${s.talk.type}`}>{t((data.i18n.badges as Record<string, { pt: string; en: string }>)[s.talk.type])}</span>
                    </div>
                    <h3 style={{ fontSize: '1rem', marginBottom: '0.3rem' }}>{s.name}</h3>
                    <p style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.5)', marginBottom: '0.2rem' }}>{t(s.title)}</p>
                    <p style={{ fontSize: '0.78rem', color: '#BF0707', fontWeight: 600 }}>{s.company}</p>
                    <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)', marginTop: '0.75rem', lineHeight: 1.4 }}>
                      {t(s.talk.title)}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Band ── */}
      <section
        style={{
          background: '#BF0707',
          padding: '5rem 1.5rem',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Grid dots overlay */}
        <div
          aria-hidden
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: 'radial-gradient(circle, rgba(0,0,0,0.1) 1px, transparent 1px)',
            backgroundSize: '36px 36px',
            pointerEvents: 'none',
          }}
        />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <Reveal>
            <p style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.7)', marginBottom: '0.75rem' }}>
              NEI TALKS 2026 · ISEP, Porto
            </p>
            <h2
              style={{
                fontSize: 'clamp(2rem, 5vw, 3.5rem)',
                fontWeight: 700,
                color: '#fff',
                marginBottom: '1rem',
              }}
            >
              {t(i.cta_band.title)}
            </h2>
            <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.8)', marginBottom: '2rem', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
              {t(i.cta_band.sub)}
            </p>
            <Link
              href={data.conference.inscriptionUrl}
              style={{
                display: 'inline-block',
                padding: '0.9rem 2.5rem',
                background: '#000',
                color: '#fff',
                fontWeight: 700,
                fontSize: '0.78rem',
                textTransform: 'uppercase',
                letterSpacing: '0.12em',
                border: '1px solid #000',
                transition: 'background 150ms ease, color 150ms ease',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.background = '#fff';
                (e.currentTarget as HTMLElement).style.color = '#BF0707';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.background = '#000';
                (e.currentTarget as HTMLElement).style.color = '#fff';
              }}
            >
              {t(i.cta_band.btn)}
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
