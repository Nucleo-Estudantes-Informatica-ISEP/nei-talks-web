import { notFound } from 'next/navigation';
import data from '@/data/conference.json';
import type { Speaker } from '@/lib/types';
import SpeakerDetailClient from '@/components/SpeakerDetailClient';

const speakers = data.speakers as unknown as Speaker[];

export function generateStaticParams() {
  return speakers.map((s) => ({ id: s.id }));
}

export function generateMetadata({ params }: { params: { id: string } }) {
  const speaker = speakers.find((s) => s.id === params.id);
  if (!speaker) return {};
  return {
    title: `${speaker.name} — NEI Talks 2026`,
    description: speaker.bio.pt.substring(0, 150),
  };
}

export default function SpeakerPage({ params }: { params: { id: string } }) {
  const speaker = speakers.find((s) => s.id === params.id);
  if (!speaker) notFound();
  return <SpeakerDetailClient speaker={speaker} />;
}
