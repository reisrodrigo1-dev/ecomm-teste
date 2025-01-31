import Link from "next/link";

import { Question, ShoppingCart, User } from "@phosphor-icons/react/dist/ssr";
import { Logo } from "../../../public/logo";
import DATA from "../../data/nav-constants.json";
import { CartSheet } from "../cart/cart-sheet";
import { SearchBar } from "../header/search-bar";
import { CustomTooltip } from "../tooltip/custom-tooltip";
import { Button } from "../ui/button";

const Nav = () => {
	const { HELP_CENTER, LOGIN_BUTTON, STUDENT_AREA } = DATA;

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
			<div className="flex gap-3">
				<CustomTooltip content={LOGIN_BUTTON.TOOL_TIP_TEXT}>
					<Button variant={'secondary'}>
						<User size={20} />
					</Button>
				</CustomTooltip>
				<CustomTooltip content={HELP_CENTER.TOOL_TIP_TEXT}>
					<Link href={HELP_CENTER.LINK}>
						<Button variant={'secondary'}>
							<Question weight="fill" size={20} />
						</Button>
					</Link>
				</CustomTooltip>
				<CustomTooltip content={LOGIN_BUTTON.TOOL_TIP_TEXT}>
					<CartSheet>
						<Button variant={'secondary'}>
							<ShoppingCart size={20} />
						</Button>
					</CartSheet>
				</CustomTooltip>
			</div>
		</nav >
	);
};

export { Nav };
