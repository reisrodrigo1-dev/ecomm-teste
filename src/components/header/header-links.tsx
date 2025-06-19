import { headerLinks } from "@/constants/header-links-data";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { CoursesMenu } from "../menu/courses-menu";

const HeaderLinks = () => {
	return (
		<ul className=" flex w-[500px] items-start gap-4 text-nowrap font-medium text-sm transition-all duration-400 peer-focus-within:pointer-events-none peer-focus-within:w-0 peer-focus-within:opacity-0">
			<li>
				<CoursesMenu />
			</li>
			{headerLinks.map((item) => (
				<li
					key={item.id}
					className={cn("group col relative", item.bold && "font-black")}
				>
					<Link
						href={item.link}
						target={item.target}
						prefetch
					>
						{item.text}
					</Link>
					<span className="absolute bottom-0 h-[1px] w-0 bg-white transition-all duration-400 group-hover:w-full" />
				</li>
			))}
		</ul>
	);
};

export { HeaderLinks };
