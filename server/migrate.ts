import { db, pool } from "./src/database/db.ts";
import path from "node:path";
import { readFile } from "node:fs/promises";
import { admins, classes, subjects } from "./src/database/schema.ts";

const readJson = async <T>(filename: string): Promise<T> => {
	const filepath = path.join(import.meta.dirname, filename);
	const raw_file = await readFile(filepath, "utf-8");
	return JSON.parse(raw_file) as T;
};

const migrate = async () => {
	// const classData =
	// 	await readJson<
	// 		{ fullname: string; username: string; email: string; password: string }[]
	// 	>("admins.json");
	const adminData =
		await readJson<
			{ fullname: string; username: string; email: string; password: string }[]
		>("admins.json");

	// await db.insert(classes).values(classData).onConflictDoNothing();
	await db.insert(admins).values(adminData).onConflictDoNothing();

	console.log(`Seeded classes (${adminData.length}).`);
};

migrate()
	.catch((err) => {
		console.error("Seeding failed:", err);
		process.exitCode = 1;
	})
	.finally(() => pool.end());
