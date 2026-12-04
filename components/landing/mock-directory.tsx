import { MapPin, Phone, Search } from "lucide-react"
import { MockFrame } from "./mock-frame"

const residences = [
  { address: "9 Birch Lane", family: "Okafor", phone: "(555) 010-0142" },
  { address: "11 Birch Lane", family: "Lindqvist", phone: "(555) 010-0177" },
  { address: "14 Birch Lane", family: "Brennan", phone: "(555) 010-0108" },
  { address: "16 Birch Lane", family: "Park", phone: "(555) 010-0163" },
  { address: "22 Birch Lane", family: "Alvarez", phone: "(555) 010-0121" },
] as const

export function MockDirectory({ className }: { className?: string }) {
  return (
    <MockFrame
      activeTab="Directory"
      className={className}
      description="Example resident directory listing five households on Birch Lane with their addresses and phone numbers."
    >
      <div className="mb-4 flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-sm text-muted-foreground">
        <Search className="size-4" />
        Search by name or address
      </div>

      <ul className="flex flex-col gap-2.5">
        {residences.map((home) => (
          <li key={home.address} className="flex items-center gap-3 rounded-lg border border-border bg-card p-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-accent text-sm font-semibold text-primary">
              {home.family.slice(0, 1)}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-foreground">The {home.family} household</p>
              <p className="flex items-center gap-1.5 truncate text-sm text-muted-foreground">
                <MapPin className="size-3.5 shrink-0" />
                {home.address}
              </p>
            </div>
            <p className="hidden items-center gap-1.5 text-sm text-muted-foreground sm:flex">
              <Phone className="size-3.5" />
              {home.phone}
            </p>
          </li>
        ))}
      </ul>
    </MockFrame>
  )
}
