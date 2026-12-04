import type { Metadata } from "next"
import { AdminSection } from "@/components/landing/admin-section"
import { Features } from "@/components/landing/features"
import { Hero } from "@/components/landing/hero"
import { RequestSection } from "@/components/landing/request-section"
import { SiteFooter } from "@/components/landing/site-footer"
import { SiteHeader } from "@/components/landing/site-header"

export const metadata: Metadata = {
  title: "The Symor Driver - A private home page for your neighborhood",
  description:
    "A members-only neighborhood hub with a shared calendar, resident directory, clubs, and a moderated community board. Request one for your own street.",
}

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Features />
        <AdminSection />
        <RequestSection />
      </main>
      <SiteFooter />
    </>
  )
}
