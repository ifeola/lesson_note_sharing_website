import { BookOpen, Library, Menu, Upload, type LucideIcon } from "lucide-react";
import { Link, NavLink } from "react-router";
import { Button } from "./ui/button";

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
				<div
					className={
						"size-9 md:size-12 panel text-primary grid place-items-center bg-secondary"
					}>
					<BookOpen className="size-6" />
				</div>
				<h4 className="text-h4-mobile md:text-h4 font-bold">Lesson Library</h4>
			</Link>
			<ul className="hidden md:flex items-center gap-6">
				{nav_items.map((item) => {
					return (
						<NavLink
							key={item.id}
							to={item.to}
							className={({ isActive }) =>
								`panel hover:pressable hover:panel hover:bg-primary hover:text-secondary transition-all p-2.5 text-link font-sans ${isActive ? "text-secondary bg-primary" : "text-primary bg-background"}`
							}>
							<li className="flex items-center gap-2">
								<span>
									<item.icon />
								</span>
								<h4 className="text-link font-semibold">{item.name}</h4>
							</li>
						</NavLink>
					);
				})}
			</ul>
			<Button
				size={"icon-lg"}
				variant={"outline"}
				className="rounded-sm size-9 md:size-12 cursor-pointer md:hidden grid place-items-center">
				<Menu className="size-6" />
			</Button>
		</nav>
	);
};

export default Navigation;
