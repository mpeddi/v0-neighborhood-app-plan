import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

interface FeatureSectionProps {
  label: string
  title: string
  description: string
  points: readonly string[]
  children: ReactNode
  reverse?: boolean
}

export function FeatureSection({ label, title, description, points, children, reverse }: FeatureSectionProps) {
  return (
    <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <div className={cn("flex flex-col gap-4", reverse && "lg:order-2")}>
        <span className="w-fit rounded-md bg-primary px-2.5 py-1 text-sm font-medium text-primary-foreground ring-2 ring-inset ring-primary-foreground/40">
          {label}
        </span>
        <h3 className="text-3xl font-bold leading-tight text-foreground text-balance">{title}</h3>
        <p className="text-lg leading-relaxed text-muted-foreground text-pretty">{description}</p>
        <ul className="flex flex-col gap-2 text-foreground">
          {points.map((point) => (
            <li key={point} className="flex gap-3">
              <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
              <span className="text-pretty">{point}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className={cn(reverse && "lg:order-1")}>{children}</div>
    </div>
  )
}
