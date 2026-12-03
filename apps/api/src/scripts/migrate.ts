import "dotenv/config";
import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import pool from "../db.js";

async function migrate() {
  if (!process.env.DATABASE_URL) {
    throw new Error("Define DATABASE_URL antes de ejecutar las migraciones.");
  }
  const directory = fileURLToPath(
    new URL("../../../../database/migrations/", import.meta.url),
  );
  const files = (await readdir(directory))
    .filter((file) => /^\d+.*\.sql$/.test(file))
    .sort();
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    // Una sola ejecución aplica todos los archivos pendientes o deshace el lote.
    await client.query("SELECT pg_advisory_xact_lock(73419202)");
    await client.query(
      "CREATE TABLE IF NOT EXISTS schema_migrations (name TEXT PRIMARY KEY, applied_at TIMESTAMPTZ NOT NULL DEFAULT NOW())",
    );
    for (const name of files) {
      const existing = await client.query(
        "SELECT name FROM schema_migrations WHERE name = $1",
        [name],
      );
      if (!existing.rows.length) {
        await client.query(await readFile(join(directory, name), "utf8"));
        await client.query("INSERT INTO schema_migrations (name) VALUES ($1)", [
          name,
        ]);
      }
    }
    await client.query("COMMIT");
    console.log("Migraciones completas.");
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}

migrate()
  .catch(() => {
    console.error(
      "No se pudieron aplicar las migraciones. Revisa la conexión y los archivos SQL.",
    );
    process.exitCode = 1;
  })
  .finally(() => pool.end());
