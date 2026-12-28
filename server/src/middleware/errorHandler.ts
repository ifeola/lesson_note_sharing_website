import type { Request, Response, NextFunction } from "express";
import multer from "multer";
import { CustomError } from "../utils/CustomError.ts";
import { MAX_UPLOAD_SIZE } from "../config/upload.ts";

type PgError = Error & { code?: string; detail?: string };

const MAX_UPLOAD_MB = Math.round(MAX_UPLOAD_SIZE / (1024 * 1024));

const getPgError = (err: unknown): PgError | null => {
	if (!(err instanceof Error)) return null;
	// node-postgres errors carry a SQLSTATE `code`; so do some Drizzle errors.
	const code = (err as PgError).code;
	if (typeof code === "string" && /^[0-9A-Z]{5}$/.test(code)) {
		return err as PgError;
	}
	const cause = (err as { cause?: unknown }).cause;
	if (cause && typeof cause === "object") {
		const causeCode = (cause as { code?: unknown }).code;
		if (typeof causeCode === "string" && /^[0-9A-Z]{5}$/.test(causeCode)) {
			return cause as PgError;
		}
	}
	return null;
};

const errorHandler = (
	err: unknown,
	_req: Request,
	res: Response,
	next: NextFunction,
) => {
	if (res.headersSent) {
		return next(err);
	}

	let statusCode = 500;
	let message = "Internal server error";

	if (err instanceof CustomError) {
		statusCode = err.statusCode;
		message = err.message;
	} else if (err instanceof multer.MulterError) {
		switch (err.code) {
			case "LIMIT_FILE_SIZE":
				statusCode = 413;
				message = `File is too large. Maximum size is ${MAX_UPLOAD_MB} MB.`;
				break;
			case "LIMIT_UNEXPECTED_FILE":
			case "LIMIT_FILE_COUNT":
				statusCode = 400;
				message = "Unexpected file upload field.";
				break;
			default:
				statusCode = 400;
				message = err.message || "Invalid upload.";
		}
	} else if (err instanceof SyntaxError && "status" in err && err.status === 400) {
		statusCode = 400;
		message = "Invalid JSON body.";
	} else {
		const pgError = getPgError(err);
		if (pgError?.code === "23505") {
			statusCode = 409;
			message = "A record with those details already exists.";
		} else if (pgError?.code === "23503") {
			statusCode = 400;
			message = "Referenced record does not exist.";
		} else if (pgError?.code === "23502") {
			statusCode = 400;
			message = "A required field is missing.";
		} else if (pgError?.code === "22P02") {
			statusCode = 400;
			message = "Invalid ID format.";
		}
	}

	if (process.env.NODE_ENV !== "production") {
		console.error(err);
	} else if (statusCode >= 500) {
		console.error("Unhandled server error:", err);
	}

	return res.status(statusCode).json({
		success: false,
		message,
		error: message,
		...(process.env.NODE_ENV !== "production" &&
			err instanceof Error && { stack: err.stack }),
	});
};

export default errorHandler;
