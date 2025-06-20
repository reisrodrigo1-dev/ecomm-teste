import { headerLinks } from "@/constants/header-links-data";
import { cn } from "@/lib/utils";
import { CoursesMenu } from "../menu/courses-menu";
import { ActiveLink } from "@/components/special/active-link";

const NavLinks = () => {
	return (
		<ul className="flex w-[500px] items-start gap-4 text-nowrap font-medium text-sm transition-all duration-400 peer-focus-within:pointer-events-none peer-focus-within:w-0 peer-focus-within:opacity-0">
			<li>
				<CoursesMenu />
			</li>
			{headerLinks.map((item) => (
				<li key={item.id}>
					<ActiveLink
						className={cn(item.bold && "font-black")}
						hasUnderline
						href={item.link}
						prefetch
						target={item.target}
					>
						{item.text}
					</ActiveLink>
				</li>
			))}
		</ul>
	);
};

export { NavLinks };
