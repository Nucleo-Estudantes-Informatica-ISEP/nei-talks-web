'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { useLang } from '@/lib/i18n';
import data from '@/data/conference.json';
import Reveal from './Reveal';
import type { Speaker } from '@/lib/types';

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

function initials(name: string) {
  return name.split(' ').slice(0, 2).map((w) => w[0]).join('');
}

type Filter = 'all' | '1' | '2' | '3';

export default function SpeakersClient() {
  const { t } = useLang();
  const i = data.i18n;
  const [filter, setFilter] = useState<Filter>('all');

  const visible = filter === 'all'
    ? sortedSpeakers
    : sortedSpeakers.filter((s) => String(s.day) === filter);

  const filters: { key: Filter; label: { pt: string; en: string } }[] = [
    { key: 'all', label: i.speakers_page.all },
    { key: '1',   label: { pt: 'Dia 1', en: 'Day 1' } },
    { key: '2',   label: { pt: 'Dia 2', en: 'Day 2' } },
    { key: '3',   label: { pt: 'Dia 3', en: 'Day 3' } },
  ];

  return (
    <div style={{ background: '#000', minHeight: '100vh' }}>
      <div className="nei-section">
        <Reveal>
          <h1 className="nei-section-title">{t(i.speakers_page.title)}</h1>
        </Reveal>

        {/* Filter */}
        <Reveal delay={0.05}>
          <div className="nei-filter-bar">
            {filters.map(({ key, label }) => (
              <button
                key={key}
                className={`nei-filter-btn ${filter === key ? 'active' : ''}`}
                onClick={() => setFilter(key)}
              >
                {t(label)}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Grid */}
        <div className="nei-speakers-grid">
          <AnimatePresence mode="popLayout">
            {visible.map((s, idx) => (
              <motion.div
                key={s.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35, delay: 0.05 * idx, ease: [0.22, 0.03, 0.26, 1] }}
              >
                <Link href={`/speakers/${s.id}`} className="nei-card-link">
                  <div className="nei-card" style={{ cursor: 'pointer', height: '100%' }}>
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
                      <span className="nei-badge nei-badge-day">
                        {t({ pt: `Dia ${s.day}`, en: `Day ${s.day}` })}
                      </span>
                      <span className={`nei-badge nei-badge-${s.talk.type}`}>
                        {t((data.i18n.badges as Record<string, { pt: string; en: string }>)[s.talk.type])}
                      </span>
                    </div>
                    <h2 style={{ fontSize: '1.05rem', marginBottom: '0.3rem' }}>{s.name}</h2>
                    <p style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.5)', marginBottom: '0.2rem' }}>
                      {t(s.title)}
                    </p>
                    <p style={{ fontSize: '0.78rem', color: '#BF0707', fontWeight: 600, marginBottom: '1rem' }}>
                      {s.company}
                    </p>
                    <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)', lineHeight: 1.5 }}>
                      {t(s.talk.title)}
                    </p>
                    <div
                      style={{
                        marginTop: '1.25rem',
                        fontSize: '0.7rem',
                        fontWeight: 700,
                        color: '#BF0707',
                        textTransform: 'uppercase',
                        letterSpacing: '0.1em',
                      }}
                    >
                      Ver perfil →
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
