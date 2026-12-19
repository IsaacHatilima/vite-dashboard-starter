import { useId, useState } from "react"
import { parse } from "date-fns"

import { Button } from "@/components/ui/button"
import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { CalendarEventSchema } from "../schemas/CalendarEvent.schema"
import type { CalendarEvent } from "../types/CalendarEvent.types"

interface QuickEventFormProps {
  date: Date
  nextId: number
  onSave: (event: CalendarEvent) => void
  onCancel: () => void
}

export default function QuickEventForm({
  date,
  nextId,
  onSave,
  onCancel,
}: QuickEventFormProps) {
  const id = useId()
  const [error, setError] = useState("")

  function submit(form: FormData) {
    const result = CalendarEventSchema.safeParse({
      id: nextId,
      title: form.get("title"),
      start: parse(String(form.get("time")), "HH:mm", date),
      minutes: Number(form.get("minutes")),
      location: null,
      attendees: [],
    })
    if (!result.success) {
      setError("Enter a title, start time and duration.")
      return
    }
    onSave(result.data)
  }

  return (
    <form
      className="grid gap-3 px-1"
      onSubmit={(event) => {
        event.preventDefault()
        submit(new FormData(event.currentTarget))
      }}
    >
      <Field>
        <FieldLabel htmlFor={id}>Title</FieldLabel>
        <Input id={id} name="title" autoFocus required />
      </Field>
      <div className="grid grid-cols-[1.4fr_1fr] gap-2">
        <Field>
          <FieldLabel htmlFor={id + "-time"}>Starts at</FieldLabel>
          <Input
            id={id + "-time"}
            name="time"
            type="time"
            defaultValue="10:00"
            required
          />
        </Field>
        <Field>
          <FieldLabel htmlFor={id + "-duration"}>Minutes</FieldLabel>
          <Input
            id={id + "-duration"}
            name="minutes"
            type="number"
            defaultValue={30}
            min={1}
            step={1}
            required
          />
        </Field>
      </div>
      {error && (
        <p role="alert" className="text-xs text-destructive">
          {error}
        </p>
      )}
      <p className="text-xs text-muted-foreground">Events reset on reload.</p>
      <div className="flex justify-end gap-1">
        <Button type="button" variant="ghost" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">Add event</Button>
      </div>
    </form>
  )
}
