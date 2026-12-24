import type { note } from "@/types/types";

export const file_type = (note: note) => {
	return note?.file_type?.split("/")[1] === "pdf";
};

export const size = (bytes: number) => {
	return bytes < 1024
		? `${bytes} B`
		: bytes < 1024 * 1024
			? `${(bytes / 1024).toFixed(0)} KB`
			: `${((bytes / 1024) * 1024).toFixed(2)} MB`;
};
