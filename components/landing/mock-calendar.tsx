import { ChevronLeft, ChevronRight, Plus } from "lucide-react"
import { cn } from "@/lib/utils"
import { MockFrame } from "./mock-frame"

const events = [
  { day: "Sat", date: "5", title: "Cookie swap at the Brennans'", meta: "2:00 PM · 14 Birch Lane", tag: "Social", tone: "secondary" },
  { day: "Tue", date: "8", title: "Snow plow and parking reminder", meta: "All day · Street-wide", tag: "Notice", tone: "accent" },
  { day: "Sat", date: "12", title: "Holiday lights walk", meta: "6:00 PM · Maple Hollow Park", tag: "Social", tone: "secondary" },
  { day: "Thu", date: "17", title: "Neighborhood board meeting", meta: "7:30 PM · Online", tag: "Admin", tone: "accent" },
] as const

export function MockCalendar({ className }: { className?: string }) {
  return (
    <MockFrame
      activeTab="Calendar"
      className={className}
      description="Example neighborhood calendar listing four December events: a cookie swap, a snow plow reminder, a holiday lights walk, and a board meeting."
    >
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="flex size-8 items-center justify-center rounded-md border border-border bg-card text-muted-foreground">
            <ChevronLeft className="size-4" />
          </span>
          <span className="text-base font-semibold text-foreground">December</span>
          <span className="flex size-8 items-center justify-center rounded-md border border-border bg-card text-muted-foreground">
            <ChevronRight className="size-4" />
          </span>
        </div>
        <span className="flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground">
          <Plus className="size-4" />
          Add event
        </span>
      </div>

      <ul className="flex flex-col gap-2.5">
        {events.map((event) => (
          <li key={event.title} className="flex items-center gap-3 rounded-lg border border-border bg-card p-3">
            <div className="flex w-12 shrink-0 flex-col items-center rounded-md bg-accent py-1.5">
              <span className="text-sm text-muted-foreground">{event.day}</span>
              <span className="text-lg font-semibold leading-none text-primary">{event.date}</span>
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-foreground">{event.title}</p>
              <p className="truncate text-sm text-muted-foreground">{event.meta}</p>
            </div>
            <span
              className={cn(
                "hidden shrink-0 rounded-full px-2.5 py-0.5 text-sm sm:inline",
                event.tone === "secondary" ? "bg-secondary text-secondary-foreground" : "bg-accent text-accent-foreground",
              )}
            >
              {event.tag}
            </span>
          </li>
        ))}
      </ul>
    </MockFrame>
  )
}
