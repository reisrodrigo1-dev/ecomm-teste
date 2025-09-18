import type { BannerId } from "@/constants/banners-data";
import { getBanners } from "@/services/service-banners";
import { BannerCarousel } from "./banner-carousel";
import { BannerStripe } from "@/components/banner/banner-stripe";
import { verifyAccount } from "@/lib/utils.server";
import { BannerStripeModal } from "@/components/banner/banner-stripe-modal";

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
			{isAccessible.ok && <BannerStripeModal />}
		</div>
	);
};

export { BannerCarouselRender, type BannerCarouselRenderProps };
