import type { note } from "@/types/types";

export const file_type = (note?: note | null) => {
	return note?.file_type?.toLowerCase() === "application/pdf";
};

export const isJuniorClass = (name?: string | null) => {
	return (name ?? "").trim().toLowerCase().startsWith("jss");
};

export const size = (bytes?: number | null) => {
	if (bytes == null || !Number.isFinite(bytes) || bytes < 0) return "—";
	if (bytes < 1024) return `${Math.round(bytes)} B`;
	if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
	return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
};
