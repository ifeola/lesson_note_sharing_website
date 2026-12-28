const LoadingCard = () => {
	return (
		<div
			className="panel bg-background p-4 animate-pulse"
			aria-busy="true"
			aria-label="Loading note">
			<div className="flex items-center justify-between gap-4 mb-4">
				<div className="size-8 rounded-sm bg-sand-deep" />
				<div className="h-5 w-10 rounded-sm bg-sand-deep" />
			</div>

			{/* title */}
			<div className="h-6 w-3/4 rounded bg-sand-deep" />

			{/* description */}
			<div className="my-2 space-y-2">
				<div className="h-4 w-full rounded bg-sand-deep" />
				<div className="h-4 w-2/3 rounded bg-sand-deep" />
			</div>

			{/* meta */}
			<div className="h-3 w-1/2 rounded bg-sand-deep" />

			{/* download button */}
			<div className="mt-3 h-8 w-full rounded-sm bg-sand-deep" />
		</div>
	);
};

export default LoadingCard;
