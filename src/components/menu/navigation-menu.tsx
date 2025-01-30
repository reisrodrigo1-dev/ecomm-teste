import {
	HoverCard,
	HoverCardContent,
	HoverCardTrigger,
} from "@/components/ui/hover-card";
import {
	CaretRight,
	GraduationCap,
	SpinnerGap,
} from "@phosphor-icons/react/dist/ssr";
import { Suspense } from "react";
import { SubNavMenuChildRender } from "./navigation-menu-render";

const SubNavMenu = () => {
	return (
		<div className="group">
			<HoverCard
				openDelay={60}
				closeDelay={100}
			>
				<HoverCardTrigger asChild>
					<div className="btn-outline border-foreground/25">
						<GraduationCap size={24} />
						<h3>Cursos</h3>
						<CaretRight
							size={18}
							className="transition-transform duration-200 group-hover:rotate-90"
						/>
					</div>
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
