import Badge from "./Badge";
import hero_img from "@/assets/hero_img.png";

const Hero = ({
	title,
	copy,
	badge,
	children,
}: {
	title: string;
	copy: string;
	badge: string;
	children?: React.ReactNode;
}) => {
	return (
		<div className="hero bg-primary p-2">
			<div className="border border-secondary/40 rounded-sm p-4 md:px-10 md:py-6 grid grid-cols-1 md:grid-cols-2 items-center gap-2">
				<div>
					<Badge content={badge} className="text-secondary/60" />
					<h1 className="text-h1-mobile md:text-h1 text-background my-2">
						{title}
					</h1>
					<p className="text-copy-mobile md:text-copy text-background">
						{copy}
					</p>
					{children}
				</div>
				<div className="bg-dots">
					<img src={hero_img} alt="hero image" />
				</div>
			</div>
		</div>
	);
};

export default Hero;
