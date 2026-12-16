import { randomUUID } from "node:crypto";
import fs from "fs/promises";
import multer from "multer";
import type { Request, Response, NextFunction } from "express";
import { db } from "../database/db.ts";
import { notes } from "../database/schema.ts";
import path from "node:path";

const ALLOWED: Record<string, string> = {
	"application/pdf": ".pdf",
	"application/vnd.openxmlformats-officedocument.wordprocessingml.document":
		".docx",
};

const storage = multer.diskStorage({
	destination: (req, file, cb) => {
		cb(null, "/home/aabayomi/notes/");
	},
	filename: (req, file, cb) => {
		cb(null, `${randomUUID()}${ALLOWED[file.mimetype]}`);
	},
});

const upload = multer({
	storage: storage,
	limits: { fileSize: 5 * 1024 * 1024 },
	fileFilter: (req, file, cb) => {
		if (file.mimetype in ALLOWED) cb(null, true);
		else cb(new Error("Only PDF and DOCX files are allowed"));
	},
});

const uploadFile = async (req: Request, res: Response, next: NextFunction) => {
	if (!req.file) return res.status(400).json({ error: "No file uploaded" });

	const {
		filename,
		originalname,
		buffer,
		mimetype,
		size,
		path: filepath,
	} = req.file;

	const id = path.parse(filename).name;
	try {
		const [note] = await db
			.insert(notes)
			.values({
				id,
				filename,
				title: path.parse(originalname).name,
				original_filename: originalname,
				file_type: mimetype,
				file_size: size,
				class_id: "6dc70339-8c5e-4c52-bd76-cdc1447d0358",
				subject_id: "8880f08f-97ab-4b54-a3a8-f56e44628c72",
			})
			.returning({
				id: notes.id,
				filename: notes.filename,
				file_size: notes.file_size,
				file_type: notes.file_type,
			});

		res.status(201).json(note);
	} catch (err) {
		await fs.unlink(filepath).catch(() => {}); // don't leave an orphan file
		next(err);
	}
};

export { upload, uploadFile };
