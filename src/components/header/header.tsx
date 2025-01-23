import { Nav } from "../nav/nav";
import { SubNav } from "../nav/sub-nav";

const Header = () => {
	return (
		<header className="sticky top-0 z-20 flex h-[138px] items-center justify-center border-gray-400/15 border-b-[1px] bg-background transition-all duration-500 ease-in-out hover:shadow-md">
			<div className="contain flex w-full flex-col justify-center gap-3">
				<Nav />
				<SubNav />
			</div>
		</header>
	);
};

export { Header };
