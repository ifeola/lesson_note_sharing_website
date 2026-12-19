const Badge = ({
	content,
	className,
}: {
	content: string;
	className?: string;
}) => {
	return (
		<span
			className={`block tracking-wide uppercase text-subtext-mobile md:text-subtext ${className}`}>
			{content}
		</span>
	);
};

export default Badge;
