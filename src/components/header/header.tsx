'use client'
import { useWindowSize } from "@/hooks/window-size";
import { Nav } from "../nav/nav";
import { NavMobile } from "../nav/nav-mobile";
import { SubNav } from "../nav/sub-nav";

const Header = () => {
	const { width } = useWindowSize()

	const isMobile = width && width <= 765

	if (!isMobile)
		return (
			<header className="sticky top-0 z-20 flex h-[138px] justify-center border-gray-400/15 border-b-[1px] bg-background transition-all duration-500 ease-in-out hover:shadow-md">
				<div className="contain w-full flex-col justify-center gap-3">
					<Nav />
					<SubNav />
				</div>
			</header>
		);

	return (

		<div>
			<NavMobile />
		</div>

	)
};

export { Header };
