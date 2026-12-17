import type { ImageMetadata } from "astro";
import raw from "./conference.json";
import {
  conferenceSchema,
  type Conference,
  type ScheduleSlot,
  type Speaker,
} from "./conference.schema.ts";

export type { Resource, ScheduleSlot, Speaker } from "./conference.schema.ts";

// An invalid content file fails the build here.
export const conference: Conference = conferenceSchema.parse(raw);

export type DayKey = "day1" | "day2" | "day3";

export const speakerMap = new Map(conference.speakers.map((s) => [s.id, s]));

function startMinutes(time: string): number {
  const match = time.match(/(\d{1,2}):(\d{2})/);
  return match ? Number(match[1]) * 60 + Number(match[2]) : 0;
}

/** Speakers by day, then by talk time. */
export const sortedSpeakers: Speaker[] = [...conference.speakers].sort(
  (a, b) =>
    a.day - b.day || startMinutes(a.talk.time) - startMinutes(b.talk.time),
);

export function slotsOfDay(day: number): ScheduleSlot[] {
  return conference.schedule[`day${day}` as DayKey];
}

export function slotSpeakers(slot: ScheduleSlot): Speaker[] {
  const ids = slot.speakerIds ?? (slot.speakerId ? [slot.speakerId] : []);
  return ids.flatMap((id) => speakerMap.get(id) ?? []);
}

const photos = import.meta.glob<{ default: ImageMetadata }>(
  "/src/assets/speakers/*.{jpg,jpeg,png}",
  { eager: true },
);

export function speakerPhoto(speaker: Speaker): ImageMetadata | undefined {
  return photos[`/src/assets/speakers/${speaker.photo}`]?.default;
}
