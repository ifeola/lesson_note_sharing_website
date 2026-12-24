import {
	InputGroup,
	InputGroupAddon,
	InputGroupInput,
} from "@/components/ui/input-group";
import { SearchIcon } from "lucide-react";

const Search = ({ className }: { className: string }) => {
	return (
		<InputGroup className={`bg-background ${className}`}>
			<InputGroupInput placeholder="Search notes..." className="text-xl" />
			<InputGroupAddon>
				<SearchIcon />
			</InputGroupAddon>
		</InputGroup>
	);
};

export default Search;
