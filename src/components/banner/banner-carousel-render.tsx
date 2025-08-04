import type { BannerId } from "@/constants/banners-data";
import { getBanners } from "@/services/service-banners";
import { BannerCarousel } from "./banner-carousel";

interface BannerCarouselRenderProps {
	id: BannerId;
	stripe?: { imageURL: string; redirectTo: string };
}

const BannerCarouselRender = async ({
	id,
	stripe,
}: BannerCarouselRenderProps) => {
	const banners = await getBanners(id);

	return (
		<BannerCarousel
			stripe={stripe}
			banners={banners}
		/>
	);
};

export { BannerCarouselRender, type BannerCarouselRenderProps };
