import { ArrowArcRight } from "@phosphor-icons/react/dist/ssr";
import type { ReactNode, ReactSVGElement } from "react";

interface InfoPageProps {
	title: string;
	icon: ReactNode;
	infos: string[];
}

const Differential = ({ icon, infos, title }: InfoPageProps) => {
	return (
		<div className="relative bg-gray-400/60 p-5">
			<div className="-top-2 absolute right-[50%] left-[50%]">{icon}</div>

			<h2>{title}</h2>
			<ul>
				{infos.map((item, i) => (
					<li
						// biome-ignore lint/suspicious/noArrayIndexKey: <explanation>
						key={i}
						className="flex items-center justify-between"
					>
						<ArrowArcRight />
						{item}
					</li>
				))}
			</ul>
		</div>
	);
};

export { Differential };
