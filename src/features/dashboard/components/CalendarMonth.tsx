import {
  addMonths,
  format,
  isSameMonth,
  isWeekend,
  startOfToday,
} from "date-fns"
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react"
import { labelDayButton } from "react-day-picker"

import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

interface CalendarMonthProps {
  month: Date
  onMonthChange: (month: Date) => void
  selected: Date
  eventDates: Date[]
  onSelect: (date: Date) => void
}

export default function CalendarMonth({
  month,
  onMonthChange,
  selected,
  eventDates,
  onSelect,
}: CalendarMonthProps) {
  return (
    <div>
      <div className="mb-3 flex items-center gap-0.5 pl-2">
        <h3
          aria-live="polite"
          className="mr-auto text-lg font-semibold tracking-tight max-[350px]:text-sm"
        >
          {format(month, "MMMM yyyy")}
        </h3>
        <Button
          size="xs"
          variant="outline"
          className="mr-0.5 text-muted-foreground"
          onClick={() => onSelect(startOfToday())}
        >
          Today
        </Button>
        {[
          { label: "Previous month", icon: ChevronLeftIcon, step: -1 },
          { label: "Next month", icon: ChevronRightIcon, step: 1 },
        ].map(({ label, icon: Icon, step }) => (
          <Tooltip key={label}>
            <TooltipTrigger
              delay={300}
              render={
                <Button
                  size="icon-sm"
                  variant="ghost"
                  aria-label={label}
                  className="bg-transparent text-muted-foreground"
                  onClick={() => onMonthChange(addMonths(month, step))}
                />
              }
            >
              <Icon />
            </TooltipTrigger>
            <TooltipContent>{label}</TooltipContent>
          </Tooltip>
        ))}
      </div>
      <Calendar
        mode="single"
        required
        weekStartsOn={1}
        hideNavigation
        month={month}
        onMonthChange={onMonthChange}
        selected={isSameMonth(selected, month) ? selected : undefined}
        onSelect={onSelect}
        formatters={{ formatWeekdayName: (day) => format(day, "EEEEE") }}
        modifiers={{ booked: eventDates, weekend: isWeekend }}
        modifiersClassNames={{
          booked:
            "after:pointer-events-none after:absolute after:bottom-0 after:left-1/2 after:size-1 after:-translate-x-1/2 after:rounded-full after:bg-calendar-event data-selected:after:hidden data-outside:after:hidden",
          weekend: "text-muted-foreground",
        }}
        labels={{
          labelDayButton: (day, modifiers, options, lib) => {
            const label = labelDayButton(day, modifiers, options, lib)
            return modifiers.booked ? label + ", has events" : label
          },
        }}
        className="border-0 bg-transparent p-0 text-foreground"
        classNames={{
          root: "w-full",
          month_caption: "hidden",
          month_grid: "w-full table-fixed",
          weekdays: "table-row",
          weekday:
            "pb-1.5 text-center font-mono text-label font-medium text-muted-foreground",
          week: "table-row",
          day: "relative h-10 p-0 md:h-9",
          day_button:
            "size-full aspect-auto min-w-0 max-md:min-w-0 rounded-full bg-transparent p-0 text-sm text-inherit transition-none before:absolute before:-z-10 before:size-7 before:rounded-full hover:bg-transparent hover:before:bg-muted data-[selected-single=true]:bg-transparent data-[selected-single=true]:font-semibold data-[selected-single=true]:text-background data-[selected-single=true]:before:bg-foreground dark:data-[selected-single=true]:hover:text-background",
          today:
            "[&_button]:font-semibold [&:not([data-selected])_button]:before:bg-muted",
          outside: "opacity-40",
        }}
      />
    </div>
  )
}
