import Link from "next/link"

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-8 text-muted-foreground sm:flex-row sm:items-center sm:px-6">
        <p>The Symor Driver &middot; Morris Township, New Jersey</p>
        <Link href="/auth/login" className="font-medium text-primary underline-offset-4 hover:underline">
          Resident sign in
        </Link>
      </div>
    </footer>
  )
}
