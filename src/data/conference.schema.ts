import { z } from "zod";
import {
  absoluteUrl,
  isoDate,
  localizedTextSchema,
  timeOfDay,
} from "./primitives.schema.ts";

const dayNumber = z.union([z.literal(1), z.literal(2), z.literal(3)]);
const urlOrEmpty = z.union([absoluteUrl, z.literal("")]);
const sessionType = z.enum(["keynote", "workshop", "talk"]);

const resourceLink = z.object({ label: z.string().min(1), url: absoluteUrl });

const speakerSchema = z.object({
  id: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
  name: z.string().min(1),
  title: localizedTextSchema,
  company: z.string().min(1),
  day: dayNumber,
  /** File name in `src/assets/speakers/`. */
  photo: z.string().min(1),
  social: z.object({
    linkedin: urlOrEmpty,
    github: urlOrEmpty,
    twitter: urlOrEmpty,
  }),
  bio: localizedTextSchema,
  talk: z.object({
    title: localizedTextSchema,
    description: localizedTextSchema,
    type: sessionType,
    time: z.string().min(1),
    room: z.string().min(1),
  }),
  resources: z.object({
    slides: urlOrEmpty,
    video: urlOrEmpty,
    links: z.array(resourceLink),
  }),
});

const scheduleSlotSchema = z.object({
  time: z.string().min(1),
  title: localizedTextSchema,
  type: z.enum(["keynote", "workshop", "talk", "break"]),
  room: z.string(),
  speakerId: z.string().nullable().optional(),
  speakerIds: z.array(z.string()).optional(),
});

const resourceSchema = z.object({
  speakerId: z.string(),
  day: dayNumber,
  title: localizedTextSchema,
  slides: urlOrEmpty,
  video: urlOrEmpty,
  links: z.array(resourceLink),
});

export const conferenceSchema = z
  .object({
    conference: z.object({
      name: z.string().min(1),
      edition: localizedTextSchema,
      dates: localizedTextSchema,
      location: z.string().min(1),
      /** Start of the first day, local time (Europe/Lisbon). */
      targetDate: z.string().min(1),
      inscriptionUrl: absoluteUrl,
      instagramUrl: absoluteUrl,
    }),
    days: z.array(
      z.object({
        day: dayNumber,
        date: isoDate,
        dateLabel: localizedTextSchema,
        theme: localizedTextSchema,
      }),
    ),
    speakers: z.array(speakerSchema).min(1),
    schedule: z.object({
      day1: z.array(scheduleSlotSchema),
      day2: z.array(scheduleSlotSchema),
      day3: z.array(scheduleSlotSchema),
    }),
    resources: z.array(resourceSchema),
  })
  .superRefine((data, ctx) => {
    const speakerIds = new Set(data.speakers.map((s) => s.id));
    const check = (
      id: string | null | undefined,
      path: (string | number)[],
    ) => {
      if (id && !speakerIds.has(id)) {
        ctx.addIssue({
          code: "custom",
          path,
          message: `Unknown speaker "${id}".`,
        });
      }
    };
    for (const [key, slots] of Object.entries(data.schedule)) {
      slots.forEach((slot, i) => {
        check(slot.speakerId, ["schedule", key, i, "speakerId"]);
        slot.speakerIds?.forEach((id, j) =>
          check(id, ["schedule", key, i, "speakerIds", j]),
        );
        const time = slot.time.match(/^(\d{2}:\d{2})\s*-\s*(\d{2}:\d{2})$/);
        if (
          !time ||
          !timeOfDay.safeParse(time[1]).success ||
          !timeOfDay.safeParse(time[2]).success
        ) {
          ctx.addIssue({
            code: "custom",
            path: ["schedule", key, i, "time"],
            message: `Expected "HH:MM - HH:MM", got "${slot.time}".`,
          });
        }
      });
    }
    data.resources.forEach((r, i) =>
      check(r.speakerId, ["resources", i, "speakerId"]),
    );
  });

export type Conference = z.infer<typeof conferenceSchema>;
export type Speaker = Conference["speakers"][number];
export type ScheduleSlot = Conference["schedule"]["day1"][number];
export type Resource = Conference["resources"][number];
export type SessionType = z.infer<typeof sessionType>;
