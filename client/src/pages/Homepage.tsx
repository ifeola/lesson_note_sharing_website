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
import Retro from "@/components/Retro";
import Badge from "@/components/Badge";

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
		<div>
			<section className="pt-28">
				<Retro className="border-primary bg-primary p-2">
					<div className="border border-secondary/40 rounded-sm px-10 py-6">
						<div className="">
							<Badge content={"lesson library"} className="text-secondary/60" />
							<h1 className="text-h1-mobile md:text-h1 text-background">
								Student Notes Hub
							</h1>
							<p className="text-copy-mobile md:text-copy text-background">
								Free lesson notes. Pick your class and download.
							</p>
						</div>

						<InputGroup className="mt-8 bg-background">
							<InputGroupInput placeholder="Search..." className="text-4xl" />
							<InputGroupAddon>
								<SearchIcon className="size-6" />
							</InputGroupAddon>
						</InputGroup>
					</div>
				</Retro>

				<section>
					<div>
						<h3 className="text-h3-mobile font-semibold">Browse by class</h3>
						<div className="grid gap-4 grid-cols-1 md:grid-cols-3 mt-4">
							{classes.map((cls) => {
								return (
									<Link key={cls.id} to={cls.to}>
										<Card className="retro retro-art">
											<CardHeader className="flex items-center justify-between">
												<CardTitle className="uppercase">{cls.type}</CardTitle>
												<CardAction>
													<ArrowDown />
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
			</section>
		</div>
	);
};

export default HomePage;
