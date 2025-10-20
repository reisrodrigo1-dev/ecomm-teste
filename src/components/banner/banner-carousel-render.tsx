import { BannerStripe } from "@/components/banner/banner-stripe";
import { BannerStripeModal } from "@/components/banner/banner-stripe-modal";
import type { BannerId } from "@/constants/banners-data";
import { verifyAccount } from "@/lib/utils.server";
import { getBanners } from "@/services/service-banners";
import { BannerCarousel } from "./banner-carousel";

interface BannerCarouselRenderProps {
	id: BannerId;
	stripe?: boolean;
}

const BannerCarouselRender = async ({
	id,
	stripe = false,
}: BannerCarouselRenderProps) => {
	const banners = await getBanners(id);
	const isAccessible = await verifyAccount();

	return (
		<div className="relative">
			<BannerCarousel banners={banners} />
			{stripe && <BannerStripe />}
			{isAccessible.ok && stripe && <BannerStripeModal />}
		</div>
	);
};

export { BannerCarouselRender, type BannerCarouselRenderProps };
