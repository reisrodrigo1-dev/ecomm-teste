"use client";
import { useWindowSize } from "@/hooks/window-size";
import Autoplay from "embla-carousel-autoplay";
import React from "react";
import {
	Carousel,
	CarouselContent,
	CarouselDotsButtons,
	CarouselItem,
} from "../ui/carousel";
import { Banner } from "./banner";

interface BannerCarouselProps {
	banner?: Banner[];
}

const BannerCarousel = ({ banner }: BannerCarouselProps) => {
	const { width } = useWindowSize()
	const autoplay = Autoplay({
		delay: 9000,
		playOnInit: true,
		stopOnInteraction: false,
	});


	const isMobile = width && width <= 765


	return (
		<Carousel
			opts={{
				loop: true,
				active: true,
				skipSnaps: true,
				align: "end",
			}}
			plugins={[autoplay]}
			className=""
		>
			<CarouselContent className="m-0 max-w-[370px] gap-0 md:max-w-[1840px]">
				{banner?.map((item) => (
					<CarouselItem
						key={item.BannerId}
						className="flex max-w-[370px] border-none p-0 sm:max-w-none"
					>
						<Banner
							isMobile={isMobile ? isMobile : false}
							src={isMobile ? item.BannerSmallURL : item?.BannerLargeURL ?? ""}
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
