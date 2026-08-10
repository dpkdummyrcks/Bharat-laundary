import { neon } from "@neondatabase/serverless";
import { drizzle, type NeonHttpDatabase } from "drizzle-orm/neon-http";
import * as schema from "./schema";

type DB = NeonHttpDatabase<typeof schema>;

let _db: DB | undefined;

function getDb(): DB {
  if (!_db) {
    const connectionString = process.env.DATABASE_URL;
    if (!connectionString) {
      throw new Error("DATABASE_URL is not set. Copy .env.example to .env and fill it in.");
    }
    _db = drizzle(neon(connectionString), { schema });
  }
  return _db;
}

// Lazy proxy so importing this module (e.g. during `next build`)
// doesn't require DATABASE_URL — only actually querying does.
export const db: DB = new Proxy({} as DB, {
  get(_target, prop) {
    const value = getDb()[prop as keyof DB];
    return typeof value === "function" ? (value as (...a: unknown[]) => unknown).bind(getDb()) : value;
  },
});
