import { ShoppingCart, User } from "lucide-react";
import type { ReactNode } from "react";
import DATA from "../../data/nav-constants.json";
import { CartSheet } from "../cart/cart-sheet";

interface INAV_MAPPING {
	id: string;
	alt: string;
	tooltip: string;
	icon: ReactNode;
	link: string | null;
}

const NAV_MAPPING: INAV_MAPPING[] = [
	{
		id: DATA.LOGIN_BUTTON.NAME,
		alt: DATA.LOGIN_BUTTON.NAME,
		icon: <User className="text-gray-300" />,
		link: null,
		tooltip: DATA.LOGIN_BUTTON.TOOL_TIP_TEXT,
	},
	{
		id: DATA.STUDENT_AREA.NAME,
		alt: DATA.STUDENT_AREA.NAME,
		icon: <User />,
		link: DATA.STUDENT_AREA.LINK,
		tooltip: DATA.STUDENT_AREA.TOOL_TIP_TEXT,
	},
	{
		id: DATA.HELP_CENTER.NAME,
		alt: DATA.HELP_CENTER.NAME,
		icon: <User />,
		link: DATA.HELP_CENTER.LINK,
		tooltip: DATA.HELP_CENTER.TOOL_TIP_TEXT,
	},
	{
		id: DATA.CART.NAME,
		alt: DATA.CART.NAME,
		icon: (
			<CartSheet>
				<ShoppingCart />
			</CartSheet>
		),
		link: null,
		tooltip: DATA.CART.TOOL_TIP_TEXT,
	},
];

const SUB_NAV_MAPPING = {};

export { NAV_MAPPING };
