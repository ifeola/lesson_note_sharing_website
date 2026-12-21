import type { note } from "@/types/types";
import { FileText } from "lucide-react";
import { Button } from "./ui/button";
import { Link } from "react-router";

const NoteCard = ({ note }: { note: note }) => {
	const file_type = note?.file_type?.split("/")[1] === "pdf";
	const size = (bytes: number) => {
		return bytes < 1024
			? `${bytes} B`
			: bytes < 1024 * 1024
				? `${(bytes / 1024).toFixed(0)} KB`
				: `${((bytes / 1024) * 1024).toFixed(2)} MB`;
	};

	return (
		<div className="panel pressable bg-background transition-all p-4">
			<div className="flex items-center justify-between gap-4 mb-4">
				<span className="size-8 bg-accent/50 border border-brown-muted/50 rounded-sm grid place-content-center">
					<FileText />
				</span>
				<span className="eyebrow bg-accent/50 py-0.5 px-1 border border-brown-muted/50 rounded-sm">
					{file_type ? "pdf" : "docx"}
				</span>
			</div>
			<div>
				<h4 className="text-h4-mobile md:text-h4 line-clamp-2">
					{note.title?.split("_").join(" ")}
				</h4>
				<p className="text-copy-mobile md:text-copy my-2 line-clamp-2 capitalize">
					{note.description}
				</p>
				<span className="meta">
					{note.subject_name} · {size(note.size)}
				</span>
			</div>

			<div>
				<Link
					to={`http://localhost:8080/api/v1/notes/${note.id}/download`}
					download
					className={
						"pressable panel transition-all cursor-pointer w-full py-1 mt-3 block text-center"
					}>
					Download Note
				</Link>
			</div>
		</div>
	);
};

export default NoteCard;
