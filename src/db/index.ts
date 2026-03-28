import { createClient } from "@libsql/client"
import { drizzle } from "drizzle-orm/libsql"
import * as schema from "@/db/schema"
import { getTursoConfig } from "@/lib/env"

const libsql = createClient(getTursoConfig())

const db = drizzle(libsql, { schema })

export { db, libsql, schema }
