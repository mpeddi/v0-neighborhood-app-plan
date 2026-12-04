import { Check, Link2, Mail, X } from "lucide-react"
import { cn } from "@/lib/utils"

const pending = [
  { who: "Priya S.", text: "Can we get a speed sign near the park entrance?" },
  { who: "Tom B.", text: "Lost cat, gray with white paws, last seen on Birch." },
] as const

const approvedEmails = [
  { address: "9 Birch Lane", email: "okafor@example.com", linked: true },
  { address: "14 Birch Lane", email: "brennan@example.com", linked: true },
  { address: "22 Birch Lane", email: "alvarez@example.com", linked: false },
] as const

export function MockAdmin({ className }: { className?: string }) {
  return (
    <div
      role="img"
      aria-label="Example admin dashboard with two comments waiting for approval and a list of approved resident emails linked to home addresses."
      className={cn("overflow-hidden rounded-xl border border-border bg-card text-card-foreground shadow-xl", className)}
    >
      <div aria-hidden="true" className="grid gap-px bg-border md:grid-cols-2">
        <div className="bg-card p-4">
          <p className="text-sm font-semibold text-foreground">Comments to review</p>
          <ul className="mt-3 flex flex-col gap-2.5">
            {pending.map((comment) => (
              <li key={comment.who} className="rounded-lg border border-border bg-background p-3">
                <p className="text-sm font-medium text-foreground">{comment.who}</p>
                <p className="mt-0.5 text-sm text-muted-foreground">{comment.text}</p>
                <div className="mt-3 flex gap-2">
                  <span className="flex items-center gap-1 rounded-md bg-primary px-2.5 py-1 text-sm font-medium text-primary-foreground">
                    <Check className="size-4" />
                    Approve
                  </span>
                  <span className="flex items-center gap-1 rounded-md border border-border px-2.5 py-1 text-sm text-muted-foreground">
                    <X className="size-4" />
                    Reject
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-card p-4">
          <p className="text-sm font-semibold text-foreground">Approved residents</p>
          <ul className="mt-3 flex flex-col gap-2.5">
            {approvedEmails.map((row) => (
              <li key={row.email} className="flex items-center gap-3 rounded-lg border border-border bg-background p-3">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-accent text-primary">
                  <Mail className="size-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-foreground">{row.email}</p>
                  <p className="flex items-center gap-1.5 truncate text-sm text-muted-foreground">
                    <Link2 className="size-3.5 shrink-0" />
                    {row.address}
                  </p>
                </div>
                <span
                  className={cn(
                    "rounded-full px-2.5 py-0.5 text-sm",
                    row.linked ? "bg-accent text-primary" : "bg-muted text-muted-foreground",
                  )}
                >
                  {row.linked ? "Signed in" : "Invited"}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
