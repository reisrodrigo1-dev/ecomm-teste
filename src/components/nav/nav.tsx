"use client";
import Link from "next/link";
import { Logo } from "../../../public/logo";
import { SearchBar } from "../header/search-bar";
import { NavButtons } from "./nav-buttons";
import { NavLinks } from "@/components/nav/nav-links";

const Nav = () => {
	return (
		<nav className="sticky top-0 flex w-full flex-row-reverse items-center justify-between gap-10 px-10 text-white 2xl:max-w-[1820px]">
			<NavButtons />
			<SearchBar />
			<NavLinks />
			<Link href="/">
				<div className="relative w-[150px] dark:invert">
					<Logo />
				</div>
			</Link>
		</nav>
	);
};

export { Nav };
