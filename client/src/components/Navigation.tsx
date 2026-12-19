import { BookOpen, Library, Menu, Upload, type LucideIcon } from "lucide-react";
import { Link, NavLink } from "react-router";
import { Button } from "./ui/button";
import Retro from "./Retro";

const Navigation = () => {
	const nav_items: {
		id: number;
		name: string;
		to: string;
		icon: LucideIcon;
	}[] = [
		{
			id: 10001,
			name: "Library",
			to: "library",
			icon: Library,
		},
		{
			id: 10002,
			name: "Teacher area",
			to: "teacher_area",
			icon: Upload,
		},
	];
	return (
		<nav className="flex items-center justify-between">
			<Link to="/" className="flex items-center gap-2">
				<Retro
					className={
						"size-12 bg-primary text-primary grid place-items-center border-primary bg-secondary"
					}>
					<BookOpen className="size-8" />
				</Retro>
				<h3 className="font-bold">Lesson Library</h3>
			</Link>
			<ul className="hidden md:flex items-center gap-6">
				{nav_items.map((item) => {
					return (
						<NavLink key={item.id} to={item.to}>
							<li className="flex items-center gap-2">
								<span>
									<item.icon />
								</span>
								<h4>{item.name}</h4>
							</li>
						</NavLink>
					);
				})}
			</ul>
			<Button
				variant={"outline"}
				className="rounded-sm size-14 cursor-pointer md:hidden">
				<Menu className="size-8" />
			</Button>
		</nav>
	);
};

export default Navigation;
