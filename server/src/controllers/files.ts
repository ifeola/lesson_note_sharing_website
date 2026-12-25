import { createHash, randomUUID } from "node:crypto";
import multer from "multer";
import type { Request, Response, NextFunction } from "express";
import { db } from "../database/db.ts";
import { classes, notes, subjects } from "../database/schema.ts";
import path from "node:path";
import { eq } from "drizzle-orm";
import { DownloadError, NotFoundError } from "../utils/CustomError.ts";
import { NOTES_DIR } from "../config/upload.ts";
import { BUCKET, supabase } from "../config/supabase.ts";

const ALLOWED: Record<string, string> = {
	"application/pdf": ".pdf",
	"application/vnd.openxmlformats-officedocument.wordprocessingml.document":
		".docx",
};

// const storage = multer.diskStorage({
// 	destination: (req, file, cb) => {
// 		cb(null, NOTES_DIR);
// 	},
// 	filename: (req, file, cb) => {
// 		cb(null, `${randomUUID()}${ALLOWED[file.mimetype]}`);
// 	},
// });

const upload = multer({
	storage: multer.memoryStorage(),
	limits: { fileSize: 3 * 1024 * 1024 },
	fileFilter: (req, file, cb) => {
		if (file.mimetype in ALLOWED) cb(null, true);
		else cb(new Error("Only PDF and DOCX files are allowed"));
	},
});

const uploadFile = async (req: Request, res: Response, next: NextFunction) => {
	if (!req.file || !req.body)
		return res.status(400).json({ error: "No file uploaded" });

	const { originalname, buffer, mimetype, size } = req.file;
	const { title, description, class_id, subject_id } = req.body;

	if (!class_id || !subject_id) {
		return res
			.status(400)
			.json({ error: "class_id and subject_id are required" });
	}

	const id = randomUUID();
	const filename = `${id}${ALLOWED[mimetype]}`; // name inside the bucket
	let uploaded = false;

	try {
		const checksum = createHash("sha256").update(buffer).digest("hex");

		const [existing] = await db
			.select({ id: notes.id })
			.from(notes)
			.where(eq(notes.checksum, checksum));

		if (existing) {
			return res.status(409).json({
				error: "This file has already been uploaded",
				existing_id: existing?.id,
			});
		}

		const { error } = await supabase.storage
			.from(BUCKET)
			.upload(filename, buffer, { contentType: mimetype, upsert: false });
		if (error) throw error;
		uploaded = true;

		const [note] = await db
			.insert(notes)
			.values({
				id,
				filename,
				title: title?.trim() || path.parse(originalname).name,
				original_filename: originalname,
				file_type: mimetype,
				file_size: size,
				description,
				class_id,
				subject_id,
				checksum,
			})
			.returning({
				id: notes.id,
				title: notes.title,
				filename: notes.filename,
				file_size: notes.file_size,
				file_type: notes.file_type,
			});

		res.status(201).json(note);
	} catch (err) {
		if (uploaded) await supabase.storage.from(BUCKET).remove([filename]);
		next(err);
	}
};

const getFile = async (req: Request, res: Response, next: NextFunction) => {
	const id = req.params.id as string;

	const [rows] = await db.select().from(notes).where(eq(notes.id, id));
	if (!rows) {
		return next(new NotFoundError("Note not found."));
	}

	res.set({
		"Content-Type": rows.file_type,
		"Content-Disposition": `attachment; filename="${rows.filename}"`,
	});
	res.send(rows);
};

const getFiles = async (req: Request, res: Response, next: NextFunction) => {
	const data = await db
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
		.orderBy(notes.created_at)
		.limit(6);
	if (!data) {
		return next(new NotFoundError("No notes found."));
	}
	return res.status(200).json({
		success: true,
		notes: data,
	});
};

const downloadFile = async (
	req: Request,
	res: Response,
	next: NextFunction,
) => {
	const id = req.params.id as string;

	const [note] = await db
		.select({
			filename: notes.filename,
			original_filename: notes.original_filename,
		})
		.from(notes)
		.where(eq(notes.id, id));
	if (!note) {
		return next(new NotFoundError("Note not found."));
	}

	const { data, error } = await supabase.storage
		.from(BUCKET)
		.createSignedUrl(note.filename, 60, { download: note.original_filename });

	if (error || !data) return res.status(404).json({ error: "File not found" });

	res.redirect(data.signedUrl);
};

const viewFile = async (req: Request, res: Response, next: NextFunction) => {
	const id = req.params.id as string;

	const [note] = await db
		.select({
			filename: notes.filename,
			original_filename: notes.original_filename,
			file_type: notes.file_type,
		})
		.from(notes)
		.where(eq(notes.id, id));

	if (!note) return res.status(404).json({ error: "Note not found" });
	if (note.file_type !== "application/pdf")
		return res
			.status(415)
			.json({ error: "Preview is only available for PDFs" });

	const { data, error } = await supabase.storage
		.from(BUCKET)
		.createSignedUrl(note.filename, 60);

	if (error || !data) {
		console.error("Signed URL error:", error);
		return res.status(404).json({ error: "File not found" });
	}

	res.redirect(data.signedUrl);
};

export { upload, uploadFile, getFile, getFiles, downloadFile, viewFile };
