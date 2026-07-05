// Applies db/schema.sql and, with --seed, db/seed.sql.
// Usage: DATABASE_URL=postgres://... npm run db:setup [-- --seed]

import "dotenv/config";
import fs from "fs";
import path from "path";
import postgres from "postgres";

async function main() {
  const url = process.env.DATABASE_URL;
  if (!url) {
    console.error("DATABASE_URL is required");
    process.exit(1);
  }

  const sql = postgres(url, { ssl: "prefer", max: 1 });
  const schema = fs.readFileSync(path.join(process.cwd(), "db", "schema.sql"), "utf8");
  await sql.unsafe(schema);
  console.log("Schema applied.");

  if (process.argv.includes("--seed")) {
    const seed = fs.readFileSync(path.join(process.cwd(), "db", "seed.sql"), "utf8");
    await sql.unsafe(seed);
    console.log("Seed data applied.");
  }

  await sql.end();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
