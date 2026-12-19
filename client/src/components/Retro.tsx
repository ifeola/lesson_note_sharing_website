import type { ReactNode } from "react";

type RetroProps = {
	children: ReactNode;
	className?: string;
};

const Retro = ({ children, className = "" }: RetroProps) => {
	return (
		<div
			className={`relative rounded-md border-2 shadow-black shadow-hard-sm ${className}`}>
			{children}
		</div>
	);
};

export default Retro;
