import { API_URL, rawApiUrl } from "@/api/api";
import type { note } from "@/types/types";
import { file_type, size } from "@/utils/utils";
import { FileText } from "lucide-react";
import { Link } from "react-router";

const NoteCard = ({ note }: { note: note }) => {
	return (
		<div className="panel bg-background transition-all p-4 relative">
			<div className="flex items-center justify-between gap-4 mb-4">
				<span className="size-8 bg-accent/50 border border-brown-muted/50 rounded-sm grid place-content-center">
					<FileText />
				</span>
				<span className="eyebrow bg-accent/50 py-0.5 px-1 border border-brown-muted/50 rounded-sm">
					{file_type(note) ? "pdf" : "docx"}
				</span>
			</div>
			<div>
				<h4 className="text-h4 md:text-h4 line-clamp-2">
					<Link
						to={`${API_URL}/notes/${note.id}/view`}
						className="after:absolute after:inset-0">
						{note.title?.split("_").join(" ")}
					</Link>
				</h4>
				<p className="text-copy-mobile md:text-copy my-2 line-clamp-2 capitalize">
					{note?.description}
				</p>
				<span className="meta">
					{note?.subject_name} · {size(note?.size)}
				</span>
			</div>

			<div>
				<a
					href={`${API_URL}/notes/${note.id}/download`}
					className="relative z-10 block mt-3 text-center pressable panel transition-all cursor-pointer w-full py-1">
					Download Note
				</a>
			</div>
		</div>
	);
};

export default NoteCard;
