"use client";
import Link from "next/link";
import { Logo } from "../../../public/logo";
import { MobileCourseSheet } from "@/components/mobile/mobile-course-sheet";
import { MobileSearchBar } from "@/components/mobile/mobile-search-bar";

const NavMobile = () => {
	return (
		<div className="relative flex w-full flex-row-reverse items-center justify-between">
			<div className="relative">
				<MobileSearchBar />
			</div>
			<Link
				href="/"
				className="z-10"
			>
				<picture className="flex w-[175px] items-center justify-center overflow-hidden dark:grayscale dark:invert">
					<Logo />
				</picture>
			</Link>
			<MobileCourseSheet />
		</div>
	);
};

export { NavMobile };
