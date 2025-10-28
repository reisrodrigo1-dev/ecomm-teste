"use client";
import {
	HoverCard,
	HoverCardContent,
	HoverCardTrigger,
} from "@/components/ui/hover-card";
import { getCourseInfos } from "@/services/service-categories";
import { CaretDownIcon } from "@phosphor-icons/react/dist/ssr";
import { useQuery } from "@tanstack/react-query";
import { memo } from "react";
import { SubCourseMenu } from "./sub-course-menu";

const CourseMenu = memo(() => {
	const data = useQuery({
		queryKey: ["course-info"],
		queryFn: async () => await getCourseInfos(),
		staleTime: Number.POSITIVE_INFINITY,
	});
	return (
		<div className="group">
			<HoverCard
				openDelay={60}
				closeDelay={100}
			>
				<HoverCardTrigger asChild>
					<h2 className="group flex items-center gap-1 font-semibold">
						Cursos <CaretDownIcon weight="bold" />
					</h2>
				</HoverCardTrigger>
				<HoverCardContent
					align="start"
					className="group-[navigation] flex w-full cursor-pointer flex-col whitespace-nowrap text-nowrap"
				>
					<SubCourseMenu
						courses={data.data}
						{...data}
					/>
				</HoverCardContent>
			</HoverCard>
		</div>
	);
});

export { CourseMenu };
