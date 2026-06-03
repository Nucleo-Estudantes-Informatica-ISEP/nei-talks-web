import { notFound } from 'next/navigation';
import data from '@/data/conference.json';
import type { Speaker } from '@/lib/types';
import SpeakerDetailClient from '@/components/SpeakerDetailClient';

const speakers = data.speakers as unknown as Speaker[];

export function generateStaticParams() {
  return speakers.map((s) => ({ id: s.id }));
}

type SpeakerPageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: SpeakerPageProps) {
  const { id } = await params;
  const speaker = speakers.find((s) => s.id === id);
  if (!speaker) return {};
  return {
    title: `${speaker.name} — NEI Talks 2026`,
    description: speaker.bio.pt.substring(0, 150),
  };
}

export default async function SpeakerPage({ params }: SpeakerPageProps) {
  const { id } = await params;
  const speaker = speakers.find((s) => s.id === id);
  if (!speaker) notFound();
  return <SpeakerDetailClient speaker={speaker} />;
}
