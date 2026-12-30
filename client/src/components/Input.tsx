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
			<InputGroup>
				<InputGroupInput placeholder={placeholder} type={type} name={name} />
				<InputGroupAddon>{icon}</InputGroupAddon>
				<InputGroupAddon align="inline-end">{rightIcon}</InputGroupAddon>
			</InputGroup>
		</Field>
	);
};

export default Input;
