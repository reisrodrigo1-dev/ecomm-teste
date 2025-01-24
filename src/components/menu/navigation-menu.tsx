import { Button } from "@/components/ui/button";
import {
	HoverCard,
	HoverCardContent,
	HoverCardTrigger,
} from "@/components/ui/hover-card";
import { getCourseInfos, renderChildren } from "@/services/service-categories";
import {
	CaretRight,
	GraduationCap,
	SpinnerGap,
} from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import { Suspense, use } from "react";
import { SubNavMenuChildRender } from "./navigation-menu-render";

const SubNavMenu = () => {
	const courses = getCourseInfos();

	return (
		<div className="group">
			<HoverCard
				openDelay={1}
				closeDelay={100}
			>
				<HoverCardTrigger asChild>
					<Button
						variant={"outline"}
						className="flex w-max items-center rounded-xs border-foreground/25"
					>
						<GraduationCap size={24} />
						<h3>Cursos</h3>
						<CaretRight
							size={18}
							className="transition-transform duration-200 group-hover:rotate-90"
						/>
					</Button>
				</HoverCardTrigger>
				<HoverCardContent
					align="start"
					className="group-[navigation] flex w-full cursor-pointer flex-col whitespace-nowrap text-nowrap"
				>
					<Suspense fallback={<SpinnerGap className="animate-spin" />}>
						<SubNavMenuChildRender />
					</Suspense>
				</HoverCardContent>
			</HoverCard>
		</div>
	);
};

export { SubNavMenu };
