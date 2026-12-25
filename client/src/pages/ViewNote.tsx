import { useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";
import { useParams } from "react-router";
import workerSrc from "pdfjs-dist/build/pdf.worker.min.mjs?url";

pdfjs.GlobalWorkerOptions.workerSrc = workerSrc;

const PdfPreview = () => {
	const { id: noteId } = useParams();

	const [numPages, setNumPages] = useState(0);
	const [page, setPage] = useState(1);
	const width = Math.min(window.innerWidth - 32, 800);

	return (
		<div>
			<Document
				file={`/api/notes/${noteId}/view`}
				onLoadSuccess={({ numPages }) => setNumPages(numPages)}
				loading="Loading preview…"
				error="Could not load this preview.">
				<Page pageNumber={page} width={width} />
			</Document>

			{numPages > 0 && (
				<div style={{ display: "flex", gap: 12, alignItems: "center" }}>
					<button disabled={page <= 1} onClick={() => setPage(page - 1)}>
						Previous
					</button>
					<span>
						Page {page} of {numPages}
					</span>
					<button disabled={page >= numPages} onClick={() => setPage(page + 1)}>
						Next
					</button>
				</div>
			)}
		</div>
	);
};

export default PdfPreview;
