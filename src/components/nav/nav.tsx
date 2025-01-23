import Link from "next/link";

import { Logo } from "../../../public/logo";
import { SearchBar } from "../header/search-bar";
import { CustomTooltip } from "../tooltip/custom-tooltip";
import { NAV_MAPPING } from "./nav-data";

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

			{/* ToolTip area */}
			<div className="flex gap-3">
				{NAV_MAPPING.map((item) => (
					<CustomTooltip
						alt={item.alt}
						content={item.tooltip}
						key={item.id}
					>
						{!item.link && item.icon}
						{item.link && <Link href={item.link}>{item.icon}</Link>}
					</CustomTooltip>
				))}
			</div>
		</nav>
	);
};

export { Nav };
