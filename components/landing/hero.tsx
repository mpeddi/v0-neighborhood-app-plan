import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { MockCalendar } from "./mock-calendar"

export function Hero() {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:py-24">
      <div className="flex flex-col items-start gap-6">
        <span className="rounded-md bg-primary px-3 py-1.5 text-sm font-medium tracking-wide text-primary-foreground ring-2 ring-inset ring-primary-foreground/40">
          LIVE ON SYMOR DR &middot; MORRIS TOWNSHIP, NJ
        </span>

        <h1 className="text-4xl font-bold leading-tight text-foreground text-balance sm:text-5xl">
          Your street&apos;s own private home page.
        </h1>

        <p className="max-w-xl text-lg leading-relaxed text-muted-foreground text-pretty">
          A members-only hub where neighbors share a calendar, find each other in a directory, join clubs, give things
          away, and ask for help. You run it, and only the people you approve get in.
        </p>

        <div className="flex flex-wrap items-center gap-3">
          <Button asChild size="lg">
            <Link href="#request">
              Request your neighborhood
              <ArrowRight className="size-4" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="#features">See what&apos;s inside</Link>
          </Button>
        </div>
      </div>

      <MockCalendar />
    </section>
  )
}
