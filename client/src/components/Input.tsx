import {
	InputGroup,
	InputGroupAddon,
	InputGroupInput,
} from "@/components/ui/input-group";
import { Field } from "./ui/field";

const Input = ({
	icon,
	placeholder,
	children,
	type,
	name,
	rightIcon,
}: {
	icon: React.ReactNode;
	placeholder: string;
	type: string;
	name: string;
	children?: React.ReactNode;
	rightIcon?: React.ReactNode;
}) => {
	return (
		<Field className="max-w-full">
			{children}
			<InputGroup className="h-11 md:h-12 rounded-md border-2 border-forest bg-background px-1">
				<InputGroupInput placeholder={placeholder} type={type} name={name} />
				<InputGroupAddon className="text-forest">{icon}</InputGroupAddon>
				<InputGroupAddon align="inline-end" className="text-brown-muted">
					{rightIcon}
				</InputGroupAddon>
			</InputGroup>
		</Field>
	);
};

export default Input;
