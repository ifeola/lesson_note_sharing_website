import type { Request, Response } from "express";
import { asc } from "drizzle-orm";
import { db } from "../database/db.ts";
import { subjects } from "../database/schema.ts";

const getSubjects = async (_req: Request, res: Response) => {
	const rows = await db
		.select()
		.from(subjects)
		.orderBy(asc(subjects.name));

	res.status(200).json({ success: true, subjects: rows });
};

export { getSubjects };
