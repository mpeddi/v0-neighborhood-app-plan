"use client"

import { useActionState } from "react"
import { CheckCircle2, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { submitNeighborhoodRequest, type RequestFormState } from "@/app/actions/request-actions"

const initialState: RequestFormState = { status: "idle" }

export function RequestForm() {
  const [state, formAction, pending] = useActionState(submitNeighborhoodRequest, initialState)

  if (state.status === "success") {
    return (
      <div role="status" className="flex flex-col items-center gap-3 rounded-xl border border-border bg-card p-8 text-center">
        <CheckCircle2 className="size-10 text-primary" />
        <h3 className="text-xl font-semibold text-foreground text-balance">Thanks, {state.submittedName}. You&apos;re on the list.</h3>
        <p className="text-pretty text-muted-foreground">
          We saved your request for {state.submittedNeighborhood} and will follow up by email to talk through setup.
        </p>
      </div>
    )
  }

  const errors = state.fieldErrors ?? {}

  return (
    <form action={formAction} className="flex flex-col gap-5 rounded-xl border border-border bg-card p-6 sm:p-8" noValidate>
      {state.status === "error" && state.message ? (
        <p role="alert" className="rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive">
          {state.message}
        </p>
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="contactName">Your name</Label>
          <Input
            id="contactName"
            name="contactName"
            autoComplete="name"
            required
            aria-invalid={Boolean(errors.contactName)}
            aria-describedby={errors.contactName ? "contactName-error" : undefined}
          />
          {errors.contactName ? (
            <p id="contactName-error" className="text-sm text-destructive">
              {errors.contactName}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
          />
          {errors.email ? (
            <p id="email-error" className="text-sm text-destructive">
              {errors.email}
            </p>
          ) : null}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="neighborhoodName">Neighborhood or street</Label>
          <Input
            id="neighborhoodName"
            name="neighborhoodName"
            placeholder="Maple Hollow"
            required
            aria-invalid={Boolean(errors.neighborhoodName)}
            aria-describedby={errors.neighborhoodName ? "neighborhoodName-error" : undefined}
          />
          {errors.neighborhoodName ? (
            <p id="neighborhoodName-error" className="text-sm text-destructive">
              {errors.neighborhoodName}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="homesCount">About how many homes? (optional)</Label>
          <Input id="homesCount" name="homesCount" placeholder="60" />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="notes">Anything we should know? (optional)</Label>
        <Textarea id="notes" name="notes" rows={3} />
      </div>

      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Leave this field empty</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <Button type="submit" size="lg" disabled={pending} className="self-start">
        {pending ? (
          <>
            <Loader2 className="size-4 animate-spin" />
            Sending
          </>
        ) : (
          "Request your neighborhood"
        )}
      </Button>
    </form>
  )
}
