import { getBanners } from "@/services/service-banners";
import { BannerCarousel } from "./banner-carousel";

interface BannerCarouselRenderProps {
	id: number;
}

const BannerCarouselRender = async ({ id }: BannerCarouselRenderProps) => {
	const banners = await getBanners(id);

	return (
		<div className="max-w-[350px] sm:max-w-none">
			<BannerCarousel banner={banners} />
		</div>
	);
};

export { BannerCarouselRender, type BannerCarouselRenderProps };
