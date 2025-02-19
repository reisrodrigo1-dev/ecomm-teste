"use client";
import type { BannerId } from "@/constants/banners-data";
import { useWindowSize } from "@/hooks/window-size";
import { useBanner } from "@/services/client/service-banner-client";
import Autoplay from "embla-carousel-autoplay";
import useEmblaCarousel from "embla-carousel-react";
import { useState } from "react";
import {
	Carousel,
	CarouselContent,
	CarouselDotsButtons,
	CarouselItem,
} from "../ui/carousel";
import { Banner } from "./banner";

interface BannerCarouselProps {
	banners?: Banner[];
}

const BannerCarousel = ({ banners }: BannerCarouselProps) => {
	const { width } = useWindowSize();

	const autoplay = Autoplay({
		delay: 9000,
		playOnInit: true,
		stopOnInteraction: false,
	});

	const isMobile = width && width <= 765;

	return (
		<Carousel
			opts={{
				loop: true,
				active: true,
				skipSnaps: true,
				align: "end",
			}}
			plugins={[autoplay]}
			className="max-w-[445px] md:max-w-[1840px]"
		>
			<CarouselContent className="m-0 gap-0">
				{banners?.map((item, index) => (
					<CarouselItem
						key={item.BannerId}
						className="flex max-w-[445px] border-none p-0 sm:max-w-none"
					>
						<Banner
							isMobile={isMobile ? isMobile : false}
							src={
								isMobile ? item.BannerSmallURL : (item?.BannerLargeURL ?? "")
							}
							link={item.URL ?? "/"}
							name={item.AltBannerSmall ?? `Banner ${item.Name}`}
						/>
					</CarouselItem>
				))}
			</CarouselContent>
			<div className="flex items-center justify-center md:max-w-none">
				<CarouselDotsButtons />
			</div>
		</Carousel>
	);
};

export { BannerCarousel, type BannerCarouselProps };
