import Badge from "./Badge";
import hero_img from "@/assets/hero_img.png";

const Hero = ({
	title,
	copy,
	badge,
	children,
	isLoading = false,
}: {
	title?: string;
	copy: string;
	badge?: string;
	children?: React.ReactNode;
	isLoading?: boolean;
}) => {
	return (
		<div className="hero bg-primary p-2">
			<div
				className="border border-secondary/40 rounded-sm p-4 md:px-10 md:py-6 grid grid-cols-1 md:grid-cols-2 items-center gap-2"
				aria-busy={isLoading}>
				<div>
					{isLoading ? (
						<div className="animate-pulse">
							<div className="h-4 w-20 rounded bg-background/20" />
							<div className="h-(--text-h1-mobile md:h-(--text-h1) w-2/3 rounded bg-background/20 mt-6 mb-2" />
							<div className="h-(--text-h1-mobile md:h-(--text-h1) w-2/3 rounded bg-background/20 mt-6 mb-4" />
						</div>
					) : (
						<>
							<Badge
								content={badge ?? ""}
								className="text-secondary/60 block"
							/>
							<h1 className="text-h1 text-background text-trim mt-6 mb-4">
								{title}
							</h1>
						</>
					)}
					<p className="text-copy text-background">{copy}</p>
					{children}
				</div>
				<div className="bg-dots">
					<img src={hero_img} alt="" className="max-w-full" />
				</div>
			</div>
		</div>
	);
};

export default Hero;
