import {
	InputGroup,
	InputGroupAddon,
	InputGroupInput,
} from "@/components/ui/input-group";
import {
	Card,
	CardAction,
	CardContent,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { ArrowDown, SearchIcon } from "lucide-react";
import { Link } from "react-router";
import Badge from "@/components/Badge";
import hero_img from "@/assets/hero_img.png";
import NoteCard from "@/components/NoteCard";
import api from "@/api/api";
import apiPaths from "@/api/apiPaths";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import type { AxiosError } from "axios";
import type { note } from "@/types/types";
import LoadingCard from "@/components/LoadingCard";
// import { Button } from "@/components/ui/button";

const HomePage = () => {
	// const classes = [
	// 	{
	// 		id: 20001,
	// 		name: "JSS 1",
	// 		type: "junior",
	// 		to: "/jss1",
	// 	},
	// 	{
	// 		id: 20002,
	// 		name: "JSS 2",
	// 		type: "junior",
	// 		to: "/jss2",
	// 	},
	// 	{
	// 		id: 20003,
	// 		name: "JSS 3",
	// 		type: "junior",
	// 		to: "/jss3",
	// 	},
	// 	{
	// 		id: 20004,
	// 		name: "SSS 1",
	// 		type: "senior",
	// 		to: "/sss1",
	// 	},
	// 	{
	// 		id: 20006,
	// 		name: "SSS 2",
	// 		type: "senior",
	// 		to: "/sss2",
	// 	},
	// 	{
	// 		id: 20006,
	// 		name: "SSS 3",
	// 		type: "senior",
	// 		to: "/sss3",
	// 	},
	// ];

	const getClasses = async () => {
		const classes = await api.get(apiPaths.classes.GET_CLASSES);
		return classes.data;
	};

	const {
		data: classesData,
		isPending: isClassesPending,
		isError: isClassesError,
		error: classesError,
		// refetch: refetchFilters,
	} = useQuery({
		queryKey: ["classes"],
		queryFn: getClasses,
		staleTime: 1000 * 60 * 5,
		placeholderData: keepPreviousData,
	});

	const {
		data: notes,
		isPending: isNotesPending,
		isError: isNotesError,
		error: notesError,
	} = useQuery({
		queryKey: ["notes"],
		queryFn: async () => {
			const notes = await api.get(apiPaths.notes.GET_NOTES());
			return notes?.data;
		},
		placeholderData: keepPreviousData,
	});

	if (isClassesError) {
		const status = (classesError as AxiosError)?.response?.status;
		const message =
			status === 404
				? "No classes were found"
				: "Failed to load classes. Please try again later.";
		return (
			<div className="flex w-full flex-col items-center justify-center gap-3 py-20 animate-in fade-in-0 duration-500 fill-mode-both">
				<p className="text-sm text-muted-foreground">{message}</p>
			</div>
		);
	}
	return (
		<div className="pt-24 md:pt-32">
			<section>
				<div className="hero bg-primary p-2">
					<div className="border border-secondary/40 rounded-sm p-4 md:px-10 md:py-6 grid grid-cols-1 md:grid-cols-2 items-center gap-2">
						<div className="">
							<div>
								<Badge
									content={"lesson library"}
									className="text-secondary/60"
								/>
								<h1 className="text-h1-mobile md:text-h1 text-background my-2">
									Student Notes Hub
								</h1>
								<p className="text-copy-mobile md:text-copy text-background">
									Free lesson notes. Pick your class and download.
								</p>
							</div>
							<InputGroup className="mt-3 bg-background">
								<InputGroupInput placeholder="Search..." className="text-xl" />
								<InputGroupAddon>
									<SearchIcon />
								</InputGroupAddon>
							</InputGroup>
						</div>
						<div className="bg-dots">
							<img src={hero_img} alt="hero image" />
						</div>
					</div>
				</div>
			</section>

			<section className="mt-section">
				<div>
					<h3 className="text-h3-mobile md:text-h3 font-semibold">
						Browse by class
					</h3>
					<div className="mt-4">
						{isClassesPending ? (
							<div className="grid-template">
								{Array.from({ length: 6 }).map((_) => {
									return (
										<div
											className="animate-pulse grid-template"
											aria-busy="true">
											{Array.from({ length: 6 }).map((_, i) => (
												<div key={i} className="panel">
													<Card>
														<CardHeader className="flex items-center justify-between border-b border-border">
															<div className="h-4 w-16 rounded bg-muted" />
															<div className="size-6 rounded bg-muted" />
														</CardHeader>
														<CardContent>
															<div className="mt-10 h-9 w-24 rounded bg-muted" />
														</CardContent>
													</Card>
												</div>
											))}
										</div>
									);
								})}
							</div>
						) : (
							<div className="grid-template">
								{classesData.classes.map(
									(cls: { id: string; name: string; sort: number }) => {
										return (
											<Link
												key={cls.id}
												to={"/"}
												className="panel pressable transition-all">
												<Card>
													<CardHeader className="flex items-center justify-between border-b border-border">
														<CardTitle>
															{cls.name.includes("jss") ? "junior" : "senior"}
														</CardTitle>
														<CardAction>
															<ArrowDown className="rotate-225" />
														</CardAction>
													</CardHeader>
													<CardContent>
														<p className="text-3xl mt-10 uppercase">
															{" "}
															{cls.name}
														</p>
													</CardContent>
												</Card>
											</Link>
										);
									},
								)}
							</div>
						)}
					</div>
				</div>
			</section>

			<section className="my-section">
				<div>
					<h3 className="text-h3-mobile md:text-h3 font-semibold">
						Lesson Notes
					</h3>
					<div className="mt-4">
						{isNotesPending ? (
							<div className="grid-template">
								{Array.from({ length: 6 }).map((_) => {
									return <LoadingCard />;
								})}
							</div>
						) : (
							<div className="grid-template">
								{notes.notes.map((note: note) => {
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
