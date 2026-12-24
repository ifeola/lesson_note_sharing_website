import { ArrowLeft, FileQuestion, House } from "lucide-react";
import { Link, useNavigate } from "react-router";

const NotFound = () => {
	const navigate = useNavigate();

	return (
		<section className="min-h-svh flex flex-col items-center justify-center text-center px-4 py-24">
			<div className="panel bg-background p-6 -rotate-3 mb-8">
				<span className="size-16 bg-accent/50 border border-brown-muted/50 rounded-sm grid place-content-center">
					<FileQuestion className="size-8" />
				</span>
			</div>

			<p className="eyebrow bg-tan border border-forest rounded-sm px-2 py-0.5">
				Error 404
			</p>

			<h1 className="font-heading text-h1 text-balance mt-4">
				This page is missing
			</h1>

			<p className="text-copy-mobile md:text-copy mt-3 max-w-md text-balance">
				The link may be broken, or the page may have moved. Your notes are still
				a click away.
			</p>

			<div className="flex flex-col sm:flex-row gap-3 mt-8 w-full sm:w-auto">
				<Link
					to="/"
					className="panel pressable bg-forest text-background px-5 py-2 flex items-center justify-center gap-2">
					<House className="size-4" /> Go home
				</Link>
				<button
					type="button"
					onClick={() => navigate(-1)}
					className="panel pressable bg-background px-5 py-2 flex items-center justify-center gap-2 cursor-pointer">
					<ArrowLeft className="size-4" /> Go back
				</button>
			</div>
		</section>
	);
};

export default NotFound;
