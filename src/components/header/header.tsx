
import { useWindowSize } from "@/hooks/window-size";
import { headers } from "next/headers";
import { Nav } from "../nav/nav";
import { NavMobile } from "../nav/nav-mobile";
import { SubNav } from "../nav/sub-nav";

const Header = async () => {
	const header = await headers()
	const userAgent = header.get('user-agent')
	const isMobile = userAgent?.match(/Android|BlackBerry|iPhone|iPad|iPod|Opera Mini|IEMobile|WPDesktop/i)

	if (isMobile) {
		return <header className="sticky top-0 z-20 flex bg-background px-6 py-2 shadow-md transition-colors duration-300" >
			<NavMobile />
		</header >
	}

	return (
		<header className="sticky top-0 z-20 flex h-[138px] justify-center border-gray-400/15 border-b-[1px] bg-background transition-all duration-300 ease-in-out hover:shadow-md">
			<div className="contain w-full flex-col justify-center gap-3">
				<Nav />
				<SubNav />
			</div>
		</header>

	)

};

export { Header };
