import api from "@/api/api";
import apiPaths from "@/api/apiPaths";
import Badge from "@/components/Badge";
import Hero from "@/components/Hero";
import LoadingCard from "@/components/LoadingCard";
import NoNotes from "@/components/NoNote";
import NoteCard from "@/components/NoteCard";
import Search from "@/components/Search";
import type { note } from "@/types/types";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router";

const Class = () => {
	const { id } = useParams();

	const getClassNotes = async () => {
		const [cls_notes, cls] = await Promise.all([
			api.get(apiPaths.classes.GET_CLASS_NOTE(id as string)),
			api.get(apiPaths.classes.GET_CLASS(id as string)),
		]);
		return { cls_notes, cls };
	};

	const { data, isPending, error, isError } = useQuery({
		queryKey: ["cls_notes", "cls", id],
		queryFn: getClassNotes,
		staleTime: 1000 * 60 * 5,
	});

	const notes: note[] = data?.cls_notes?.data?.cls_notes;
	const cls = data?.cls?.data?.cls;

	return (
		<section className="pt-24 md:pt-32">
			<Hero
				isLoading={isPending}
				badge={cls?.name.includes("jss") ? "junior" : "senior"}
				title={`${cls?.name.toUpperCase()} class notes and guides`}
				copy="Browse notes and practice guides"></Hero>
			<div className="grid md:grid-cols-3 md:items-center md:justify-between mt-section mb-3 gap-2">
				<div className="md:col-span-2 flex items-center gap-4">
					<h3 className="text-h3-mobile md:text-h3 font-semibold">
						Available notes
					</h3>
					<Badge
						className="bg-tan px-1 py-0.5  border border-forest capitalize"
						content={`${notes?.length} notes`}
					/>
				</div>
				<Search className="border-forest md:col-span-1" />
			</div>
			<div className="panel overflow-hidden p-4 mb-section">
				{isPending ? (
					<div className="grid-template">
						{Array.from({ length: 6 }).map((_, i) => {
							return <LoadingCard key={i} />;
						})}
					</div>
				) : isError ? (
					<p>Couldn't load notes. Please try again.</p>
				) : notes.length === 0 ? (
					<NoNotes />
				) : (
					<div className="grid-template">
						{notes.map((note: note) => {
							return <NoteCard key={note.id} note={note} />;
						})}
					</div>
				)}
			</div>
		</section>
	);
};

export default Class;
