import { db, pool } from "./src/database/db.ts";
import path from "node:path";
import { readFile } from "node:fs/promises";
import { classes, subjects } from "./src/database/schema.ts";

const migrate = async () => {
	const filepath = path.join(import.meta.dirname, "classes.json");

	const raw_file = await readFile(filepath, "utf-8");
	const data = JSON.parse(raw_file);

	await db.insert(classes).values(data).onConflictDoNothing();

	console.log(`Seeded subjects (${data.length} in file).`);
};

migrate()
	.catch((err) => {
		console.error("Seeding failed:", err);
		process.exitCode = 1;
	})
	.finally(() => pool.end());
