"use client";
import type { Session } from "next-auth";
import { Logo } from "../../../public/logo";
import { SearchBar } from "../header/search-bar";
import { NavButtons } from "./nav-buttons";
import { NavLinks } from "@/components/nav/nav-links";

const Nav = ({ session }: { session: Session | null }) => {
	return (
		<nav className="sticky top-0 flex w-full flex-row-reverse items-center justify-between gap-10 px-10 text-white 2xl:max-w-[1820px]">
			<NavButtons session={session} />
			<SearchBar />
			<NavLinks />
			<Logo invert />
		</nav>
	);
};

export { Nav };
