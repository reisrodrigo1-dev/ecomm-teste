import DATA from "@/data/nav-constants.json";
import Link from "next/link";
import { SubheaderNavigation } from "../menu/navigation-menu";

const SubNav = () => {
	return (
		<div className="flex items-center justify-between px-6">
			<SubheaderNavigation />
			<div className="flex gap-8">
				{DATA.LINKS.map((item) => (
					<Link
						href={item.LINK}
						key={item.TEXT}
						className="text-sm transition-colors duration-200 ease-in-out first:font-bold hover:text-red-600"
					>
						{item.TEXT}
					</Link>
				))}
			</div>
		</div>
	);
};

export { SubNav };
