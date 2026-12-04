import { pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core"

export const neighborhoodRequests = pgTable("neighborhood_requests", {
  id: uuid("id").primaryKey().defaultRandom(),
  email: text("email").notNull(),
  contactName: text("contact_name").notNull(),
  neighborhoodName: text("neighborhood_name").notNull(),
  homesCount: text("homes_count"),
  notes: text("notes"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
})
