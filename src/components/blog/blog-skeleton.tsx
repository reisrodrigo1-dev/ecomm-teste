import { Skeleton } from "../ui/skeleton";

interface BlogSkeletonProps {}

const BlogSkeleton = () => {
	return (
		<div className="flex size-full h-[520px] gap-10 overflow-hidden">
			<div className="col h-full w-full max-w-[600px] items-center gap-5">
				<Skeleton className="h-[200px] w-full" />
				<Skeleton className="h-[40px] w-full" />
				<div className="col h-full max-h-[240px] w-full justify-between">
					{Array.from({ length: 7 }).map((_, i) => (
						<Skeleton
							// biome-ignore lint/suspicious/noArrayIndexKey: <explanation>
							key={i}
							className="h-[25px] w-full rounded-full"
						/>
					))}
				</div>
			</div>
			<div className="col h-full w-full max-w-[710px] items-center justify-between">
				<div className="flex h-max w-full gap-5">
					<Skeleton className="h-[240px] w-full" />
					<div className="col w-full justify-between gap-3">
						<Skeleton className="h-[50px] w-full" />
						<div className="col w-full gap-2">
							{Array.from({ length: 6 }).map((_, i) => (
								<Skeleton
									// biome-ignore lint/suspicious/noArrayIndexKey: <explanation>
									key={i}
									className="h-[20px] w-full"
								/>
							))}
						</div>
					</div>
				</div>
				<div className="flex h-max w-full gap-5">
					<Skeleton className="h-[240px] w-full" />
					<div className="col w-full justify-between gap-3">
						<Skeleton className="h-[50px] w-full" />
						<div className="col w-full gap-2">
							{Array.from({ length: 6 }).map((_, i) => (
								<Skeleton
									// biome-ignore lint/suspicious/noArrayIndexKey: <explanation>
									key={i}
									className="h-[20px] w-full"
								/>
							))}
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export { BlogSkeleton, type BlogSkeletonProps };
