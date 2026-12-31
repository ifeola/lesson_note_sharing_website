import { ArrowLeft, FileQuestion, House } from "lucide-react";
import { Link, useNavigate } from "react-router";

const NotFound = () => {
	const navigate = useNavigate();

	return (
		<section className="min-h-svh bg-sand bg-dots flex flex-col items-center justify-center text-center px-4 py-24">
			<div className="panel w-full max-w-xl p-6 md:p-10">
				<div className="mx-auto p-5 -rotate-3 mb-8 w-fit border-2 border-forest bg-tan shadow-hard-sm">
					<span className="size-16 bg-cream/80 border border-forest rounded-sm grid place-content-center text-forest">
						<FileQuestion className="size-8" />
					</span>
				</div>

				<p className="eyebrow bg-tan border border-forest rounded-sm px-2 py-0.5 text-forest w-fit mx-auto whitespace-nowrap">
					Error 404
				</p>

				<h1 className="font-heading text-h1 text-balance mt-4 text-forest">
					This page is missing
				</h1>

				<p className="text-copy-mobile md:text-copy mt-3 max-w-md mx-auto text-balance text-brown-muted">
					The link may be broken, or the page may have moved. Your notes are
					still a click away.
				</p>

				<div className="flex flex-col sm:flex-row gap-3 mt-8 justify-center">
					<Link
						to="/"
						className="pressable border-2 border-forest bg-forest text-cream shadow-hard-sm px-5 py-2 flex items-center justify-center gap-2 text-link font-semibold">
						<House className="size-4" /> Go home
					</Link>
					<button
						type="button"
						onClick={() => navigate(-1)}
						className="panel pressable px-5 py-2 flex items-center justify-center gap-2 text-link font-semibold text-forest cursor-pointer">
						<ArrowLeft className="size-4" /> Go back
					</button>
				</div>
			</div>
		</section>
	);
};

export default NotFound;
