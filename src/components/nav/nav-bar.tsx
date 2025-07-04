"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { Nav } from "./nav";
import { usePathname } from "next/navigation";

export default function NavbarWithScroll() {
	const [scrolled, setScrolled] = useState(false);
	const pathname = usePathname();

	const fixedNavBarPaths = ["/produto", "/diagnostico/exame"];
	const isProductPage = fixedNavBarPaths.some((path) =>
		pathname.startsWith(path),
	);

	useEffect(() => {
		const handleScroll = () => {
			setScrolled(window.scrollY > 1);
		};

		window.addEventListener("scroll", handleScroll);
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	return (
		<div className="relative flex justify-center">
			<AnimatePresence initial={false}>
				{isProductPage && (
					<motion.header
						key={"header-float"}
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}
						className="relative z-30 flex w-full justify-center self-center border-b bg-background py-4 backdrop-blur-lg *:text-black dark:*:text-white"
					>
						<Nav />
					</motion.header>
				)}

				{!scrolled && !isProductPage && (
					<motion.header
						key={"header-float"}
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}
						className="relative z-30 flex w-full justify-center self-center border-b bg-background py-4 backdrop-blur-lg *:text-black dark:*:text-white"
					>
						<Nav />
					</motion.header>
				)}

				{scrolled && !isProductPage && (
					<motion.header
						key={"header-fixed"}
						initial={{ opacity: 0, scale: 0 }}
						animate={{ opacity: 1, scale: 1 }}
						exit={{ opacity: 0 }}
						className="fixed top-5 z-20 flex justify-center self-center rounded-full border border-popover-foreground/5 bg-popover/75 py-4 backdrop-blur-lg *:text-black dark:*:text-white"
					>
						<Nav />
					</motion.header>
				)}
			</AnimatePresence>
		</div>
	);
}
