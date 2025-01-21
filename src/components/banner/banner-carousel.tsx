"use client";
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
	const autoplay = Autoplay({
		delay: 9000,
		playOnInit: true,
		stopOnInteraction: false,
	});

	return (
		<Carousel
			opts={{
				loop: true,
				active: true,
				skipSnaps: true,
				align: "end",
			}}
			plugins={[autoplay]}
			className="w-[1232px] "
		>
			<CarouselContent className="m-0 max-w-[1232px] gap-0">
				{banner?.map((item) => (
					<CarouselItem
						key={item.BannerId}
						className="flex w-[1232px] justify-center border-none p-0"
					>
						<Banner
							src={item?.BannerLargeURL ?? ""}
							link={item.URL ?? "/"}
							name={item.AltBannerSmall ?? `Banner ${item.Name}`}
						/>
					</CarouselItem>
				))}
			</CarouselContent>
			<CarouselDotsButtons />
		</Carousel>
	);
};

export { BannerCarousel, type BannerCarouselProps };
