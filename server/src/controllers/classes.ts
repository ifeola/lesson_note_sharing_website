import type { Request, Response, NextFunction } from "express";
import { db } from "../database/db.ts";
import { classes, notes, subjects } from "../database/schema.ts";
import { BadRequestError, NotFoundError } from "../utils/CustomError.ts";
import { asc, desc, eq } from "drizzle-orm";
import { isUuid } from "../utils/validate.ts";

const getClasses = async (_req: Request, res: Response) => {
	const rows = await db
		.select()
		.from(classes)
		.orderBy(asc(classes.sort_order), asc(classes.created_at));

	res.status(200).json({ success: true, classes: rows });
};

const getClass = async (req: Request, res: Response, next: NextFunction) => {
	const id = req.params.id;
	if (!isUuid(id)) return next(new BadRequestError("Invalid class ID."));

	const [row] = await db.select().from(classes).where(eq(classes.id, id));
	if (!row) {
		return next(new NotFoundError("Class not found."));
	}

	res.status(200).json({ success: true, cls: row });
};

const getClassNotes = async (
	req: Request,
	res: Response,
	next: NextFunction,
) => {
	const id = req.params.id;
	if (!isUuid(id)) return next(new BadRequestError("Invalid class ID."));

	const [cls] = await db
		.select({ id: classes.id })
		.from(classes)
		.where(eq(classes.id, id));
	if (!cls) {
		return next(new NotFoundError("Class not found."));
	}

	const rows = await db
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
		.innerJoin(classes, eq(classes.id, notes.class_id))
		.innerJoin(subjects, eq(subjects.id, notes.subject_id))
		.where(eq(notes.class_id, id))
		.orderBy(desc(notes.created_at));

	res.status(200).json({ success: true, cls_notes: rows });
};

export { getClasses, getClass, getClassNotes };
