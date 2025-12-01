"use client";

import { Moon, Sun } from "@phosphor-icons/react/dist/ssr";
import { useTheme } from "next-themes";
import { Button } from "./button";

const ToggleSwitcher = () => {
	const { theme, setTheme } = useTheme();
	const handleOnClick = () => {
		console.log(theme);
		switch (theme) {
			case "dark":
				return setTheme("light");
			case "light":
				return setTheme("dark");
		}
	};

	return (
		<Button
			type="button"
			variant={"outline"}
			onClick={handleOnClick}
			className="sticky z-10 hidden self-end rounded-full p-2 transition-all sm:right-10 sm:bottom-30 sm:block"
		>
			<Moon
				size={24}
				className="dark:-rotate-90 absolute light:rotate-0 scale-100 transition duration-300 dark:scale-0"
			/>
			<Sun
				size={24}
				className="rotate-90 scale-0 transition duration-300 dark:rotate-0 dark:scale-100"
			/>
		</Button>
	);
};

export { ToggleSwitcher };
