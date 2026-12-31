import {
	BookOpen,
	Library,
	Menu,
	Upload,
	X,
	type LucideIcon,
} from "lucide-react";
import { Link, NavLink } from "react-router";
import { Button } from "./ui/button";
import { useState } from "react";

type NavItem = {
	id: number;
	name: string;
	to: string;
	icon: LucideIcon;
	end?: boolean;
};

const nav_items: NavItem[] = [
	{
		id: 10001,
		name: "Library",
		to: "/",
		icon: Library,
		end: true,
	},
	{
		id: 10002,
		name: "Teacher area",
		to: "/admin/upload",
		icon: Upload,
	},
];

const Navigation = () => {
	const [openNavigation, setOpenNavigation] = useState(false);
	const closeNavigation = () => setOpenNavigation(false);

	return (
		<nav className="flex items-center justify-between" aria-label="Main">
			<Link
				to="/"
				className="flex items-center gap-4"
				onClick={closeNavigation}>
				<div className="size-9 md:size-12 panel text-forest grid place-items-center bg-cream">
					<BookOpen className="size-6" />
				</div>
				<h4 className="text-h4 font-bold text-forest">NoteNest</h4>
			</Link>

			<ul className="hidden md:flex items-center gap-6">
				{nav_items.map((item) => {
					return (
						<li key={item.id}>
							<NavLink
								to={item.to}
								end={item.end}
								className={({ isActive }) =>
									`border-2 border-forest shadow-hard-sm p-2.5 font-sans flex items-center gap-2 transition-colors ${
										isActive
											? "text-cream bg-forest"
											: "text-forest bg-cream hover:bg-forest hover:text-cream"
									}`
								}>
								<item.icon />
								<span className="font-semibold">{item.name}</span>
							</NavLink>
						</li>
					);
				})}
			</ul>

			<ul
				id="mobile-navigation"
				className={`md:hidden absolute top-full left-0 w-full h-[calc(100dvh-4rem)] flex flex-col bg-sand border-t-2 border-forest items-start transition-[opacity,transform,visibility] duration-200 ${
					openNavigation
						? "visible translate-y-0 opacity-100"
						: "invisible -translate-y-2 opacity-0 pointer-events-none"
				}`}>
				{nav_items.map((item) => {
					return (
						<li key={item.id} className="w-full">
							<NavLink
								to={item.to}
								end={item.end}
								onClick={closeNavigation}
								className={({ isActive }) =>
									`border-b border-forest/20 w-full flex items-center gap-2 px-4 py-4 text-left font-sans transition-colors ${
										isActive
											? "text-cream bg-forest"
											: "text-forest hover:bg-forest/10"
									}`
								}>
								<item.icon />
								<span className="text-h4 font-semibold">{item.name}</span>
							</NavLink>
						</li>
					);
				})}
			</ul>

			<Button
				type="button"
				size="icon-lg"
				variant="outline"
				aria-label={openNavigation ? "Close menu" : "Open menu"}
				aria-expanded={openNavigation}
				aria-controls="mobile-navigation"
				className="rounded-none size-9 md:size-12 cursor-pointer md:hidden grid place-items-center border-2 border-forest bg-cream text-forest hover:bg-forest hover:text-cream"
				onClick={() => setOpenNavigation((prevValue) => !prevValue)}>
				{openNavigation ? (
					<X className="size-6" />
				) : (
					<Menu className="size-6" />
				)}
			</Button>
		</nav>
	);
};

export default Navigation;
