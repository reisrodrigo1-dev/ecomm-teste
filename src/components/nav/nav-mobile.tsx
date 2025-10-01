"use client";
import { MobileCourseSheet } from "@/components/mobile/mobile-course-sheet";
import { MobileSearchBar } from "@/components/mobile/mobile-search-bar";
import { Logo } from "../../../public/logo";
import type { Session } from "next-auth";

const NavMobile = ({ session }: { session: Session | null }) => {
	return (
		<div className="relative flex w-full flex-row-reverse items-center justify-between">
			<div className="relative">
				<MobileSearchBar />
			</div>

			<picture className="flex w-[175px] items-center justify-center overflow-hidden dark:grayscale dark:invert">
				<Logo />
			</picture>
			<MobileCourseSheet />
		</div>
	);
};

export { NavMobile };
