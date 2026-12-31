import { API_URL } from "@/api/api";
import Section from "@/components/Section";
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
		<div className="pt-16 md:pt-20">
			<Section className="bg-forest p-4 py-section">
				<Link
					to="/"
					className="panel pressable px-3 py-2 inline-flex items-center flex-nowrap gap-2 text-link font-semibold text-forest w-fit mb-4">
					<ArrowLeft className="size-4" /> Back to library
				</Link>
				<div className="flex flex-wrap justify-between items-center gap-3">
					<h1 className="text-h3-mobile md:text-h3 font-semibold flex items-center gap-2 text-cream">
						<FileText className="size-5 hidden sm:block" /> Note preview
					</h1>

					{noteId && (
						<a
							href={downloadUrl}
							className="panel pressable px-4 py-2 flex items-center gap-2 text-link font-semibold text-forest">
							<Download className="size-4" /> Download
						</a>
					)}
				</div>
			</Section>

			<Section className="bg-cream/90 backdrop-blur-md p-4 py-section">
				<div
					ref={containerRef}
					className="panel mx-auto max-w-4xl p-2 md:p-4 overflow-hidden">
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
								<div
									className="flex justify-center"
									aria-busy="true"
									aria-label="Loading preview">
									<div
										className="aspect-[8.5/11] max-w-full animate-pulse rounded-sm bg-sand-deep"
										style={{ width }}
									/>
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
							className="panel pressable px-4 py-2 text-link font-semibold text-forest cursor-pointer disabled:cursor-not-allowed disabled:opacity-40">
							Previous
						</button>
						<span className="meta">
							Page {page} of {numPages}
						</span>
						<button
							type="button"
							disabled={page >= numPages}
							onClick={() => setPage((prev) => Math.min(numPages, prev + 1))}
							className="panel pressable px-4 py-2 text-link font-semibold text-forest cursor-pointer disabled:cursor-not-allowed disabled:opacity-40">
							Next
						</button>
					</div>
				)}
			</Section>
		</div>
	);
};

export default PdfPreview;
