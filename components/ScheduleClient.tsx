'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { useLang } from '@/lib/i18n';
import data from '@/data/conference.json';
import Reveal from './Reveal';
import type { ScheduleSlot, Speaker } from '@/lib/types';

type DayKey = 'day1' | 'day2' | 'day3';

const speakerMap = Object.fromEntries(
  (data.speakers as unknown as Speaker[]).map((s) => [s.id, s])
);

const DAYS: { key: DayKey; label: { pt: string; en: string }; date: string }[] = [
  { key: 'day1', label: { pt: 'Dia 1 — 16 Jun', en: 'Day 1 — Jun 16' }, date: '16 Jun' },
  { key: 'day2', label: { pt: 'Dia 2 — 17 Jun', en: 'Day 2 — Jun 17' }, date: '17 Jun' },
  { key: 'day3', label: { pt: 'Dia 3 — 18 Jun', en: 'Day 3 — Jun 18' }, date: '18 Jun' },
];

const VALID_DAYS: DayKey[] = ['day1', 'day2', 'day3'];

function badgeClass(type: string) {
  if (type === 'keynote')  return 'nei-badge nei-badge-keynote';
  if (type === 'workshop') return 'nei-badge nei-badge-workshop';
  return 'nei-badge nei-badge-talk';
}

export default function ScheduleClient() {
  const { t } = useLang();
  const i = data.i18n;

  const [activeDay, setActiveDay] = useState<DayKey>(() => {
    if (typeof window !== 'undefined') {
      const hash = window.location.hash.replace('#', '') as DayKey;
      if (['day1', 'day2', 'day3'].includes(hash)) return hash;
    }
    return 'day1';
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const hash = window.location.hash.replace('#', '') as DayKey;
    if (VALID_DAYS.includes(hash)) queueMicrotask(() => setActiveDay(hash));
  }, []);

  function switchDay(key: DayKey) {
    setActiveDay(key);
    window.history.replaceState(null, '', `#${key}`);
  }

  const slots = (data.schedule as Record<DayKey, ScheduleSlot[]>)[activeDay];

  function getSpeakers(slot: ScheduleSlot): Speaker[] {
    const ids = slot.speakerIds ?? (slot.speakerId ? [slot.speakerId] : []);
    return ids.map((id) => speakerMap[id]).filter(Boolean);
  }

  return (
    <div style={{ background: '#000', minHeight: '100vh' }}>
      <div className="nei-section">
        {/* Page title */}
        <Reveal>
          <h1 className="nei-section-title" style={{ marginBottom: '2rem' }}>
            {t(i.schedule_page.title)}
          </h1>
        </Reveal>

        {/* Tab bar */}
        <Reveal delay={0.05}>
          <div className="nei-tab-bar" role="tablist">
            {DAYS.map(({ key, label }) => (
              <button
                key={key}
                role="tab"
                aria-selected={activeDay === key}
                className={`nei-tab ${activeDay === key ? 'active' : ''}`}
                onClick={() => switchDay(key)}
              >
                {t(label)}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Timeline */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeDay}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: [0.22, 0.03, 0.26, 1] }}
          >
            <div className="nei-timeline">
              {slots.map((slot, idx) => {
                const speaker = slot.speakerId ? speakerMap[slot.speakerId] : null;
                const isBreak = slot.type === 'break';

                return (
                  <motion.div
                    key={`${activeDay}-${idx}`}
                    className="nei-timeline-item"
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * idx, duration: 0.4, ease: [0.22, 0.03, 0.26, 1] }}
                  >
                    <span className="nei-timeline-time">{slot.time}</span>
                    <div className="nei-timeline-dot" />

                    <div
                      className={`nei-card nei-timeline-card ${isBreak ? 'nei-timeline-break' : ''}`}
                      style={isBreak ? { cursor: 'default' } : {}}
                    >
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'flex-start',
                          gap: '1rem',
                          flexWrap: 'wrap',
                        }}
                      >
                        <div style={{ flex: 1 }}>
                          <h3
                            style={{
                              fontSize: '0.9rem',
                              fontWeight: 700,
                              letterSpacing: '0.04em',
                              marginBottom: '0.4rem',
                              color: isBreak ? 'rgba(255,255,255,0.5)' : '#fff',
                            }}
                          >
                            {t(slot.title)}
                          </h3>
                          <p style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.4)', letterSpacing: '0.05em' }}>
                            {slot.room}
                            {getSpeakers(slot).length > 0 && (
                              <>
                                {' '}·{' '}
                                {getSpeakers(slot).map((sp, i) => (
                                  <Link
                                    key={sp.id}
                                    href={`/speakers/${sp.id}`}
                                    style={{ color: '#BF0707', textDecoration: 'underline', textUnderlineOffset: '3px' }}
                                  >
                                    {i > 0 && ', '}{sp.name}
                                  </Link>
                                ))}
                              </>
                            )}
                          </p>
                        </div>
                        {!isBreak && (
                          <span className={badgeClass(slot.type)}>
                            {t((data.i18n.badges as Record<string, { pt: string; en: string }>)[slot.type])}
                          </span>
                        )}
                      </div>

                      {/* Speaker bio teaser */}
                      {getSpeakers(slot).length > 0 && (
                        <p
                          style={{
                            fontSize: '0.75rem',
                            color: 'rgba(255,255,255,0.35)',
                            marginTop: '0.6rem',
                            lineHeight: 1.5,
                          }}
                        >
                          {getSpeakers(slot)[0].talk.description && t(getSpeakers(slot)[0].talk.description).substring(0, 120)}…
                        </p>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
