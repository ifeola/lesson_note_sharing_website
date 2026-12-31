import api from "@/api/api";
import apiPaths from "@/api/apiPaths";
import Badge from "@/components/Badge";
import Hero from "@/components/Hero";
import LoadingCard from "@/components/LoadingCard";
import NoNotes from "@/components/NoNote";
import NoteCard from "@/components/NoteCard";
import Search from "@/components/Search";
import Section from "@/components/Section";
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
		<div className="pt-16 md:pt-20">
			<Section className="bg-forest p-4 py-section">
				<Hero
					isLoading={isPending}
					badge={
						cls ? (isJuniorClass(cls.name) ? "junior" : "senior") : undefined
					}
					title={heroTitle}
					copy="Browse notes and practice guides">
					<Search
						value={query}
						onChange={setQuery}
						disabled={isPending || isError}
						placeholder="Search this class..."
						aria-label="Search notes in this class"
						className="mt-3 md:mt-6 text-forest"
					/>
				</Hero>
			</Section>

			<Section className="bg-forest p-4 py-section">
				<div className="flex flex-wrap items-end justify-between gap-4">
					<div className="flex flex-wrap items-center gap-4">
						<h3 className="text-h3-mobile md:text-h3 font-semibold text-cream">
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
				</div>

				<div className="mt-4">
					{isPending ? (
						<div
							className="mt-8 grid gap-4 md:gap-px max-sm:mt-5 sm:grid-cols-2 lg:grid-cols-3"
							aria-busy="true">
							{Array.from({ length: 6 }).map((_, i) => {
								return <LoadingCard key={i} />;
							})}
						</div>
					) : isError ? (
						<div className="panel p-6 text-center" role="alert">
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
										className="pressable border-2 border-forest bg-forest text-cream shadow-hard-sm px-4 py-2 text-link font-semibold cursor-pointer">
										Try again
									</button>
								)}
								<Link
									to="/"
									className="panel pressable px-4 py-2 text-link font-semibold text-forest">
									Back to library
								</Link>
							</div>
						</div>
					) : notes.length === 0 ? (
						<div className="panel">
							<NoNotes />
						</div>
					) : filteredNotes.length === 0 ? (
						<div className="panel">
							<NoNotes
								title="No matching notes"
								description={`No notes match “${query.trim()}”. Try a different search.`}
							/>
						</div>
					) : (
						<div className="mt-8 grid gap-4 md:gap-px max-sm:mt-5 sm:grid-cols-2 lg:grid-cols-3">
							{filteredNotes.map((note) => {
								return <NoteCard key={note.id} note={note} />;
							})}
						</div>
					)}
				</div>
			</Section>
		</div>
	);
};

export default Class;
