import { FileSearch } from "lucide-react";

const NoNotes = ({
	title = "No notes found",
	description = "There are no notes for this class yet. Please check back later.",
}: {
	title?: string;
	description?: string;
}) => {
	return (
		<div className="flex flex-col items-center text-center px-4 py-12">
			<span className="size-12 bg-tan border border-forest rounded-sm grid place-content-center text-forest">
				<FileSearch />
			</span>
			<h4 className="text-h4-mobile md:text-h4 mt-4 text-forest">{title}</h4>
			<p className="text-copy-mobile md:text-copy mt-2 max-w-sm text-brown-muted">
				{description}
			</p>
		</div>
	);
};

export default NoNotes;
