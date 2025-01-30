import { getBanners } from "@/services/service-banners";
import { Suspense } from "react";
import { BannerCarousel } from "./banner-carousel";

interface BannerCarouselRenderProps {
	id: number;
}

const BannerCarouselRender = async ({ id }: BannerCarouselRenderProps) => {
	const banners = await getBanners(id);

	return (
		<div className="max-w-[350px] sm:max-w-none">
			<Suspense>
				<BannerCarousel banner={banners} />
			</Suspense>
		</div>
	);
};

export { BannerCarouselRender, type BannerCarouselRenderProps };
