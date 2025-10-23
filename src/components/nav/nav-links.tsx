import { ActiveLink } from "@/components/special/active-link";
import { EventButton } from "@/components/special/event-button";
import { headerLinks } from "@/constants/header-links-data";
import { cn } from "@/lib/utils";
import { CourseMenu } from "../course-menu/course-menu";

const NavLinks = async () => {
	return (
		<ul className="flex w-[500px] items-center gap-4 text-nowrap font-medium text-sm transition-all duration-400 peer-focus-within:pointer-events-none peer-focus-within:w-0 peer-focus-within:opacity-0">
			<EventButton />
			<CourseMenu />
			{headerLinks.map(
				(item) =>
					!item.isDeactive && (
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
					),
			)}
		</ul>
	);
};

export { NavLinks };
