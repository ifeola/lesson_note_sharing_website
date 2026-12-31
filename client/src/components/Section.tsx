import type { ReactNode } from "react";

const Section = ({
	children,
	className,
}: {
	children?: ReactNode;
	className?: string;
}) => {
	return (
		<section className={`border-b-2 border-b-forest-dark`}>
			<div
				className={`w-full md:w-11/12 mx-auto p-4 py-section border-x-2 border-x-forest-dark ${className}`}>
				{children}
			</div>
		</section>
	);
};

export default Section;
