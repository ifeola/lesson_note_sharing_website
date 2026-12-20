const Badge = ({
	content,
	className,
}: {
	content: string;
	className?: string;
}) => {
	return <span className={`eyebrow ${className}`}>{content}</span>;
};

export default Badge;
