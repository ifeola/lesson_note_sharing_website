import { FileText } from "lucide-react";

const NoteCard = () => {
	return (
		<div className="panel pressable bg-background transition-all p-4">
			<div className="flex items-center justify-between gap-4 mb-4">
				<span className="size-8 bg-accent/50 border border-brown-muted/50 rounded-sm grid place-content-center">
					<FileText />
				</span>
				<span className="eyebrow bg-accent/50 py-0.5 px-1 border border-brown-muted/50 rounded-sm">
					DOCX
				</span>
			</div>
			<div>
				<h4 className="text-h4-mobile md:text-h4">Fractions and Decimal</h4>
				<p className="text-copy-mobile md:text-copy my-2">
					Learn how to read, compare and convert between fractions and decimals,
					and how to add, subtract, multiply and divide them in everyday
					problems
				</p>
				<span className="meta">Maths · 480 KB</span>
			</div>
		</div>
	);
};

export default NoteCard;
