import type { BannerId } from "@/constants/banners-data";
import { getBanners } from "@/services/service-banners";
import { BannerCarousel } from "./banner-carousel";

interface BannerCarouselRenderProps {
	id: BannerId;
}

const BannerCarouselRender = async ({ id }: BannerCarouselRenderProps) => {
	const banners = await getBanners(id);

	return <BannerCarousel banners={banners} />;
};

export { BannerCarouselRender, type BannerCarouselRenderProps };
