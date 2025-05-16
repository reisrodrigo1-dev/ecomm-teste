import {
	HoverCard,
	HoverCardContent,
	HoverCardTrigger,
} from "@/components/ui/hover-card";
import { CaretDown, CaretRight } from "@phosphor-icons/react/dist/ssr";
import { memo } from "react";
import { SubNavMenuChildRender } from "./navigation-menu-render";

const CoursesMenu = memo(() => {
	return (
		<div className="group">
			<HoverCard
				openDelay={60}
				closeDelay={100}
			>
				<HoverCardTrigger asChild>
					<h2 className="group flex items-center gap-1 font-semibold">
						Cursos <CaretDown weight="bold" />
					</h2>
				</HoverCardTrigger>
				<HoverCardContent
					align="start"
					className="group-[navigation] flex w-full cursor-pointer flex-col whitespace-nowrap text-nowrap"
				>
					<SubNavMenuChildRender />
				</HoverCardContent>
			</HoverCard>
		</div>
	);
});

export { CoursesMenu };
