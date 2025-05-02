import { Skeleton } from "@/components/ui/skeleton";
import { SIZE_BANNER } from "@/constants/banners-data";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useState } from "react";

interface BannerProps {
	src: string;
	link: string;
	name: string;
	isMobile?: boolean;
}

const Banner = ({ src, link, name, isMobile }: BannerProps) => {
	return (
		<Link href={link}>
			<picture>
				<Image
					alt={name}
					height={
						isMobile ? SIZE_BANNER.MOBILE.height : SIZE_BANNER.DESKTOP.height
					}
					width={
						isMobile ? SIZE_BANNER.MOBILE.height : SIZE_BANNER.DESKTOP.width
					}
					src={src}
					priority
					placeholder="blur"
					blurDataURL="/blur.jpg"
					quality={100}
					sizes="100vw"
				/>
			</picture>
		</Link>
	);
};

export { Banner, type BannerProps };
