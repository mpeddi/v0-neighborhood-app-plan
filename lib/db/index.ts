import { drizzle } from "drizzle-orm/node-postgres"
import { Pool } from "pg"
import * as schema from "./schema"

// The Neon integration's variables are prefixed with NEON_ because the Supabase
// integration already owns the unprefixed POSTGRES_* names in this project.
const globalForDb = globalThis as unknown as { neonPool?: Pool }

export function getDb() {
  const connectionString = process.env.NEON_DATABASE_URL
  if (!connectionString) {
    throw new Error("NEON_DATABASE_URL is not set")
  }

  globalForDb.neonPool ??= new Pool({ connectionString, max: 3 })
  return drizzle(globalForDb.neonPool, { schema })
}
