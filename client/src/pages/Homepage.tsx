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
		<div className="pt-24 md:pt-32">
			<section>
				<Hero
					copy="Free lesson notes. Pick your class and download"
					title="Student Notes Hub"
					badge="lesson library">
					<Search
						value={query}
						onChange={setQuery}
						placeholder="Search by title, subject or class..."
						aria-label="Search lesson notes"
						className="mt-6 text-forest"
					/>
				</Hero>
			</section>

			<section className="mt-section">
				<div>
					<h3 className="text-h3-mobile md:text-h3 font-semibold">
						Browse by class
					</h3>
					<div className="mt-4">
						{isClassesPending ? (
							<div className="grid-template" aria-busy="true">
								{Array.from({ length: 6 }).map((_, i) => {
									return (
										<div
											className="panel animate-pulse bg-background p-4"
											key={i}
											aria-hidden="true">
											<div className="flex items-center justify-between border-b-2 border-forest/15 pb-3">
												<div className="h-5 w-16 rounded-sm bg-sand-deep" />
												<div className="size-5 rounded-sm bg-sand-deep" />
											</div>
											<div className="mt-8 mb-2 h-9 w-24 rounded-sm bg-sand-deep" />
										</div>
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
									className="mt-4 panel bg-forest text-cream px-4 py-2 text-link font-semibold cursor-pointer">
									Try again
								</button>
							</div>
						) : classes.length === 0 ? (
							<p className="text-copy text-brown-muted">
								No classes are available yet.
							</p>
						) : (
							<div className="grid-template">
								{classes.map((cls) => {
									return (
										<Link
											key={cls.id}
											to={`/classes/${cls.id}/notes`}
											className="panel pressable bg-background transition-all">
											<Card>
												<CardHeader className="flex items-center justify-between border-b border-border">
													<CardTitle>
														{isJuniorClass(cls.name) ? "junior" : "senior"}
													</CardTitle>
													<CardAction>
														<ArrowDown className="rotate-[225deg]" />
													</CardAction>
												</CardHeader>
												<CardContent>
													<p className="text-3xl mt-10 uppercase">
														{cls.name}
													</p>
												</CardContent>
											</Card>
										</Link>
									);
								})}
							</div>
						)}
					</div>
				</div>
			</section>

			<section className="my-section">
				<div>
					<div className="flex flex-wrap items-end justify-between gap-2">
						<h3 className="text-h3-mobile md:text-h3 font-semibold">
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
							<div className="grid-template" aria-busy="true">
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
									className="mt-4 panel bg-forest text-cream px-4 py-2 text-link font-semibold cursor-pointer">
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
							<div className="grid-template">
								{filteredNotes.map((note) => {
									return <NoteCard note={note} key={note.id} />;
								})}
							</div>
						)}
					</div>
				</div>
			</section>
		</div>
	);
};

export default HomePage;
