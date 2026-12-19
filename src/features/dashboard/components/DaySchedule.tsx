import { cn } from "cn"
import { format } from "date-fns"

import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarImage,
} from "@/components/ui/avatar"
import { Empty, EmptyDescription } from "@/components/ui/empty"
import type { CalendarEvent } from "../types/CalendarEvent.types"

const markers = {
  Meet: "bg-calendar-event/75",
  Zoom: "bg-calendar-interview",
  Studio: "bg-calendar-planning",
}

function Attendees({ names }: { names: string[] }) {
  return (
    <AvatarGroup className="-space-x-1" title={names.join(", ")}>
      {names.map((name) => (
        <Avatar key={name} size="sm" className="data-[size=sm]:size-5.5">
          <AvatarImage
            src={`/images/calendar/${name.toLowerCase()}.svg`}
            alt={name}
          />
          <AvatarFallback aria-label={name}>{name[0]}</AvatarFallback>
        </Avatar>
      ))}
    </AvatarGroup>
  )
}

export default function DaySchedule({ events }: { events: CalendarEvent[] }) {
  if (!events.length) {
    return (
      <Empty className="py-4">
        <EmptyDescription>No events scheduled</EmptyDescription>
      </Empty>
    )
  }

  return (
    <ol className="flex flex-col gap-5 px-1">
      {events.map(({ id, start, minutes, title, location, attendees }) => (
        <li key={id} className="flex items-center gap-2">
          <time
            className="font-mono text-xs tabular-nums"
            dateTime={start.toISOString()}
          >
            {format(start, "HH:mm")}
          </time>
          <div className="relative min-w-0 flex-1 pl-2">
            <span
              aria-hidden
              className={cn(
                "absolute inset-y-0.5 left-0 w-0.75 rounded-full",
                location ? markers[location] : "bg-muted-foreground"
              )}
            />
            <p className="truncate font-medium tracking-tight" title={title}>
              {title}
            </p>
            <p className="text-xs text-muted-foreground">
              {minutes} min{location && ` · ${location}`}
            </p>
          </div>
          {attendees.length > 0 && <Attendees names={attendees} />}
        </li>
      ))}
    </ol>
  )
}
