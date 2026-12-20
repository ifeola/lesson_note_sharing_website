import { BookOpen } from "lucide-react";
import { Link } from "react-router";

const Footer = () => {
	return (
		<footer className="bg-forest w-full">
			<div className="flex items-center justify-between md:w-11/12 w-full px-4 md:px-0 py-4 mx-auto">
				<Link to="/" className="flex items-center gap-2 text-background">
					<BookOpen className="size-6" />
					<h4 className="text-h4-mobile md:text-h4 font-bold">
						Lesson Library
					</h4>
				</Link>

				<p className="text-copy-mobile md:text-cop text-background/60">
					Student resources
				</p>
			</div>
		</footer>
	);
};

export default Footer;
