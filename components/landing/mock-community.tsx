import { Clock, Gift, LifeBuoy } from "lucide-react"
import { cn } from "@/lib/utils"
import { MockFrame } from "./mock-frame"

const tabs = ["Giveaways", "Help requests", "Charitable"] as const

export function MockCommunity({ className }: { className?: string }) {
  return (
    <MockFrame
      activeTab="Community"
      className={className}
      description="Example community board with a free bike giveaway, a request for an airport ride, and a neighbor comment marked as awaiting admin approval."
    >
      <div className="mb-4 flex gap-1 rounded-lg bg-muted p-1">
        {tabs.map((tab, index) => (
          <span
            key={tab}
            className={cn(
              "flex-1 rounded-md px-2 py-1.5 text-center text-sm",
              index === 0 ? "bg-card font-medium text-foreground shadow-sm" : "text-muted-foreground",
            )}
          >
            {tab}
          </span>
        ))}
      </div>

      <div className="flex flex-col gap-2.5">
        <div className="rounded-lg border border-border bg-card p-3">
          <div className="flex items-start gap-3">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-accent text-primary">
              <Gift className="size-4" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-foreground">Kids&apos; 16-inch bike, free</p>
              <p className="text-sm text-muted-foreground">Outgrown it. Porch pickup at 16 Birch Lane.</p>
            </div>
            <span className="rounded-full bg-accent px-2.5 py-0.5 text-sm text-primary">Available</span>
          </div>
        </div>

        <div className="rounded-lg border border-border bg-card p-3">
          <div className="flex items-start gap-3">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-secondary text-secondary-foreground">
              <LifeBuoy className="size-4" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-foreground">Ride to the airport, Friday 6 AM</p>
              <p className="text-sm text-muted-foreground">Two bags, happy to chip in for gas.</p>
            </div>
            <span className="rounded-full bg-secondary px-2.5 py-0.5 text-sm text-secondary-foreground">Open</span>
          </div>
        </div>

        <div className="rounded-lg border border-dashed border-border bg-card p-3">
          <p className="text-sm text-foreground">&ldquo;I can take you! Text me the flight time.&rdquo;</p>
          <p className="mt-2 flex items-center gap-1.5 text-sm text-muted-foreground">
            <Clock className="size-4" />
            Only you can see this until an admin approves it
          </p>
        </div>
      </div>
    </MockFrame>
  )
}
