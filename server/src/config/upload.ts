import path from "node:path";

export const NOTES_DIR = path.resolve(process.cwd(), "uploads/notes");

/** Keep in sync with the limit shown in the client upload form. */
export const MAX_UPLOAD_SIZE = 5 * 1024 * 1024; // 5 MB
