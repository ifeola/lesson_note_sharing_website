import type { ReactNode } from "react";

type RetroProps = {
	children: ReactNode;
	className?: string;
};

const Retro = ({ children, className = "" }: RetroProps) => {
	return <div className={`panel ${className}`}>{children}</div>;
};

export default Retro;
