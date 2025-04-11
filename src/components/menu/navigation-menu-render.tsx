"use client";
import { getCourseInfos } from "@/services/service-categories";
import { CaretRight, SpinnerGap } from "@phosphor-icons/react/dist/ssr";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { Button } from "../ui/button";
import {
	HoverCard,
	HoverCardContent,
	HoverCardTrigger,
} from "../ui/hover-card";

const SubNavMenuChildRender = () => {
	const {
		data: courses,
		isLoading,
		isError,
		error,
	} = useQuery({
		queryKey: ["course-info"],
		queryFn: async () => {
			return await getCourseInfos();
		},
	});

	return (
		<div>
			{isError && error.message}
			{isLoading && (
				<SpinnerGap
					className="animate-spin"
					size={20}
				/>
			)}
			{courses?.map((item, i) => (
				<div
					className="flex w-full justify-between"
					key={item.id}
				>
					<HoverCard
						openDelay={1}
						closeDelay={0}
					>
						<HoverCardTrigger asChild>
							<Button
								asChild
								variant={"ghost"}
								className="flex w-full items-center justify-between transition-all duration-200"
							>
								<Link
									href={
										i < 6
											? `/cursos/${item.UrlKey}`
											: `/categorias/${item.UrlKey}`
									}
								>
									<h4 className="text-start">{item.text}</h4>
									{item.ChildCategory.length > 0 && <CaretRight />}
								</Link>
							</Button>
						</HoverCardTrigger>
						<HoverCardContent
							side="right"
							sideOffset={18}
							align="start"
							className="flex w-max flex-col justify-center p-0"
						>
							{item.ChildCategory.map((product) => (
								<Button
									variant={"ghost"}
									key={product.id}
									className="rounded-none transition-all duration-200"
									asChild
								>
									<Link href={`/categorias/${product.UrlKey}`}>
										{product.text}
									</Link>
								</Button>
							))}
						</HoverCardContent>
					</HoverCard>
				</div>
			))}
		</div>
	);
};

export { SubNavMenuChildRender };
