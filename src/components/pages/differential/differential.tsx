import { cn } from "@/lib/utils";
import {
	ArrowArcRight,
	ArrowCircleRight,
	Star,
} from "@phosphor-icons/react/dist/ssr";
import type { ReactNode, ReactSVGElement } from "react";

type CircleColor =
	| "bg-course-oab-gradient-primary"
	| "bg-course-contests-gradient-primary"
	| "bg-course-pos-gradient-primary"
	| "bg-course-practical-gradient-primary";

interface InfoPageProps {
	title: string;
	infos: string[];
	circleColor?: CircleColor;
}

const Differential = ({
	infos,
	title,
	circleColor = "bg-course-oab-gradient-primary",
}: InfoPageProps) => {
	return (
		<div className="col relative w-full max-w-[413px] items-center gap-4 rounded-lg bg-stone-200 p-5">
			<div
				className={cn(
					"-top-4 absolute flex items-center justify-center rounded-full p-2 text-white",
					circleColor,
				)}
			>
				<Star size={20} />
			</div>

			<h2 className="font-bold text-xl ">{title}</h2>
			<ul className="col ml-10 w-full gap-3">
				{infos.map((item, i) => (
					<li
						// biome-ignore lint/suspicious/noArrayIndexKey: <explanation>
						key={i}
						className="flex items-center gap-5"
					>
						<span>
							<ArrowCircleRight
								size={20}
								weight="fill"
								className="text-neutral-700/75"
							/>
						</span>
						<p>{item}</p>
					</li>
				))}
			</ul>
		</div>
	);
};

export { Differential };
