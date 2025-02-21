"use client";
import { List, MagnifyingGlass } from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";
import Link from "next/link";
import { Logo } from "../../../public/logo";

const NavMobile = () => {
	return (
		<div className="flex w-full items-center justify-between">
			<List
				className="opacity-45"
				size={24}
			/>
			<Link href="/">
				<picture className="flex w-[175px] flex-1 items-center justify-center overflow-hidden dark:grayscale dark:invert">
					<Logo />
				</picture>
			</Link>
			<div className="flex items-center justify-end">
				<MagnifyingGlass
					className="text-accent-primary opacity-45"
					size={24}
				/>
			</div>
		</div>
	);
};

export { NavMobile };
