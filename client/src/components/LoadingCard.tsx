const LoadingCard = () => {
	return (
		<div className="animate-pulse grid-template" aria-busy="true">
			{Array.from({ length: 6 }).map((_, i) => (
				<div key={i} className="panel bg-background p-4">
					<div className="flex items-center justify-between gap-4 mb-4">
						<div className="size-8 rounded-sm bg-muted" />
						<div className="h-5 w-10 rounded-sm bg-muted" />
					</div>

					{/* title */}
					<div className="h-6 w-3/4 rounded bg-muted" />

					{/* description */}
					<div className="my-2 space-y-2">
						<div className="h-4 w-full rounded bg-muted" />
						<div className="h-4 w-2/3 rounded bg-muted" />
					</div>

					{/* meta */}
					<div className="h-3 w-1/2 rounded bg-muted" />

					{/* download button */}
					<div className="mt-3 h-8 w-full rounded-md bg-muted" />
				</div>
			))}
		</div>
	);
};

export default LoadingCard;
