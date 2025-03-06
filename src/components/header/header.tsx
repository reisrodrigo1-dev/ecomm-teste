import { headers } from "next/headers";
import { Nav } from "../nav/nav";
import { NavMobile } from "../nav/nav-mobile";

const Header = async () => {
	const header = await headers();
	const userAgent = header.get("user-agent");
	const isMobile = userAgent?.match(
		/Android|BlackBerry|iPhone|iPad|iPod|Opera Mini|IEMobile|WPDesktop/i,
	);

	if (isMobile) {
		return (
			<header className="sticky top-0 z-20 flex bg-background px-6 py-2 shadow-md transition-colors duration-300">
				<NavMobile />
			</header>
		);
	}

	return (
		<header className="fixed top-2 z-20 my-2 flex w-max justify-center self-center rounded-full border-white/5 bg-zinc-900/70 py-4 backdrop-blur-lg dark:border">
			<Nav />
		</header>
	);
};

export { Header };
