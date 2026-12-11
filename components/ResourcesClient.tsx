'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { useLang } from '@/lib/i18n';
import data from '@/data/conference.json';
import Reveal from './Reveal';
import type { Resource, Speaker } from '@/lib/types';

const resources = data.resources as unknown as Resource[];
const speakers  = data.speakers  as unknown as Speaker[];
const speakerMap = Object.fromEntries(speakers.map((s) => [s.id, s]));

type DayFilter = '' | '1' | '2' | '3';

export default function ResourcesClient() {
  const { t, lang } = useLang();
  const i = data.i18n;
  const [dayFilter,     setDayFilter]     = useState<DayFilter>('');
  const [speakerFilter, setSpeakerFilter] = useState('');
  const [copied, setCopied] = useState<string | null>(null);

  const visible = resources.filter((r) => {
    if (dayFilter     && String(r.day) !== dayFilter)   return false;
    if (speakerFilter && r.speakerId  !== speakerFilter) return false;
    return true;
  });

  async function share(speakerId: string, title: string) {
    const url = `${window.location.origin}/speakers/${speakerId}`;
    if (navigator.share) {
      try { await navigator.share({ title, url }); } catch { /* cancelled */ }
    } else {
      await navigator.clipboard.writeText(url);
      setCopied(speakerId);
      setTimeout(() => setCopied(null), 2000);
    }
  }

  return (
    <div style={{ background: '#000', minHeight: '100vh' }}>
      <div className="nei-section">
        {/* Title */}
        <Reveal>
          <h1 className="nei-section-title">{t(i.resources_page.title)}</h1>
        </Reveal>
        <Reveal delay={0.05}>
          <p style={{ fontSize: '0.88rem', color: 'rgba(255,255,255,0.5)', marginBottom: '2.5rem', lineHeight: 1.7, maxWidth: '640px' }}>
            {t(i.resources_page.intro)}
          </p>
        </Reveal>

        {/* Filters */}
        <Reveal delay={0.1}>
          <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', marginBottom: '2.5rem' }}>
            {/* Day filter */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              <label
                htmlFor="day-filter"
                style={{ fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)' }}
              >
                {t(i.resources_page.filter_day)}
              </label>
              <select
                id="day-filter"
                className="nei-select"
                value={dayFilter}
                onChange={(e) => setDayFilter(e.target.value as DayFilter)}
              >
                <option value="">{t(i.resources_page.alldays)}</option>
                <option value="1">{t({ pt: 'Dia 1', en: 'Day 1' })}</option>
                <option value="2">{t({ pt: 'Dia 2', en: 'Day 2' })}</option>
                <option value="3">{t({ pt: 'Dia 3', en: 'Day 3' })}</option>
              </select>
            </div>

            {/* Speaker filter */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              <label
                htmlFor="speaker-filter"
                style={{ fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)' }}
              >
                {t(i.resources_page.filter_speaker)}
              </label>
              <select
                id="speaker-filter"
                className="nei-select"
                value={speakerFilter}
                onChange={(e) => setSpeakerFilter(e.target.value)}
              >
                <option value="">{t(i.resources_page.allspeakers)}</option>
                {speakers.map((s) => (
                  <option key={s.id} value={s.id}>{s.name}</option>
                ))}
              </select>
            </div>
          </div>
        </Reveal>

        {/* Resource cards */}
        <AnimatePresence mode="popLayout">
          {visible.length === 0 ? (
            <motion.p
              key="no-results"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{ fontSize: '0.88rem', color: 'rgba(255,255,255,0.35)', fontStyle: 'italic' }}
            >
              {t(i.resources_page.noresults)}
            </motion.p>
          ) : (
            visible.map((r, idx) => {
              const speaker = speakerMap[r.speakerId];
              const title = lang === 'en' ? r.title.en : r.title.pt;
              const hasContent = r.slides || r.video || r.links.length > 0;

              return (
                <motion.div
                  key={r.speakerId}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ delay: 0.05 * idx, duration: 0.35, ease: [0.22, 0.03, 0.26, 1] }}
                  style={{ marginBottom: '1.25rem' }}
                >
                  <div className="nei-card">
                    {/* Header */}
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'flex-start',
                        gap: '1rem',
                        flexWrap: 'wrap',
                        marginBottom: '1rem',
                      }}
                    >
                      <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center', flexWrap: 'wrap' }}>
                        {speaker && (
                          <Link
                            href={`/speakers/${speaker.id}`}
                            style={{ fontSize: '0.82rem', fontWeight: 700, color: '#BF0707', textDecoration: 'underline', textUnderlineOffset: '3px' }}
                          >
                            {speaker.name}
                          </Link>
                        )}
                        <span className="nei-badge nei-badge-day">
                          {t({ pt: `Dia ${r.day}`, en: `Day ${r.day}` })}
                        </span>
                      </div>
                      <button
                        className="nei-btn-outline nei-btn-sm"
                        onClick={() => share(r.speakerId, title)}
                        disabled={!hasContent}
                        style={{ flexShrink: 0 }}
                      >
                        {copied === r.speakerId
                          ? t(i.resources_page.copied)
                          : t(i.resources_page.share)}
                      </button>
                    </div>

                    <h2 style={{ fontSize: '1rem', marginBottom: '0.5rem' }}>{title}</h2>

                    {/* Resources or placeholder */}
                    {!hasContent ? (
                      <p style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.3)', fontStyle: 'italic', marginTop: '0.75rem' }}>
                        {t(i.speaker_detail.no_resources)}
                      </p>
                    ) : (
                      <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginTop: '1rem' }}>
                        {r.slides && (
                          <a href={r.slides} className="nei-btn nei-btn-sm">{t(i.resources_page.slides)}</a>
                        )}
                        {r.video && (
                          <a href={r.video} className="nei-btn nei-btn-sm">{t(i.resources_page.video)}</a>
                        )}
                        {r.links.map((l) => (
                          <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" className="nei-btn-outline nei-btn-sm">
                            {l.label}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
