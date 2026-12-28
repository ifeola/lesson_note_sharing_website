import { db, pool } from "./src/database/db.ts";
import path from "node:path";
import { readFile } from "node:fs/promises";
import { classes, subjects } from "./src/database/schema.ts";

const readJson = async <T>(filename: string): Promise<T> => {
	const filepath = path.join(import.meta.dirname, filename);
	const raw_file = await readFile(filepath, "utf-8");
	return JSON.parse(raw_file) as T;
};

const migrate = async () => {
	const classData = await readJson<{ name: string; sort_order: number }[]>(
		"classes.json",
	);
	const subjectData = await readJson<{ name: string }[]>("subjects.json");

	await db.insert(classes).values(classData).onConflictDoNothing();
	await db.insert(subjects).values(subjectData).onConflictDoNothing();

	console.log(
		`Seeded classes (${classData.length}) and subjects (${subjectData.length}).`,
	);
};

migrate()
	.catch((err) => {
		console.error("Seeding failed:", err);
		process.exitCode = 1;
	})
	.finally(() => pool.end());
