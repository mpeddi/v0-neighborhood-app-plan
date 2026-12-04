import Link from "next/link"
import { Button } from "@/components/ui/button"

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex size-8 items-center justify-center rounded-md bg-primary text-lg font-bold text-primary-foreground">
            S
          </span>
          <span className="text-lg font-bold text-primary">The Symor Driver</span>
        </Link>

        <nav aria-label="Primary" className="flex items-center gap-2">
          <Button asChild variant="ghost" className="hidden sm:inline-flex">
            <Link href="#features">What&apos;s inside</Link>
          </Button>
          <Button asChild variant="ghost">
            <Link href="/auth/login">Resident sign in</Link>
          </Button>
          <Button asChild>
            <Link href="#request">Request yours</Link>
          </Button>
        </nav>
      </div>
    </header>
  )
}
