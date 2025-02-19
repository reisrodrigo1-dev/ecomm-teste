import Link from "next/link";
import { Logo } from "../../../public/logo";
import { SearchBar } from "../header/search-bar";
import { NavButtons } from "./nav-buttons";

const Nav = () => {
	return (
		<nav className="sticky top-0 flex w-full items-center justify-between">
			<Link href="/">
				<div className="relative w-[150px] dark:invert">
					<Logo />
				</div>
			</Link>
			<SearchBar />
			<NavButtons />
		</nav>
	);
};

export { Nav };
