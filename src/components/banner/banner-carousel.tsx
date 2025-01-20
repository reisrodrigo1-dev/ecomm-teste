import Autoplay from "embla-carousel-react";
import type { ReactNode } from "react";
import React from "react";
import { Carousel, CarouselContent, CarouselItem } from "../ui/carousel";
import { Banner } from "./banner";

interface BannerCarouselProps {
	banner?: Banner[];
}

const BannerCarousel = ({ banner }: BannerCarouselProps) => {
	return (
		<Carousel
			opts={{
				loop: true,
				active: true,
				align: "end",
			}}
			autoplay
			autoplayInterval={5000}
		>
			<CarouselContent className="">
				{banner?.map((item) => (
					<CarouselItem
						key={item.BannerId}
						className=" basis-auto border-none p-0"
					>
						<Banner
							src={item?.BannerLargeURL ?? ""}
							link={item.URL ?? "/"}
							name={item.AltBannerSmall ?? `Banner ${item.Name}`}
						/>
					</CarouselItem>
				))}
			</CarouselContent>
		</Carousel>
	);
};

export { BannerCarousel, type BannerCarouselProps };
