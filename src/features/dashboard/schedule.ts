import {
  addDays,
  addMinutes,
  max,
  min,
  set,
  startOfMonth,
  startOfToday,
} from "date-fns"

import type { CalendarEvent } from "./types/CalendarEvent.types"

export function createCalendar() {
  const date = startOfToday()
  const meetings = [
    {
      title: "Design review",
      start: set(date, { hours: 9, minutes: 30 }),
      minutes: 30,
      location: "Meet",
      attendees: ["Maya", "Lin"],
    },
    {
      title: "Customer interview",
      start: set(date, { hours: 11 }),
      minutes: 45,
      location: "Zoom",
      attendees: ["Alex", "Sam"],
    },
    {
      title: "Weekly planning",
      start: set(date, { hours: 14, minutes: 15 }),
      minutes: 60,
      location: "Studio",
      attendees: ["Mina", "Alex", "Jo"],
    },
  ] satisfies Omit<CalendarEvent, "id">[]

  // Spread the sample meetings around today so the starter always opens on a populated day.
  const offsets = [-27, -22, -15, -13, -7, -3, 1, 5, 11, 16, 20, 25, 29]
  const otherDays = offsets.map((days, index) => {
    const event = meetings[index % meetings.length]
    return { ...event, start: addDays(event.start, days) }
  })
  const events: CalendarEvent[] = [...meetings, ...otherDays].map(
    (event, id) => ({
      ...event,
      id,
    })
  )
  return { date, month: startOfMonth(date), events }
}

export function availableTimes(date: Date, events: CalendarEvent[]) {
  let start = set(date, { hours: 9 })
  const closing = set(date, { hours: 17 })
  const times = []

  for (const event of events) {
    const end = min([event.start, closing])
    if (start < end) times.push({ start, end })
    start = max([start, addMinutes(event.start, event.minutes)])
  }

  if (start < closing) times.push({ start, end: closing })
  return times
}
