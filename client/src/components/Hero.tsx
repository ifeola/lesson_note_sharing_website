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
		<div className="hero bg-forest p-2 text-cream">
			<div
				className="border border-cream/30 rounded-sm p-4 md:px-10 md:py-6 grid grid-cols-1 md:grid-cols-2 items-center gap-4"
				aria-busy={isLoading}>
				<div>
					{isLoading ? (
						<div className="animate-pulse space-y-4">
							<div className="h-4 w-20 rounded bg-cream/20" />
							<div className="h-10 md:h-12 lg:h-16 w-2/3 rounded bg-cream/20" />
							<div className="h-10 md:h-12 lg:h-16 w-1/2 rounded bg-cream/20" />
						</div>
					) : (
						<>
							{badge && <Badge content={badge} className="block text-gold" />}
							<h1 className="text-[clamp(2.5rem,5vw,4.625rem)] leading-[1.03] text-cream text-trim mt-6 mb-4">
								{title}
							</h1>
						</>
					)}
					{copy && <p className="text-copy text-cream/85">{copy}</p>}
					{children}
				</div>
				<div className="bg-dots">
					<img src={hero_img} alt="" className="max-w-full mx-auto" />
				</div>
			</div>
		</div>
	);
};

export default Hero;
