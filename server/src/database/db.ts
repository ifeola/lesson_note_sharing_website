import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

const connectionString = process.env.SUPABASE_URL!;
if (!connectionString) throw new Error("SUPABASE_URL is not set");

const pool = new Pool({
	connectionString,
	idleTimeoutMillis: 10_000,
	connectionTimeoutMillis: 10_000,
	keepAlive: true,
	keepAliveInitialDelayMillis: 5_000,
	ssl:
		process.env.NODE_ENV === "production"
			? { rejectUnauthorized: false }
			: false,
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
