import { cn } from "@/lib/utils";

const Badge = ({
	content,
	className,
}: {
	content: string;
	className?: string;
}) => {
	return <span className={cn("eyebrow", className)}>{content}</span>;
};

export default Badge;
