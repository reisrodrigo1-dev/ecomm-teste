import { Nav } from "../nav/nav";
import { SubNav } from "../nav/sub-nav";

const Header = () => {
	return (
		<header className="flex h-[138px] items-center justify-center border-gray-400/15 border-b-[1px] transition-all duration-500 ease-in-out hover:shadow-md">
			<div className="contain flex w-full flex-col justify-center gap-3">
				<Nav />
				<SubNav />
			</div>
		</header>
	);
};

export { Header };
