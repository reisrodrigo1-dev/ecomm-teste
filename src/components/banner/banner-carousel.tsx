"use client";
import { useWindowSize } from "@/hooks/window-size";
import Autoplay from "embla-carousel-autoplay";
import {
	Carousel,
	CarouselContent,
	CarouselDotsButtons,
	CarouselItem,
} from "../ui/carousel";
import { Banner } from "./banner";
import { BannerStripe } from "./banner-stripe";

interface BannerCarouselProps {
	banners?: Banner[];
	stripe?: { imageURL: string; redirectTo: string };
}

const BannerCarousel = ({ banners, stripe }: BannerCarouselProps) => {
	const { width } = useWindowSize();

	const autoplay = Autoplay({
		delay: 9000,
		playOnInit: true,
		stopOnInteraction: false,
	});

	const isMobile = width && width <= 765;

	return (
		<div>
			<Carousel
				opts={{
					loop: true,
					active: true,
					skipSnaps: true,
					align: "end",
				}}
				plugins={[autoplay]}
				className="max-w-[450px] md:max-w-[1840px]"
			>
				<CarouselContent className="m-0 gap-0">
					{banners?.map((item) => (
						<CarouselItem
							key={item.BannerId}
							className="flex border-none p-0 sm:max-w-none"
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
				<div className="flex items-center justify-between md:justify-center ">
					<CarouselDotsButtons multiple />
				</div>
			</Carousel>
			{stripe && (
				<BannerStripe
					name="Imersão 42"
					imageURL={stripe.imageURL}
					redirectTo={stripe.redirectTo}
				/>
			)}
		</div>
	);
};

export { BannerCarousel, type BannerCarouselProps };
