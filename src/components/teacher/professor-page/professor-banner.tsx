"use client";
import { SIZE_BANNER } from "@/constants/banners-data";
import { useWindowSize } from "@/hooks/window-size";
import Image from "next/image";

interface ProfessorBannerProps {
	img: { large: string; small: string };
	name: string;
}

const ProfessorBanner = ({ img, name }: ProfessorBannerProps) => {
	const { width } = useWindowSize();

	const isMobile = width && width <= 765;

	return (
		<picture>
			<Image
				loading="lazy"
				alt={`${name} banner`}
				src={isMobile ? img.small : img.large}
				width={isMobile ? SIZE_BANNER.MOBILE.width : SIZE_BANNER.DESKTOP.width}
				height={
					isMobile ? SIZE_BANNER.MOBILE.height : SIZE_BANNER.DESKTOP.height
				}
			/>
		</picture>
	);
};

export { ProfessorBanner };
