import { z } from "zod"

export const CalendarEventSchema = z.object({
  id: z.number().int(),
  title: z.string().trim().min(1),
  start: z.date(),
  minutes: z.number().int().positive(),
  location: z.enum(["Meet", "Zoom", "Studio"]).nullable(),
  attendees: z.array(z.string()),
})
