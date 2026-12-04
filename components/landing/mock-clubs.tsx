import { MessageSquare, Users } from "lucide-react"
import { MockFrame } from "./mock-frame"

const clubs = [
  { name: "Garden Club", members: 24, blurb: "Plant swaps and spring cleanup" },
  { name: "Dog Walkers", members: 18, blurb: "Morning loops around the park" },
  { name: "Book Club", members: 11, blurb: "First Thursday of the month" },
] as const

export function MockClubs({ className }: { className?: string }) {
  return (
    <MockFrame
      activeTab="Clubs"
      className={className}
      description="Example clubs page showing a Garden Club, a Dog Walkers group and a Book Club, with a recent post from a Garden Club member."
    >
      <div className="grid gap-2.5 sm:grid-cols-3">
        {clubs.map((club) => (
          <div key={club.name} className="rounded-lg border border-border bg-card p-3">
            <p className="text-sm font-semibold text-foreground">{club.name}</p>
            <p className="mt-0.5 text-sm text-muted-foreground">{club.blurb}</p>
            <p className="mt-3 flex items-center gap-1.5 text-sm text-primary">
              <Users className="size-4" />
              {club.members} members
            </p>
          </div>
        ))}
      </div>

      <div className="mt-4 rounded-lg border border-border bg-card p-4">
        <div className="flex items-center gap-2">
          <span className="flex size-8 items-center justify-center rounded-full bg-accent text-sm font-semibold text-primary">
            M
          </span>
          <div>
            <p className="text-sm font-medium text-foreground">Maya O.</p>
            <p className="text-sm text-muted-foreground">Garden Club</p>
          </div>
        </div>
        <p className="mt-3 text-sm text-foreground">
          Anyone have spare tulip bulbs? Happy to trade for some of my extra rosemary cuttings.
        </p>
        <p className="mt-3 flex items-center gap-1.5 text-sm text-muted-foreground">
          <MessageSquare className="size-4" />2 comments
        </p>
      </div>
    </MockFrame>
  )
}
