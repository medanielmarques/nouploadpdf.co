import { createClient } from "@libsql/client"
import { drizzle } from "drizzle-orm/libsql"
import * as schema from "@/db/schema"
import { getTursoConfig } from "@/lib/env"

const turso = createClient(getTursoConfig())

const db = drizzle(turso, { schema })

export { db, schema, turso }
