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

const HomePage = () => {
	const classes = [
		{
			id: 20001,
			name: "JSS 1",
			type: "junior",
			to: "/jss1",
		},
		{
			id: 20002,
			name: "JSS 2",
			type: "junior",
			to: "/jss2",
		},
		{
			id: 20003,
			name: "JSS 3",
			type: "junior",
			to: "/jss3",
		},
		{
			id: 20004,
			name: "SSS 1",
			type: "senior",
			to: "/sss1",
		},
		{
			id: 20006,
			name: "SSS 2",
			type: "senior",
			to: "/sss2",
		},
		{
			id: 20006,
			name: "SSS 3",
			type: "senior",
			to: "/sss3",
		},
	];

	return (
		<div className="pt-24">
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
					<div className="grid gap-4 grid-cols-1 md:grid-cols-3 mt-4">
						{classes.map((cls) => {
							return (
								<Link
									key={cls.id}
									to={cls.to}
									className="panel pressable transition-all">
									<Card>
										<CardHeader className="flex items-center justify-between border-b border-border">
											<CardTitle>{cls.type}</CardTitle>
											<CardAction>
												<ArrowDown className="rotate-225" />
											</CardAction>
										</CardHeader>
										<CardContent>
											<p className="text-3xl mt-10"> {cls.name}</p>
										</CardContent>
									</Card>
								</Link>
							);
						})}
					</div>
				</div>
			</section>

			<section className="my-section">
				<div>
					<h3 className="text-h3-mobile md:text-h3 font-semibold">
						Lesson Notes
					</h3>

					<div className="grid gap-4 grid-cols-1 md:grid-cols-3 mt-4">
						{Array.from({ length: 9 }, () => {}).map((_) => {
							return (
								<Link to={"/"} className="">
									<NoteCard />
								</Link>
							);
						})}
					</div>
				</div>
			</section>
		</div>
	);
};

export default HomePage;
