import Link from "next/link";
import { Logo } from "../../../public/logo";
import { HeaderLinks } from "../header/header-links";
import { SearchBar } from "../header/search-bar";
import { NavButtons } from "./nav-buttons";

const Nav = () => {
	return (
		<nav className="sticky top-0 flex w-full items-center justify-between gap-10 px-10 text-white">
			<Link href="/">
				<div className="relative w-[150px] invert">
					<Logo />
				</div>
			</Link>
			<HeaderLinks />
			<NavButtons />
		</nav>
	);
};

export { Nav };
