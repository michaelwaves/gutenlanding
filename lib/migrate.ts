import { sql } from "kysely";
import { db } from "./db";

async function migrate() {
  await sql`
    CREATE TABLE IF NOT EXISTS waitlist (
      id SERIAL PRIMARY KEY,
      email TEXT NOT NULL,
      company_headcount TEXT NOT NULL,
      use_cases TEXT[] NOT NULL DEFAULT '{}',
      other_details TEXT NOT NULL DEFAULT '',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `.execute(db);

  console.log("Migration complete");
  await db.destroy();
}

migrate();
