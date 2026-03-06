import { Kysely, PostgresDialect, Generated } from "kysely";
import { Pool } from "pg";

export interface WaitlistTable {
  id: Generated<number>;
  email: string;
  company_headcount: string;
  use_cases: string[];
  other_details: string;
  created_at: Generated<Date>;
}

interface Database {
  waitlist: WaitlistTable;
}

export const db = new Kysely<Database>({
  dialect: new PostgresDialect({
    pool: new Pool({ connectionString: process.env.DATABASE_URL }),
  }),
});
