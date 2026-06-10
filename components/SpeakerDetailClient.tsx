'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { useLang } from '@/lib/i18n';
import data from '@/data/conference.json';
import Reveal from './Reveal';
import type { Speaker } from '@/lib/types';

const ease = [0.22, 0.03, 0.26, 1] as const;

function initials(name: string) {
  return name.split(' ').slice(0, 2).map((w) => w[0]).join('');
}

export default function SpeakerDetailClient({ speaker }: { speaker: Speaker }) {
  const { t } = useLang();
  const i = data.i18n;

  const hasResources =
    speaker.resources.slides ||
    speaker.resources.video ||
    speaker.resources.links.length > 0;

  return (
    <div style={{ background: '#000', minHeight: '100vh' }}>
      <div className="nei-section">
        {/* Back link */}
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, ease }}
          style={{ marginBottom: '2.5rem' }}
        >
          <Link
            href="/speakers"
            className="nei-btn-outline nei-btn-sm"
          >
            {t(i.speaker_detail.back)}
          </Link>
        </motion.div>

        {/* Main content grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '220px 1fr',
            gap: '4rem',
            alignItems: 'start',
          }}
          className="speaker-detail-grid"
        >
          {/* Left column — avatar + social */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease }}
          >
            <div className="nei-avatar nei-avatar-lg" style={{ marginBottom: '1.5rem' }}>
              {speaker.photo ? (
                <img
                  src={speaker.photo}
                  alt={speaker.name}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }}
                />
              ) : (
                initials(speaker.name)
              )}
            </div>

            {/* Day + type badges */}
            <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
              <span className="nei-badge nei-badge-day">
                {t({ pt: `Dia ${speaker.day}`, en: `Day ${speaker.day}` })}
              </span>
              <span className={`nei-badge nei-badge-${speaker.talk.type}`}>
                {t((data.i18n.badges as Record<string, { pt: string; en: string }>)[speaker.talk.type])}
              </span>
            </div>

            {/* Social links */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {speaker.social.linkedin && (
                <a
                  href={speaker.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nei-btn-outline nei-btn-sm"
                  style={{ display: 'block', textAlign: 'center' }}
                >
                  LinkedIn
                </a>
              )}
              {speaker.social.github && (
                <a
                  href={speaker.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nei-btn-outline nei-btn-sm"
                  style={{ display: 'block', textAlign: 'center' }}
                >
                  GitHub
                </a>
              )}
              {speaker.social.twitter && (
                <a
                  href={speaker.social.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nei-btn-outline nei-btn-sm"
                  style={{ display: 'block', textAlign: 'center' }}
                >
                  Twitter / X
                </a>
              )}
            </div>
          </motion.div>

          {/* Right column */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15, ease }}
            >
              <h1
                style={{
                  fontSize: 'clamp(1.8rem, 4vw, 3rem)',
                  fontWeight: 700,
                  marginBottom: '0.4rem',
                  lineHeight: 1.05,
                }}
              >
                {speaker.name}
              </h1>
              <p style={{ fontSize: '0.95rem', color: '#BF0707', fontWeight: 600, marginBottom: '0.2rem' }}>
                {t(speaker.title)}
              </p>
              <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.5)', marginBottom: '2rem', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                {speaker.company}
              </p>
              <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.75)', lineHeight: 1.8 }}>
                {t(speaker.bio)}
              </p>
            </motion.div>

            {/* Talk card */}
            <Reveal delay={0.2}>
              <div className="nei-card" style={{ marginTop: '2.5rem' }}>
                <p style={{ fontSize: '0.65rem', fontWeight: 700, color: '#BF0707', textTransform: 'uppercase', letterSpacing: '0.14em', marginBottom: '0.75rem' }}>
                  {t(i.speaker_detail.talk)}
                </p>
                <h2 style={{ fontSize: '1.1rem', marginBottom: '0.6rem' }}>{t(speaker.talk.title)}</h2>
                <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                  {speaker.talk.time} · {speaker.talk.room}
                </p>
                <p style={{ fontSize: '0.88rem', color: 'rgba(255,255,255,0.7)', lineHeight: 1.75 }}>
                  {t(speaker.talk.description)}
                </p>
              </div>
            </Reveal>

            {/* Resources */}
            <Reveal delay={0.3}>
              <div style={{ marginTop: '2.5rem' }}>
                <h2
                  style={{
                    fontSize: '0.8rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.14em',
                    color: 'rgba(255,255,255,0.4)',
                    marginBottom: '1.25rem',
                    borderBottom: '1px solid rgba(255,255,255,0.08)',
                    paddingBottom: '0.75rem',
                  }}
                >
                  {t(i.speaker_detail.resources)}
                </h2>

                {!hasResources ? (
                  <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.35)', fontStyle: 'italic' }}>
                    {t(i.speaker_detail.no_resources)}
                  </p>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {speaker.resources.video && (
                      <div className="nei-video-placeholder">{t(i.speaker_detail.video_soon)}</div>
                    )}
                    {speaker.resources.slides && (
                      <a href={speaker.resources.slides} className="nei-btn" style={{ width: 'fit-content' }}>
                        {t(i.resources_page.slides)}
                      </a>
                    )}
                    {speaker.resources.links.length > 0 && (
                      <ul className="nei-resource-links">
                        {speaker.resources.links.map((l) => (
                          <li key={l.url}>
                            <a href={l.url} target="_blank" rel="noopener noreferrer">
                              {l.label}
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      {/* Mobile responsive override */}
      <style>{`
        @media (max-width: 700px) {
          .speaker-detail-grid {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
        }
      `}</style>
    </div>
  );
}
