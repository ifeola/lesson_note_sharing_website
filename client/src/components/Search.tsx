import {
	InputGroup,
	InputGroupAddon,
	InputGroupButton,
	InputGroupInput,
} from "@/components/ui/input-group";
import { cn } from "@/lib/utils";
import { SearchIcon, X } from "lucide-react";
import { useState } from "react";

type SearchProps = {
	value?: string;
	onChange?: (value: string) => void;
	placeholder?: string;
	className?: string;
	disabled?: boolean;
	"aria-label"?: string;
};

const Search = ({
	value,
	onChange,
	placeholder = "Search notes...",
	className,
	disabled = false,
	"aria-label": ariaLabel = "Search notes",
}: SearchProps) => {
	const [internal, setInternal] = useState("");
	const query = value ?? internal;

	const update = (next: string) => {
		if (value === undefined) setInternal(next);
		onChange?.(next);
	};

	return (
		<InputGroup
			className={cn(
				"h-11 md:h-12 rounded-md border-2 border-forest bg-background px-1",
				className,
			)}>
			<InputGroupAddon className="text-forest">
				<SearchIcon />
			</InputGroupAddon>
			<InputGroupInput
				type="search"
				value={query}
				onChange={(e) => update(e.target.value)}
				placeholder={placeholder}
				aria-label={ariaLabel}
				disabled={disabled}
				autoComplete="off"
				className="text-base md:text-lg text-forest [&::-webkit-search-cancel-button]:hidden"
			/>
			{query && !disabled && (
				<InputGroupButton
					type="button"
					size="icon-sm"
					aria-label="Clear search"
					onClick={() => update("")}
					className="mr-1 text-forest hover:bg-forest/10">
					<X className="size-4" />
				</InputGroupButton>
			)}
		</InputGroup>
	);
};

export default Search;
