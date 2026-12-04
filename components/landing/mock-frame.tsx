import type { ReactNode } from "react"
import { Calendar, Heart, Home, Users } from "lucide-react"
import { cn } from "@/lib/utils"

const mockTabs = [
  { label: "Calendar", icon: Calendar },
  { label: "Directory", icon: Home },
  { label: "Clubs", icon: Users },
  { label: "Community", icon: Heart },
] as const

export type MockTab = (typeof mockTabs)[number]["label"]

interface MockFrameProps {
  description: string
  activeTab: MockTab
  children: ReactNode
  className?: string
}

export function MockFrame({ description, activeTab, children, className }: MockFrameProps) {
  return (
    <figure
      className={cn(
        "overflow-hidden rounded-xl border border-border bg-card shadow-xl shadow-primary/10",
        className,
      )}
    >
      <div role="img" aria-label={description}>
        <div aria-hidden="true">
          <div className="flex items-center gap-3 border-b border-border bg-muted px-4 py-3">
            <span className="flex gap-1.5">
              <span className="size-2.5 rounded-full bg-border" />
              <span className="size-2.5 rounded-full bg-border" />
              <span className="size-2.5 rounded-full bg-border" />
            </span>
            <span className="mx-auto rounded-md bg-background px-4 py-1 text-sm text-muted-foreground">
              yourneighborhood.app
            </span>
            <span className="w-10" />
          </div>

          <div className="flex items-center justify-between border-b border-border bg-card px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="flex size-7 items-center justify-center rounded-md bg-primary text-sm font-bold text-primary-foreground">
                M
              </span>
              <span className="hidden text-sm font-semibold text-primary sm:inline">Maple Hollow</span>
            </div>
            <div className="flex items-center gap-1">
              {mockTabs.map(({ label, icon: Icon }) => (
                <span
                  key={label}
                  className={cn(
                    "flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-sm",
                    label === activeTab ? "bg-accent font-medium text-primary" : "text-muted-foreground",
                  )}
                >
                  <Icon className="size-4" />
                  <span className={label === activeTab ? "inline" : "hidden"}>{label}</span>
                </span>
              ))}
            </div>
          </div>

          <div className="bg-background p-4 sm:p-5">{children}</div>
        </div>
      </div>
    </figure>
  )
}
