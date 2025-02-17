import { getBanners } from "@/services/service-banners";
import { BannerCarousel } from "./banner-carousel";

interface BannerCarouselRenderProps {
	id: number;
}

const BannerCarouselRender = async ({ id }: BannerCarouselRenderProps) => {
	const banners = await getBanners(id);

	return <BannerCarousel banner={banners} />;
};

export { BannerCarouselRender, type BannerCarouselRenderProps };
