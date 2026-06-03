'use client';

import { useEffect, useState } from 'react';
import { useLang } from '@/lib/i18n';
import data from '@/data/conference.json';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calc(target: Date): TimeLeft | null {
  const diff = target.getTime() - Date.now();
  if (diff <= 0) return null;
  return {
    days:    Math.floor(diff / 86_400_000),
    hours:   Math.floor((diff % 86_400_000) / 3_600_000),
    minutes: Math.floor((diff % 3_600_000) / 60_000),
    seconds: Math.floor((diff % 60_000) / 1_000),
  };
}

function pad(n: number, len = 2) {
  return String(n).padStart(len, '0');
}

export default function Countdown() {
  const { t } = useLang();
  const i = data.i18n.countdown as Record<string, { pt: string; en: string }>;
  const targetTime = new Date(data.conference.targetDate).getTime();
  const target = new Date(targetTime);

  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(() => calc(target));

  useEffect(() => {
    const target = new Date(targetTime);
    const id = setInterval(() => setTimeLeft(calc(target)), 1_000);
    return () => clearInterval(id);
  }, [targetTime]);

  if (!timeLeft) {
    return (
      <p style={{ fontSize: '1.5rem', fontWeight: 700, color: '#BF0707', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
        {t(i.live)}
      </p>
    );
  }

  const units = [
    { value: pad(timeLeft.days, 3), label: t(i.days) },
    { value: pad(timeLeft.hours),   label: t(i.hours) },
    { value: pad(timeLeft.minutes), label: t(i.minutes) },
    { value: pad(timeLeft.seconds), label: t(i.seconds) },
  ];

  return (
    <div className="nei-countdown">
      {units.map(({ value, label }) => (
        <div key={label} className="nei-countdown-unit">
          <span className="nei-countdown-num">{value}</span>
          <span className="nei-countdown-label">{label}</span>
        </div>
      ))}
    </div>
  );
}
