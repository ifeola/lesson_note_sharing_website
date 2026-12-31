import {
	Card,
	CardAction,
	CardContent,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { ArrowDown } from "lucide-react";
import { Link } from "react-router";
import NoteCard from "@/components/NoteCard";
import api from "@/api/api";
import apiPaths from "@/api/apiPaths";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import type { Cls, note } from "@/types/types";
import Hero from "@/components/Hero";
import Search from "@/components/Search";
import NoNotes from "@/components/NoNote";
import { isJuniorClass } from "@/utils/utils";
import { useMemo, useState } from "react";
import Section from "@/components/Section";

const HomePage = () => {
	const [query, setQuery] = useState("");
	const normalizedQuery = query.trim().toLowerCase();

	const {
		data: classes = [],
		isPending: isClassesPending,
		isError: isClassesError,
		refetch: refetchClasses,
	} = useQuery({
		queryKey: ["classes"],
		queryFn: async () => {
			const response = await api.get(apiPaths.classes.GET_CLASSES);
			return (response.data?.classes ?? []) as Cls[];
		},
		staleTime: 1000 * 60 * 5,
	});

	const {
		data: notes = [],
		isPending: isNotesPending,
		isError: isNotesError,
		refetch: refetchNotes,
	} = useQuery({
		queryKey: ["notes"],
		queryFn: async () => {
			const response = await api.get(apiPaths.notes.GET_NOTES());
			return (response.data?.notes ?? []) as note[];
		},
		placeholderData: keepPreviousData,
	});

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

	return (
		<div className="pt-16 md:pt-20">
			<Section className="bg-forest p-4 py-section">
				<Hero
					copy="Free lesson notes. Pick your class and download"
					title="Student Notes Hub"
					badge="lesson library"
					className="">
					<Search
						value={query}
						onChange={setQuery}
						placeholder="Search by title, subject or class..."
						aria-label="Search lesson notes"
						className="mt-3 md:mt-6 text-forest "
					/>
				</Hero>
			</Section>

			<Section className="bg-cream/90 backdrop-blur-md p-4 py-section">
				<h3 className="text-h3-mobile md:text-h3 font-semibold">
					Browse by class
				</h3>
				<div className="mt-4">
					{isClassesPending ? (
						<div
							className="mt-8 grid gap-4 md:gap-px max-sm:mt-5 sm:grid-cols-2 lg:grid-cols-3"
							aria-busy="true">
							{Array.from({ length: 6 }).map((_, i) => {
								return (
									<Card
										className="animate-pulse bg-cream"
										key={i}
										aria-hidden="true">
										<CardHeader className="flex items-center justify-between border-b border-border">
											<div className="h-5 w-14 rounded-sm bg-sand-deep" />
											<div className="size-4 rounded-sm bg-sand-deep" />
										</CardHeader>
										<CardContent>
											<div className="mt-10 h-9 w-24 rounded-sm bg-sand-deep" />
										</CardContent>
									</Card>
								);
							})}
						</div>
					) : isClassesError ? (
						<div className="panel bg-background p-6 text-center" role="alert">
							<p className="text-copy text-brown-muted">
								Failed to load classes. Please try again later.
							</p>
							<button
								type="button"
								onClick={() => void refetchClasses()}
								className="mt-4 pressable border-2 border-forest bg-forest text-cream shadow-hard-sm px-4 py-2 text-link font-semibold cursor-pointer">
								Try again
							</button>
						</div>
					) : classes.length === 0 ? (
						<p className="text-copy text-brown-muted">
							No classes are available yet.
						</p>
					) : (
						<div className="mt-8 grid gap-4 md:gap-px max-sm:mt-5 sm:grid-cols-2 lg:grid-cols-3">
							{classes.map((cls) => {
								return (
									<Link
										key={cls.id}
										to={`/classes/${cls.id}/notes`}
										className="group relative transition-colors duration-150 hover:bg-panel-2 has-focus-visible:outline-2 has-focus-visible:-outline-offset-4 has-:focus-visible:outline-fg max-sm:flex-row max-sm:items-center">
										<Card className="bg-cream">
											<CardHeader className="flex items-center justify-between border-b border-border">
												<CardTitle>
													{isJuniorClass(cls.name) ? "junior" : "senior"}
												</CardTitle>
												<CardAction>
													<ArrowDown className="rotate-225" />
												</CardAction>
											</CardHeader>
											<CardContent>
												<p className="text-3xl mt-10 uppercase">{cls.name}</p>
											</CardContent>
										</Card>
									</Link>
								);
							})}
						</div>
					)}
				</div>
			</Section>

			<Section className="bg-forest p-4 py-section">
				<div className="flex flex-wrap items-end justify-between gap-2">
					<h3 className="text-h3-mobile md:text-h3 font-semibold text-cream">
						Lesson Notes
					</h3>
					{!isNotesPending && !isNotesError && normalizedQuery && (
						<span className="meta">
							{filteredNotes.length} of {notes.length} notes match “
							{query.trim()}”
						</span>
					)}
				</div>
				<div className="mt-4">
					{isNotesPending ? (
						<div
							className="mt-8 grid gap-4 md:gap-px max-sm:mt-5 sm:grid-cols-2 lg:grid-cols-3"
							aria-busy="true">
							{Array.from({ length: 6 }).map((_, i) => {
								return <NoteCard key={i} />;
							})}
						</div>
					) : isNotesError ? (
						<div className="panel bg-background p-6 text-center" role="alert">
							<p className="text-copy text-brown-muted">
								Failed to load notes. Please try again later.
							</p>
							<button
								type="button"
								onClick={() => void refetchNotes()}
								className="mt-4 pressable border-2 border-forest bg-forest text-cream shadow-hard-sm px-4 py-2 text-link font-semibold cursor-pointer">
								Try again
							</button>
						</div>
					) : notes.length === 0 ? (
						<div className="panel bg-background">
							<NoNotes
								title="No notes yet"
								description="Lesson notes uploaded by teachers will appear here."
							/>
						</div>
					) : filteredNotes.length === 0 ? (
						<div className="panel bg-background">
							<NoNotes
								title="No matching notes"
								description={`No notes match “${query.trim()}”. Try a different search.`}
							/>
						</div>
					) : (
						<div className="mt-8 grid gap-4 md:gap-px max-sm:mt-5 sm:grid-cols-2 lg:grid-cols-3">
							{filteredNotes.map((note) => {
								return <NoteCard note={note} key={note.id} />;
							})}
						</div>
					)}
				</div>
			</Section>
		</div>
	);
};

export default HomePage;
