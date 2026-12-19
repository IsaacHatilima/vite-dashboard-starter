import type { z } from "zod"
import type { CalendarEventSchema } from "@/features/dashboard/schemas/CalendarEvent.schema"

export type CalendarEvent = z.infer<typeof CalendarEventSchema>
