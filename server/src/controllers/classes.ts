import type { Request, Response, NextFunction } from "express";
import { db } from "../database/db.ts";
import { classes, notes, subjects } from "../database/schema.ts";
import { NotFoundError } from "../utils/CustomError.ts";
import { eq } from "drizzle-orm";

const getClasses = async (req: Request, res: Response, next: NextFunction) => {
	const rows = await db.select().from(classes);
	if (!rows) {
		return next(new NotFoundError("No classes found."));
	}

	res.status(200).json({ success: true, classes: rows });
};

const getClass = async (req: Request, res: Response, next: NextFunction) => {
	const id = req.params.id as string;
	const [row] = await db.select().from(classes).where(eq(classes.id, id));
	if (!row) {
		return next(new NotFoundError("No classes found."));
	}

	res.status(200).json({ success: true, cls: row });
};

const getClassNotes = async (
	req: Request,
	res: Response,
	next: NextFunction,
) => {
	const id = req.params.id as string;
	const row = await db
		.select({
			id: notes.id,
			title: notes.title,
			description: notes.description,
			original_filename: notes.original_filename,
			size: notes.file_size,
			file_type: notes.file_type,
			download_count: notes.download_count,
			class_name: classes.name,
			subject_name: subjects.name,
		})
		.from(notes)
		.fullJoin(classes, eq(classes.id, notes.class_id))
		.fullJoin(subjects, eq(subjects.id, notes.subject_id))
		.where(eq(notes.class_id, id));
	if (!row) {
		return next(new NotFoundError("No classes found."));
	}

	res.status(200).json({ success: true, cls_notes: row });
};

export { getClasses, getClass, getClassNotes };
