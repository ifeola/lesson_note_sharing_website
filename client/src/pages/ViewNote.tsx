import { API_URL } from "@/api/api";
import { ArrowLeft, Download, FileText } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";
import { Link, useParams } from "react-router";
import workerSrc from "pdfjs-dist/build/pdf.worker.min.mjs?url";

pdfjs.GlobalWorkerOptions.workerSrc = workerSrc;

const MAX_PAGE_WIDTH = 800;

const PdfPreview = () => {
	const { id: noteId } = useParams();
	const containerRef = useRef<HTMLDivElement>(null);

	const [numPages, setNumPages] = useState(0);
	const [page, setPage] = useState(1);
	const [width, setWidth] = useState(() =>
		Math.min(
			typeof window === "undefined" ? MAX_PAGE_WIDTH : window.innerWidth - 64,
			MAX_PAGE_WIDTH,
		),
	);

	useEffect(() => {
		const el = containerRef.current;
		if (!el) return;

		const update = () => {
			const available = el.clientWidth - 32;
			setWidth(Math.max(160, Math.min(available, MAX_PAGE_WIDTH)));
		};

		update();
		const observer = new ResizeObserver(update);
		observer.observe(el);
		window.addEventListener("resize", update);

		return () => {
			observer.disconnect();
			window.removeEventListener("resize", update);
		};
	}, [noteId]);

	const fileUrl = noteId ? `${API_URL}/notes/${noteId}/view` : "";
	const downloadUrl = noteId ? `${API_URL}/notes/${noteId}/download` : "";

	return (
		<section className="pt-24 md:pt-32 pb-section">
			<div className="flex flex-wrap items-center justify-between gap-3 mb-4">
				<div className="flex items-center gap-3">
					<Link
						to="/"
						className="panel bg-background px-3 py-2 flex items-center gap-2 text-link font-semibold text-forest transition-colors hover:bg-forest hover:text-cream">
						<ArrowLeft className="size-4" /> Back to library
					</Link>
					<h1 className="text-h3-mobile md:text-h3 font-semibold flex items-center gap-2">
						<FileText className="size-5 hidden sm:block" /> Note preview
					</h1>
				</div>

				{noteId && (
					<a
						href={downloadUrl}
						className="panel pressable bg-forest text-cream px-4 py-2 flex items-center gap-2 text-link font-semibold">
						<Download className="size-4" /> Download
					</a>
				)}
			</div>

			<div
				ref={containerRef}
				className="panel bg-background p-2 md:p-4 overflow-hidden">
				{!noteId ? (
					<p className="py-16 text-center text-copy text-brown-muted">
						No note was selected.
					</p>
				) : (
					<Document
						key={noteId}
						file={fileUrl}
						suspense={false}
						onLoadSuccess={({ numPages: total }) => {
							setNumPages(total);
							setPage(1);
						}}
						onLoadError={() => {
							setNumPages(0);
							setPage(1);
						}}
						loading={
							<div className="py-16 text-center text-copy text-brown-muted animate-pulse">
								Loading preview…
							</div>
						}
						error={
							<div className="py-16 text-center text-copy text-brown-muted">
								Could not load this preview. Only PDF notes can be previewed
								here — try downloading the note instead.
							</div>
						}>
						<div className="flex justify-center overflow-x-auto">
							<Page pageNumber={page} width={width} />
						</div>
					</Document>
				)}
			</div>

			{numPages > 0 && (
				<div className="mt-4 flex items-center justify-center gap-4">
					<button
						type="button"
						disabled={page <= 1}
						onClick={() => setPage((prev) => Math.max(1, prev - 1))}
						className="panel bg-background px-4 py-2 text-link font-semibold cursor-pointer transition-colors enabled:hover:bg-forest enabled:hover:text-cream disabled:cursor-not-allowed disabled:opacity-40">
						Previous
					</button>
					<span className="meta">
						Page {page} of {numPages}
					</span>
					<button
						type="button"
						disabled={page >= numPages}
						onClick={() => setPage((prev) => Math.min(numPages, prev + 1))}
						className="panel bg-background px-4 py-2 text-link font-semibold cursor-pointer transition-colors enabled:hover:bg-forest enabled:hover:text-cream disabled:cursor-not-allowed disabled:opacity-40">
						Next
					</button>
				</div>
			)}
		</section>
	);
};

export default PdfPreview;
