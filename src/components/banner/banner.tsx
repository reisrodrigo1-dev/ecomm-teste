import { Skeleton } from "@/components/ui/skeleton";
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
	const WIDTH_HEIGHT_BANNER_DESKTOP = {
		width: 1840,
		height: 600,
	};

	const WIDTH_HEIGHT_BANNER_MOBILE = {
		height: 450,
		width: 450,
	};

	return (
		<Link href={link}>
			<picture>
				<Image
					alt={name}
					height={
						isMobile
							? WIDTH_HEIGHT_BANNER_MOBILE.height
							: WIDTH_HEIGHT_BANNER_MOBILE.height
					}
					width={
						isMobile
							? WIDTH_HEIGHT_BANNER_MOBILE.height
							: WIDTH_HEIGHT_BANNER_DESKTOP.width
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
