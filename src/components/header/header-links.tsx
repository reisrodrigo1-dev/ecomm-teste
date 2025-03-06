import { headerLinks } from "@/constants/header-links-data";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { CoursesMenu } from "../menu/courses-menu";

interface HeaderLinksProps {}

const HeaderLinks = (props: HeaderLinksProps) => {
	return (
		<ul className="flex items-start gap-4 font-medium text-sm">
			<li>
				<CoursesMenu />
			</li>
			{headerLinks.map((item) => (
				<li
					key={item.id}
					className={cn("group col relative", item.bold && "font-black")}
				>
					<Link href={item.link}>{item.text}</Link>
					<span className="absolute bottom-0 h-[1px] w-0 bg-white transition-all duration-200 group-hover:w-full" />
				</li>
			))}
		</ul>
	);
};

export { HeaderLinks, type HeaderLinksProps };
