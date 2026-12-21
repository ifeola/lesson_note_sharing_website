import type { Request, Response, NextFunction } from "express";
import { db } from "../database/db.ts";
import { classes } from "../database/schema.ts";
import { NotFoundError } from "../utils/CustomError.ts";

const getClasses = async (req: Request, res: Response, next: NextFunction) => {
	const rows = await db.select().from(classes);
	if (!rows) {
		return next(new NotFoundError("No classes found."));
	}

	res.status(200).json({ success: true, classes: rows });
};

export { getClasses };
