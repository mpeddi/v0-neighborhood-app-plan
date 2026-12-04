"use server"

import { and, gte, sql } from "drizzle-orm"
import { z } from "zod"
import { getDb } from "@/lib/db"
import { neighborhoodRequests } from "@/lib/db/schema"

export type RequestFormState = {
  status: "idle" | "success" | "error"
  message?: string
  fieldErrors?: Partial<Record<"contactName" | "email" | "neighborhoodName" | "homesCount" | "notes", string>>
  submittedName?: string
  submittedNeighborhood?: string
}

const requestSchema = z.object({
  contactName: z.string().trim().min(1, "Please tell us your name").max(100),
  email: z.string().trim().toLowerCase().email("Enter a valid email address").max(200),
  neighborhoodName: z.string().trim().min(1, "Please name your neighborhood").max(150),
  homesCount: z.string().trim().max(50).optional(),
  notes: z.string().trim().max(1000).optional(),
})

const HOURLY_SUBMISSION_CAP = 60

export async function submitNeighborhoodRequest(
  _previous: RequestFormState,
  formData: FormData,
): Promise<RequestFormState> {
  // Hidden field that real visitors never fill in; bots usually do.
  if (String(formData.get("website") ?? "").length > 0) {
    return { status: "success", submittedName: "friend", submittedNeighborhood: "your neighborhood" }
  }

  const parsed = requestSchema.safeParse({
    contactName: formData.get("contactName") ?? "",
    email: formData.get("email") ?? "",
    neighborhoodName: formData.get("neighborhoodName") ?? "",
    homesCount: formData.get("homesCount") ?? undefined,
    notes: formData.get("notes") ?? undefined,
  })

  if (!parsed.success) {
    const fieldErrors: NonNullable<RequestFormState["fieldErrors"]> = {}
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof typeof fieldErrors
      fieldErrors[key] ??= issue.message
    }
    return { status: "error", message: "Please fix the highlighted fields.", fieldErrors }
  }

  const { contactName, email, neighborhoodName, homesCount, notes } = parsed.data

  try {
    const db = getDb()

    const [{ recent }] = await db
      .select({ recent: sql<number>`count(*)::int` })
      .from(neighborhoodRequests)
      .where(and(gte(neighborhoodRequests.createdAt, new Date(Date.now() - 60 * 60 * 1000))))

    if (recent >= HOURLY_SUBMISSION_CAP) {
      return { status: "error", message: "We are getting a lot of requests right now. Please try again in a little while." }
    }

    const existing = await db
      .select({ id: neighborhoodRequests.id })
      .from(neighborhoodRequests)
      .where(sql`lower(${neighborhoodRequests.email}) = ${email}`)
      .limit(1)

    if (existing.length > 0) {
      await db
        .update(neighborhoodRequests)
        .set({
          contactName,
          neighborhoodName,
          homesCount: homesCount || null,
          notes: notes || null,
          updatedAt: new Date(),
        })
        .where(sql`${neighborhoodRequests.id} = ${existing[0].id}`)
    } else {
      await db.insert(neighborhoodRequests).values({
        email,
        contactName,
        neighborhoodName,
        homesCount: homesCount || null,
        notes: notes || null,
      })
    }

    return { status: "success", submittedName: contactName, submittedNeighborhood: neighborhoodName }
  } catch (error) {
    console.error("[v0] Failed to save neighborhood request:", error)
    return {
      status: "error",
      message: "We could not save your request just now. Please try again in a few minutes.",
    }
  }
}
