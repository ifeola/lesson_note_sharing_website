import { createHash, randomUUID } from "node:crypto";
import multer from "multer";
import type { Request, Response, NextFunction } from "express";
import { db } from "../database/db.ts";
import { classes, notes, subjects } from "../database/schema.ts";
import path from "node:path";
import { and, desc, eq, ilike, or, sql, type SQL } from "drizzle-orm";
import {
	BadRequestError,
	ConflictError,
	NotFoundError,
} from "../utils/CustomError.ts";
import { MAX_UPLOAD_SIZE } from "../config/upload.ts";
import { BUCKET, supabase } from "../config/supabase.ts";
import { isUuid } from "../utils/validate.ts";

export const PDF_MIME = "application/pdf";
export const DOCX_MIME =
	"application/vnd.openxmlformats-officedocument.wordprocessingml.document";

const ALLOWED: Record<string, string> = {
	[PDF_MIME]: ".pdf",
	[DOCX_MIME]: ".docx",
};

const EXT_TO_MIME: Record<string, string> = {
	".pdf": PDF_MIME,
	".docx": DOCX_MIME,
};

const upload = multer({
	storage: multer.memoryStorage(),
	limits: { fileSize: MAX_UPLOAD_SIZE, files: 1 },
	fileFilter: (_req, file, cb) => {
		const ext = path.extname(file.originalname).toLowerCase();
		const expectedMime = EXT_TO_MIME[ext];
		const declaredMime = file.mimetype.toLowerCase();

		// Require a supported extension, and when the browser sends a concrete
		// MIME type make sure it agrees with the extension.
		if (!expectedMime) {
			return cb(new BadRequestError("Only PDF and DOCX files are allowed"));
		}
		if (
			declaredMime &&
			declaredMime !== "application/octet-stream" &&
			declaredMime !== expectedMime
		) {
			return cb(new BadRequestError("Only PDF and DOCX files are allowed"));
		}

		// Normalise so the rest of the pipeline sees a canonical MIME type.
		file.mimetype = expectedMime;
		cb(null, true);
	},
});

const noteListFields = {
	id: notes.id,
	title: notes.title,
	description: notes.description,
	original_filename: notes.original_filename,
	size: notes.file_size,
	file_type: notes.file_type,
	download_count: notes.download_count,
	class_name: classes.name,
	subject_name: subjects.name,
};

const uploadFile = async (req: Request, res: Response, next: NextFunction) => {
	if (!req.file) {
		return next(new BadRequestError("No file uploaded"));
	}

	const { originalname, buffer, mimetype, size } = req.file;
	const body = (req.body ?? {}) as Record<string, unknown>;
	const title = typeof body.title === "string" ? body.title.trim() : "";
	const description =
		typeof body.description === "string" ? body.description.trim() : "";
	const class_id = body.class_id;
	const subject_id = body.subject_id;

	if (!class_id || !subject_id) {
		return next(
			new BadRequestError("class_id and subject_id are required"),
		);
	}
	if (!isUuid(class_id) || !isUuid(subject_id)) {
		return next(
			new BadRequestError("class_id and subject_id must be valid IDs"),
		);
	}

	const id = randomUUID();
	const ext = ALLOWED[mimetype];
	if (!ext) {
		return next(new BadRequestError("Only PDF and DOCX files are allowed"));
	}
	const filename = `${id}${ext}`; // name inside the bucket
	let uploaded = false;

	try {
		const [cls, subject] = await Promise.all([
			db
				.select({ id: classes.id })
				.from(classes)
				.where(eq(classes.id, class_id))
				.then((rows) => rows[0]),
			db
				.select({ id: subjects.id })
				.from(subjects)
				.where(eq(subjects.id, subject_id))
				.then((rows) => rows[0]),
		]);

		if (!cls) return next(new BadRequestError("Selected class does not exist"));
		if (!subject) {
			return next(new BadRequestError("Selected subject does not exist"));
		}

		const checksum = createHash("sha256").update(buffer).digest("hex");

		const [existing] = await db
			.select({ id: notes.id })
			.from(notes)
			.where(eq(notes.checksum, checksum))
			.limit(1);

		if (existing) {
			return res.status(409).json({
				success: false,
				error: "This file has already been uploaded",
				message: "This file has already been uploaded",
				existing_id: existing.id,
			});
		}

		const { error } = await supabase.storage
			.from(BUCKET)
			.upload(filename, buffer, { contentType: mimetype, upsert: false });
		if (error) {
			throw new Error(error.message || "Failed to store the uploaded file");
		}
		uploaded = true;

		const [note] = await db
			.insert(notes)
			.values({
				id,
				filename,
				title: title || path.parse(originalname).name,
				original_filename: originalname,
				file_type: mimetype,
				file_size: size,
				description: description || null,
				class_id,
				subject_id,
				checksum,
			})
			.returning({
				id: notes.id,
				title: notes.title,
				description: notes.description,
				filename: notes.filename,
				original_filename: notes.original_filename,
				file_size: notes.file_size,
				file_type: notes.file_type,
				class_id: notes.class_id,
				subject_id: notes.subject_id,
				created_at: notes.created_at,
			});

		if (!note) throw new Error("Failed to save the note");

		return res.status(201).json({ success: true, note });
	} catch (err) {
		if (uploaded) {
			await supabase.storage.from(BUCKET).remove([filename]);
		}
		return next(err);
	}
};

/** Metadata for a single note. Binary preview/download live on /view and /download. */
const getFile = async (req: Request, res: Response, next: NextFunction) => {
	const id = req.params.id;
	if (!isUuid(id)) return next(new BadRequestError("Invalid note ID."));

	const [note] = await db
		.select(noteListFields)
		.from(notes)
		.innerJoin(classes, eq(classes.id, notes.class_id))
		.innerJoin(subjects, eq(subjects.id, notes.subject_id))
		.where(eq(notes.id, id));

	if (!note) {
		return next(new NotFoundError("Note not found."));
	}

	return res.status(200).json({ success: true, note });
};

const getFiles = async (req: Request, res: Response, next: NextFunction) => {
	const q = typeof req.query.q === "string" ? req.query.q.trim() : "";
	const classId =
		typeof req.query.class_id === "string" ? req.query.class_id : "";

	const rawLimit = Number(req.query.limit);
	const limit = Number.isFinite(rawLimit)
		? Math.min(Math.max(Math.trunc(rawLimit), 1), 50)
		: 12;

	const filters: SQL[] = [];
	if (classId) {
		if (!isUuid(classId)) {
			return next(new BadRequestError("Invalid class_id."));
		}
		filters.push(eq(notes.class_id, classId));
	}
	if (q) {
		const pattern = `%${q.replace(/[\\%_]/g, (m) => `\\${m}`)}%`;
		const search = or(
			ilike(notes.title, pattern),
			ilike(notes.description, pattern),
			ilike(notes.original_filename, pattern),
			ilike(classes.name, pattern),
			ilike(subjects.name, pattern),
		);
		if (search) filters.push(search);
	}

	const data = await db
		.select(noteListFields)
		.from(notes)
		.innerJoin(classes, eq(classes.id, notes.class_id))
		.innerJoin(subjects, eq(subjects.id, notes.subject_id))
		.where(filters.length ? and(...filters) : undefined)
		.orderBy(desc(notes.created_at))
		.limit(limit);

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
	const id = req.params.id;
	if (!isUuid(id)) return next(new BadRequestError("Invalid note ID."));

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

	if (error || !data) {
		return res.status(404).json({
			success: false,
			error: "File not found",
			message: "File not found",
		});
	}

	await db
		.update(notes)
		.set({ download_count: sql`${notes.download_count} + 1` })
		.where(eq(notes.id, id));

	return res.redirect(data.signedUrl);
};

const viewFile = async (req: Request, res: Response, next: NextFunction) => {
	const id = req.params.id;
	if (!isUuid(id)) return next(new BadRequestError("Invalid note ID."));

	const [note] = await db
		.select({
			filename: notes.filename,
			original_filename: notes.original_filename,
			file_type: notes.file_type,
		})
		.from(notes)
		.where(eq(notes.id, id));

	if (!note) {
		return res.status(404).json({
			success: false,
			error: "Note not found",
			message: "Note not found",
		});
	}
	if (note.file_type !== PDF_MIME) {
		return res.status(415).json({
			success: false,
			error: "Preview is only available for PDFs",
			message: "Preview is only available for PDFs",
		});
	}

	const { data, error } = await supabase.storage
		.from(BUCKET)
		.createSignedUrl(note.filename, 60);

	if (error || !data) {
		console.error("Signed URL error:", error);
		return res.status(404).json({
			success: false,
			error: "File not found",
			message: "File not found",
		});
	}

	return res.redirect(data.signedUrl);
};

export { upload, uploadFile, getFile, getFiles, downloadFile, viewFile };
