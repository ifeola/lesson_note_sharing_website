// import { drizzle, createPool } from "drizzle-orm/postgres";
// import postgres from "postgres";

// const connectionString = process.env.DATABASE_URL!;
// Disable prefetch as it is not supported for "Transaction" pool mode
// const client = postgres(connectionString, { prepare: false });

// const pool = createPool({
// 	url: connectionString,
// 	idleTimeoutMillis: 30_000,
// 	connectTimeout: 5_000,
// 	ssl: process.env.NODE_ENV === "production",
// 	max: 10,
// });

// const pool = new Pool({
// 	connectionString: process.env.SUPABASE_URL!,
// 	idleTimeoutMillis: 30_000,
// 	connectionTimeoutMillis: 5_000,
// 	ssl: process.env.NODE_ENV === "production",
// 	max: 10,
// });

// pool.on("error", (err) => {
// 	console.error("Unexpected pool error", err);
// });

// process.on("SIGTERM", async () => {
// 	await pool.end();
// 	process.exit(0);
// });

// const db = drizzle({ client: pool });
// const db = drizzle(client);
// const db = drizzle({ client: pool });

// export { db, pool };

import { drizzle, createPool } from "drizzle-orm/postgres";

const connectionString = process.env.DATABASE_URL;
if (!connectionString) throw new Error("DATABASE_URL is not set");

const pool = createPool({
	url: connectionString,
	idleTimeoutMillis: 30_000,
	connectTimeout: 5_000,
	ssl: process.env.NODE_ENV === "production" ? "require" : false,
	max: 10,
});

const db = drizzle({ client: pool });

export { db, pool };
