
import Link from "next/link";

import { useModal } from "@/context/modal-context";
import { Question, ShoppingCart, User } from "@phosphor-icons/react/dist/ssr";
import { memo } from "react";
import { Logo } from "../../../public/logo";
import { CartSheet } from "../cart/cart-sheet";
import { SearchBar } from "../header/search-bar";
import { CustomTooltip } from "../tooltip/custom-tooltip";
import { Button } from "../ui/button";
import { NavButtons } from "./nav-buttons";

const Nav = () => {



	return (
		<nav className="sticky top-0 flex w-full items-center justify-between">
			<Link
				href="/"
				className="grayscale dark:invert"
			>
				<Logo
					height={10}
					width={140}
				/>
			</Link>
			<SearchBar />
			<NavButtons />
		</nav >
	);
};

export { Nav };
