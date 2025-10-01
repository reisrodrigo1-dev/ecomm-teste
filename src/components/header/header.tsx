import NavbarWithScroll from "@/components/nav/nav-bar";
import { headers } from "next/headers";
import { NavMobile } from "../nav/nav-mobile";
import { auth } from "@/auth";

const Header = async () => {
	const header = await headers();
	const session = await auth();

	const userAgent = header.get("user-agent");
	const isMobile = userAgent?.match(
		/Android|BlackBerry|iPhone|iPad|iPod|Opera Mini|IEMobile|WPDesktop/i,
	);

	if (isMobile) {
		return (
			<header className="sticky top-0 z-30 flex bg-background px-6 py-2 shadow-md transition-colors duration-300">
				<NavMobile session={session} />
			</header>
		);
	}

	return <NavbarWithScroll session={session} />;
};

export { Header };
