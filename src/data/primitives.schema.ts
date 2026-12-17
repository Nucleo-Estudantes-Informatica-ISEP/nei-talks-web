import { z } from "zod";

export const languageCodes = ["pt", "en"] as const;

/** Text that exists in every supported language. */
export const localizedTextSchema = z.object({
  pt: z.string().min(1),
  en: z.string().min(1),
});

export const publicAssetPath = z.string().startsWith("/");
export const absoluteUrl = z.url();

export const routeSlug = z
  .string()
  .regex(
    /^[a-z0-9]+(-[a-z0-9]+)*$/,
    "Route slug must be lowercase kebab-case.",
  );

/** Calendar date as `YYYY-MM-DD`. */
export const isoDate = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid date format. Expected YYYY-MM-DD.")
  .refine((value) => !Number.isNaN(Date.parse(`${value}T00:00:00Z`)), {
    message: "Not a real calendar date.",
  });

/** Time of day as `HH:MM`. */
export const timeOfDay = z
  .string()
  .regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Invalid time format. Expected HH:MM.");
