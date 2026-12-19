import { useRef, useState } from "react"
import { compareAsc, format, isSameDay, startOfMonth } from "date-fns"
import { CalendarDaysIcon, ClockIcon, LinkIcon, PlusIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { availableTimes, type createCalendar } from "../schedule"
import CalendarMonth from "./CalendarMonth"
import DaySchedule from "./DaySchedule"
import QuickEventForm from "./QuickEventForm"

const bookingLinks = [
  "Intro call",
  "Design review",
  "Customer interview",
  "Weekly planning",
  "Office hours",
  "Project kickoff",
]

type CalendarState = ReturnType<typeof createCalendar>

interface CalendarOverviewProps {
  calendar: CalendarState
  onChange: (calendar: CalendarState) => void
}

export default function CalendarOverview({
  calendar,
  onChange,
}: CalendarOverviewProps) {
  const { date, events } = calendar
  const schedule = events
    .filter((event) => isSameDay(event.start, date))
    .sort((a, b) => compareAsc(a.start, b.start))
  const views = [
    { title: "My schedule", icon: CalendarDaysIcon, count: schedule.length },
    { title: "Availability", icon: ClockIcon, count: null },
    { title: "Booking links", icon: LinkIcon, count: bookingLinks.length },
  ] as const
  const [view, setView] =
    useState<(typeof views)[number]["title"]>("My schedule")
  const [adding, setAdding] = useState(false)
  const addButton = useRef<HTMLButtonElement>(null)

  function closeForm() {
    setAdding(false)
    addButton.current?.focus()
  }

  return (
    <section
      aria-label="Calendar overview"
      className="mx-3 mt-3 grid grid-cols-1 gap-3 pb-6 text-foreground"
    >
      <CalendarMonth
        month={calendar.month}
        onMonthChange={(month) => onChange({ ...calendar, month })}
        selected={date}
        eventDates={events.map((event) => event.start)}
        onSelect={(next) => {
          onChange({ ...calendar, date: next, month: startOfMonth(next) })
          if (view === "Booking links") setView("My schedule")
        }}
      />
      <Separator />
      <SidebarMenu>
        {views.map(({ title, icon: Icon, count }) => (
          <SidebarMenuItem key={title}>
            <SidebarMenuButton
              className="h-9 gap-3 rounded-lg px-2.5 data-active:bg-foreground/[0.07]"
              isActive={view === title}
              aria-label={count === null ? title : `${title} (${count})`}
              aria-pressed={view === title}
              onClick={() => {
                setAdding(false)
                setView(title)
              }}
            >
              <Icon className="text-muted-foreground group-data-active/menu-button:text-foreground" />
              <span>{title}</span>
              {count !== null && (
                <span className="ml-auto text-control text-muted-foreground tabular-nums">
                  {count}
                </span>
              )}
            </SidebarMenuButton>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
      <div className="grid grid-cols-1 gap-3">
        <div className="flex items-center justify-between pl-2">
          <h3
            className="font-mono text-label font-medium tracking-wide text-muted-foreground uppercase"
            aria-live="polite"
          >
            {view === "Booking links"
              ? "Sample links"
              : format(date, "EEE, MMM d")}
          </h3>
          {view === "My schedule" && (
            <Tooltip>
              <TooltipTrigger
                delay={300}
                render={
                  <Button
                    ref={addButton}
                    size="icon-sm"
                    variant="ghost"
                    aria-label="New event"
                    aria-expanded={adding}
                    className="bg-transparent text-muted-foreground"
                    onClick={() => setAdding(!adding)}
                  />
                }
              >
                <PlusIcon />
              </TooltipTrigger>
              <TooltipContent>New event</TooltipContent>
            </Tooltip>
          )}
        </div>
        {adding && (
          <QuickEventForm
            date={date}
            nextId={events.length}
            onCancel={closeForm}
            onSave={(event) => {
              onChange({ ...calendar, events: [...events, event] })
              closeForm()
            }}
          />
        )}
        {view === "My schedule" && !adding && <DaySchedule events={schedule} />}
        {view === "Availability" && (
          <Availability times={availableTimes(date, schedule)} />
        )}
        {view === "Booking links" && (
          <ul className="grid gap-2.5 px-2">
            {bookingLinks.map((title) => (
              <li key={title}>
                <p className="font-medium">{title}</p>
                <p className="text-xs text-muted-foreground">
                  example.com/{title.toLowerCase().replaceAll(" ", "-")}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}

function Availability({ times }: { times: ReturnType<typeof availableTimes> }) {
  if (!times.length)
    return <p className="px-2 text-muted-foreground">No open times</p>
  return (
    <ul className="grid gap-2.5 px-2">
      {times.map(({ start, end }) => (
        <li
          key={start.toISOString()}
          className="flex items-center gap-2 font-mono text-control"
        >
          <span className="size-1.5 rounded-full bg-calendar-event" />
          {format(start, "HH:mm")} – {format(end, "HH:mm")}
        </li>
      ))}
    </ul>
  )
}
