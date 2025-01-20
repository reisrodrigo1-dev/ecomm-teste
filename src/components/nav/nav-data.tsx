import { ShoppingCart, User } from "lucide-react";
import type { ReactNode } from "react";
import {
	CART,
	HELP_CENTER,
	LOGIN_BUTTON,
	STUDENT_AREA,
} from "../../data/nav-constants.json";

interface INAV_MAPPING {
	id: string;
	alt: string;
	tooltip: string;
	icon: ReactNode;
	link: string | null;
}

const NAV_MAPPING: INAV_MAPPING[] = [
	{
		id: LOGIN_BUTTON.NAME,
		alt: LOGIN_BUTTON.NAME,
		icon: <User className="text-gray-300" />,
		link: null,
		tooltip: LOGIN_BUTTON.TOOL_TIP_TEXT,
	},
	{
		id: STUDENT_AREA.NAME,
		alt: STUDENT_AREA.NAME,
		icon: <User />,
		link: STUDENT_AREA.LINK,
		tooltip: STUDENT_AREA.TOOL_TIP_TEXT,
	},
	{
		id: HELP_CENTER.NAME,
		alt: HELP_CENTER.NAME,
		icon: <User />,
		link: HELP_CENTER.LINK,
		tooltip: HELP_CENTER.TOOL_TIP_TEXT,
	},
	{
		id: CART.NAME,
		alt: CART.NAME,
		icon: <ShoppingCart />,
		link: null,
		tooltip: CART.TOOL_TIP_TEXT,
	},
];

const SUB_NAV_MAPPING = {};

export { NAV_MAPPING };
