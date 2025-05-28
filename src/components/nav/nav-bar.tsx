"use client";

import { useState, useEffect } from "react";
import { Nav } from "./nav";
import { AnimatePresence, motion } from "motion/react";

export default function NavbarWithScroll() {
	const [scrolled, setScrolled] = useState(false);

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
				{scrolled ? (
					<motion.header
						key={"header-fixed"}
						initial={{ opacity: 0, scale: 0 }}
						animate={{ opacity: 1, scale: 1 }}
						exit={{ opacity: 0 }}
						className="fixed top-5 z-20 flex justify-center self-center rounded-full border border-white/5 bg-popover py-4 backdrop-blur-lg *:text-black dark:bg-popover/75 dark:*:text-white"
					>
						<Nav />
					</motion.header>
				) : (
					<motion.header
						key={"header-float"}
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}
						className="relative z-30 flex w-full justify-center self-center border-white/5 bg-red-400 py-4 backdrop-blur-lg *:text-black dark:bg-popover/75 dark:*:text-white"
					>
						<Nav />
					</motion.header>
				)}
			</AnimatePresence>
		</div>
	);
}
