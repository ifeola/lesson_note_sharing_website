import { FileSearch } from "lucide-react";

const NoNotes = () => {
	return (
		<div className="flex flex-col items-center text-center px-4 py-12">
			<span className="size-12 bg-accent/50 border border-brown-muted/50 rounded-sm grid place-content-center">
				<FileSearch />
			</span>
			<h4 className="text-h4-mobile md:text-h4 mt-4">No notes found</h4>
			<p className="text-copy-mobile md:text-copy mt-2 max-w-sm">
				There are no notes for this class yet. Please check back later.
			</p>
		</div>
	);
};

export default NoNotes;
