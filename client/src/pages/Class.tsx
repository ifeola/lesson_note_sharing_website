import api from "@/api/api";
import apiPaths from "@/api/apiPaths";
import Badge from "@/components/Badge";
import Hero from "@/components/Hero";
import LoadingCard from "@/components/LoadingCard";
import NoNotes from "@/components/NoNote";
import NoteCard from "@/components/NoteCard";
import Search from "@/components/Search";
import type { Cls, note } from "@/types/types";
import { isJuniorClass } from "@/utils/utils";
import { useQuery } from "@tanstack/react-query";
import type { AxiosError } from "axios";
import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router";

type ClassData = {
	cls: Cls;
	notes: note[];
};

const Class = () => {
	const { id } = useParams<{ id: string }>();
	const [query, setQuery] = useState("");
	const normalizedQuery = query.trim().toLowerCase();

	const { data, isPending, isError, error, refetch } = useQuery<ClassData>({
		queryKey: ["class", id],
		enabled: Boolean(id),
		queryFn: async () => {
			const [notesResponse, clsResponse] = await Promise.all([
				api.get(apiPaths.classes.GET_CLASS_NOTE(id as string)),
				api.get(apiPaths.classes.GET_CLASS(id as string)),
			]);
			return {
				cls: clsResponse.data?.cls as Cls,
				notes: (notesResponse.data?.cls_notes ?? []) as note[],
			};
		},
		staleTime: 1000 * 60 * 5,
	});

	useEffect(() => {
		setQuery("");
	}, [id]);

	const notes = data?.notes ?? [];
	const cls = data?.cls;
	const status = (error as AxiosError | null)?.response?.status;

	const filteredNotes = useMemo(() => {
		if (!normalizedQuery) return notes;
		return notes.filter((note) => {
			const haystack = [
				note.title?.replaceAll("_", " "),
				note.description,
				note.subject_name,
				note.class_name,
				note.original_filename,
			]
				.filter(Boolean)
				.join(" ")
				.toLowerCase();
			return haystack.includes(normalizedQuery);
		});
	}, [notes, normalizedQuery]);

	const heroTitle = cls
		? `${cls.name.toUpperCase()} class notes and guides`
		: status === 404
			? "Class not found"
			: "Class notes and guides";

	return (
		<section className="pt-24 md:pt-32">
			<Hero
				isLoading={isPending}
				badge={cls ? (isJuniorClass(cls.name) ? "junior" : "senior") : undefined}
				title={heroTitle}
				copy="Browse notes and practice guides"
			/>

			<div className="grid md:grid-cols-3 md:items-center md:justify-between mt-section mb-3 gap-2">
				<div className="md:col-span-2 flex items-center gap-4">
					<h3 className="text-h3-mobile md:text-h3 font-semibold">
						Available notes
					</h3>
					{!isError && (
						<Badge
							className="bg-tan text-forest px-1 py-0.5 border border-forest capitalize"
							content={
								isPending
									? "loading…"
									: `${filteredNotes.length}${normalizedQuery ? " matching" : ""} note${filteredNotes.length === 1 ? "" : "s"}`
							}
						/>
					)}
				</div>
				<Search
					value={query}
					onChange={setQuery}
					disabled={isPending || isError}
					placeholder="Search this class..."
					aria-label="Search notes in this class"
					className="md:col-span-1"
				/>
			</div>

			<div className="panel bg-background overflow-hidden p-4 mb-section">
				{isPending ? (
					<div className="grid-template" aria-busy="true">
						{Array.from({ length: 6 }).map((_, i) => {
							return <LoadingCard key={i} />;
						})}
					</div>
				) : isError ? (
					<div className="py-10 text-center" role="alert">
						<p className="text-copy text-brown-muted">
							{status === 404
								? "This class could not be found."
								: "Couldn't load notes. Please try again."}
						</p>
						<div className="mt-4 flex flex-wrap justify-center gap-3">
							{status !== 404 && (
								<button
									type="button"
									onClick={() => void refetch()}
									className="panel bg-forest text-cream px-4 py-2 text-link font-semibold cursor-pointer">
									Try again
								</button>
							)}
							<Link
								to="/"
								className="panel bg-background px-4 py-2 text-link font-semibold">
								Back to library
							</Link>
						</div>
					</div>
				) : notes.length === 0 ? (
					<NoNotes />
				) : filteredNotes.length === 0 ? (
					<NoNotes
						title="No matching notes"
						description={`No notes match “${query.trim()}”. Try a different search.`}
					/>
				) : (
					<div className="grid-template">
						{filteredNotes.map((note) => {
							return <NoteCard key={note.id} note={note} />;
						})}
					</div>
				)}
			</div>
		</section>
	);
};

export default Class;
