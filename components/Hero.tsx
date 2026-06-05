'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { useLang } from '@/lib/i18n';
import data from '@/data/conference.json';

const ease = [0.22, 0.03, 0.26, 1] as const;

export default function Hero() {
  const { lang, t } = useLang();
  const i = data.i18n;
  const c = data.conference;
  const dayCount = 3;
  const speakerCount = data.speakers.length;

  return (
    <section
      style={{
        minHeight: '100vh',
        background: '#000',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
        borderBottom: '1px solid rgba(239,7,7,0.3)',
      }}
    >
      {/* Decorative vertical line */}
      <div className="nei-hero-line" />

      {/* Decorative grid dots */}
      <div
        aria-hidden
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'radial-gradient(circle, rgba(239,7,7,0.06) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          pointerEvents: 'none',
        }}
      />

      {/* Content */}
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 1.5rem 0 calc(8% + 2.5rem)',
          width: '100%',
          position: 'relative',
          zIndex: 1,
        }}
      >
        {/* Eyebrow */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease }}
          style={{
            fontSize: '0.75rem',
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: '0.22em',
            color: '#BF0707',
            marginBottom: '1.25rem',
          }}
        >
          {t(i.hero.eyebrow)} — {t(c.dates)} · {c.location}
        </motion.p>

        {/* Red accent bar */}
        <motion.div
          initial={{ scaleX: 0, originX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.5, delay: 0.2, ease }}
          style={{ width: '72px', height: '3px', background: '#BF0707', marginBottom: '1.5rem' }}
        />

        {/* Main title */}
        <div style={{ overflow: 'hidden' }}>
          <motion.h1
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease }}
            style={{
              fontSize: 'clamp(4.5rem, 14vw, 11rem)',
              lineHeight: 0.9,
              marginBottom: '0.5rem',
              fontWeight: 700,
            }}
          >
            <span style={{ display: 'block', color: '#BF0707' }}>NEI</span>
            <span style={{ display: 'block', color: '#fff' }}>TALKS</span>
            <span style={{ display: 'block', color: '#BF0707' }}>2026</span>
          </motion.h1>
        </div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.55, ease }}
          style={{
            fontSize: 'clamp(0.85rem, 2vw, 1.05rem)',
            color: 'rgba(255,255,255,0.5)',
            textTransform: 'uppercase',
            letterSpacing: '0.15em',
            marginTop: '2rem',
            marginBottom: '2.5rem',
          }}
        >
          {t(c.edition)} &nbsp;·&nbsp; {dayCount} {lang === 'pt' ? 'dias' : 'days'} &nbsp;·&nbsp; {speakerCount}{' '}
          {lang === 'pt' ? 'oradores' : 'speakers'} &nbsp;·&nbsp; ISEP Porto
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7, ease }}
          style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}
        >
          <Link href="/schedule" className="nei-btn">
            {t(i.hero.cta1)}
          </Link>
          <Link href={c.inscriptionUrl} className="nei-btn-outline">
            {t(i.hero.cta2)}
          </Link>
        </motion.div>
      </div>

      {/* Bottom red line */}
      <motion.div
        initial={{ scaleX: 0, originX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.2, delay: 0.4, ease }}
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '2px',
          background: 'linear-gradient(90deg, #BF0707, rgba(239,7,7,0.1))',
        }}
      />

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        style={{
          position: 'absolute',
          bottom: '2rem',
          right: '2rem',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.5rem',
        }}
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
          style={{
            width: '1px',
            height: '40px',
            background: 'linear-gradient(to bottom, transparent, #BF0707)',
          }}
        />
        <span style={{ fontSize: '0.6rem', letterSpacing: '0.2em', color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', writingMode: 'vertical-rl' }}>
          scroll
        </span>
      </motion.div>
    </section>
  );
}
