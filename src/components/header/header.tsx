import { Nav } from "../nav/nav";
import { SubNav } from "../nav/sub-nav";

const Header = () => {
	return (
		<header className="hidden h-[138px] flex-1 items-center justify-center border-gray-400/15 border-b-[1px] transition-all duration-500 ease-in-out hover:shadow-md sm:hidden lg:flex">
			<div className="flex w-full flex-col justify-center gap-3 px-16 ">
				<Nav />
				<SubNav />
			</div>
		</header>
	);
};

export { Header };
