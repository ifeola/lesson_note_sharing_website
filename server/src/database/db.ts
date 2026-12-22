import { Pool } from "pg";
import { drizzle } from "drizzle-orm/node-postgres";

const pool = new Pool({
	connectionString: process.env.SUPABASE_URL!,
	idleTimeoutMillis: 30_000,
	connectionTimeoutMillis: 5_000,
	ssl: process.env.NODE_ENV === "production",
	max: 10,
});

pool.on("error", (err) => {
	console.error("Unexpected pool error", err);
});

process.on("SIGTERM", async () => {
	await pool.end();
	process.exit(0);
});

const db = drizzle({ client: pool });

export { db, pool };
