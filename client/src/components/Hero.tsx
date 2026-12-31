import Badge from "./Badge";
import hero_img from "@/assets/hero_img.png";

const Hero = ({
	title,
	copy,
	badge,
	children,
	className,
	isLoading = false,
}: {
	title?: string;
	copy: string;
	badge?: string;
	children?: React.ReactNode;
	className?: string;
	isLoading?: boolean;
}) => {
	return (
		<div className={`bg-forest w-full md:w-11/12 mx-auto p-4 ${className}`}>
			<div
				className="grid grid-cols-1 md:grid-cols-2 items-center gap-4 w-full"
				aria-busy={isLoading}>
				<div className="w-4/5">
					{isLoading ? (
						<div className="animate-pulse space-y-4">
							<div className="h-4 w-20 rounded bg-cream/20" />
							<div className="h-10 md:h-12 lg:h-16 w-2/3 rounded bg-cream/20" />
							<div className="h-10 md:h-12 lg:h-16 w-1/2 rounded bg-cream/20" />
						</div>
					) : (
						<>
							{badge && <Badge content={badge} className="block text-gold" />}
							<h1 className="text-4xl tracking-tighter text-balance max-lg:font-medium max-sm:px-4 sm:text-5xl lg:text-6xl xl:text-8xl leading-[1.03] text-cream text-trim mt-6 mb-4">
								{title}
							</h1>
						</>
					)}
					{copy && <p className="text-copy text-cream/85">{copy}</p>}
					{children}
				</div>
				<div className="">
					<img src={hero_img} alt="" className="max-w-full mx-auto" />
				</div>
			</div>
		</div>
	);
};

export default Hero;
