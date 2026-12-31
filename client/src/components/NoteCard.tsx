import { API_URL } from "@/api/api";
import type { note } from "@/types/types";
import { file_type, size } from "@/utils/utils";
import { FileText } from "lucide-react";
import { Link } from "react-router";
import { SkeletonRoot, SkeletonSlot } from "./ui/notchset/skeleton";

const NoteCard = ({ note }: { note?: note }) => {
	const displayTitle = note?.title?.split("_").join(" ");

	return (
		<SkeletonRoot
			loading={!note}
			className="group relative flex flex-col bg-bg transition-colors duration-150 hover:bg-panel-2 has-focus-visible:outline-2 has-focus-visible:-outline-offset-4 has-:focus-visible:outline-fg max-sm:flex-row max-sm:items-center p-4 ring-1 ring-cream/30">
			{/* whole-card link: sits outside the slots so they can't clip it */}
			{note && (
				<Link
					to={`/notes/${note.id}/view`}
					aria-label={`View ${displayTitle}`}
					className="absolute inset-0 z-1 focus-visible:outline-2 focus-visible:outline-ring"
				/>
			)}

			<div className="flex items-center justify-between gap-4 mb-4">
				<SkeletonSlot height={32} bar={32} width="32%">
					<span className="size-8 shrink-0 bg-cream/80 border border-brown-muted/50 rounded-sm grid place-content-center">
						<FileText />
					</span>
				</SkeletonSlot>
				<SkeletonSlot height={24} bar={24} width={44}>
					<span className="eyebrow bg-cream/80 py-0.5 px-1 border border-brown-muted/50 rounded-sm">
						{note && file_type(note) ? "pdf" : "docx"}
					</span>
				</SkeletonSlot>
			</div>

			<SkeletonSlot height={72} bar={22} width="80%" className="h-10">
				<h4 className="text-h4 line-clamp-2 self-start text-white">
					{displayTitle}
				</h4>
			</SkeletonSlot>

			<div className="my-2">
				<SkeletonSlot height={48} bar={32} width="100%">
					<p className="text-copy-mobile md:text-copy line-clamp-2 capitalize self-start text-cream">
						{note?.description}
					</p>
				</SkeletonSlot>
			</div>

			<SkeletonSlot height={20} bar={12} width="50%">
				<span className="meta min-w-0 truncate text-cream/50">
					{note ? `${note.subject_name} · ${size(note.size)}` : ""}
				</span>
			</SkeletonSlot>

			<div className="mt-3">
				<SkeletonSlot
					height={44}
					bar={36}
					width="calc(100% - 6px)"
					className="z-10">
					{note ? (
						<a
							href={`${API_URL}/notes/${note.id}/download`}
							className="ml-0.5 block w-[calc(100%-6px)] text-center pressable panel transition-all cursor-pointer py-1">
							Download Note
						</a>
					) : (
						<span className="ml-0.5 block w-[calc(100%-6px)] py-1 opacity-0">
							Download Note
						</span>
					)}
				</SkeletonSlot>
			</div>
		</SkeletonRoot>
	);
};

export default NoteCard;
