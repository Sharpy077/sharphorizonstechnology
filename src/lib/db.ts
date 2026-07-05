import postgres from "postgres";

// Lazily initialised so builds and pages that never touch the database do not
// require a connection string.
let client: ReturnType<typeof postgres> | null = null;

export function sql() {
  if (!client) {
    const url = process.env.DATABASE_URL;
    if (!url) {
      throw new Error("DATABASE_URL is not set");
    }
    client = postgres(url, { ssl: "prefer", max: 5 });
  }
  return client;
}

export function dbConfigured(): boolean {
  return Boolean(process.env.DATABASE_URL);
}
