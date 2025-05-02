import { BannerCarouselRender } from "@/components/banner/banner-carousel-render";
import { Blog } from "@/components/blog/blog";
import { AdvDoFuturoFilter } from "@/components/filter/adv-do-futuro/filter-adv-do-futuro";
import { RdStation } from "@/components/special/rd-station";
import { Whatsapp } from "@/components/special/whatsapp";
import { BannerId } from "@/constants/banners-data";
import { CategoryIds } from "@/constants/categories-data";
import { getProductsAdvDoFuturo } from "@/services/service-products";
import type { Metadata } from "next";

export const metadata: Metadata = {
	title: "Advocacia do Futuro",
};

export default async function AdvDoFuturoPage() {
	const categories = await getProductsAdvDoFuturo({
		coursesIds: [
			CategoryIds.POS_ADV_FUTURO,
			CategoryIds.PRACT_ADV_FUTURO,
			CategoryIds.FIRST_STEPS_ADV_FUTURO,
		],
	});

	return (
		<div className="col size-full items-center bg-[#161D24]">
			<BannerCarouselRender id={BannerId.ADV_DO_FUTURO} />
			<div className="wrapper gap-40 pb-20">
				<div className="container items-center px-0">
					<AdvDoFuturoFilter items={categories} />
				</div>
				<div className="flex w-full justify-evenly text-white">
					<div className="col items-center gap-10">
						<p className="text-center font-bold text-xl uppercase ">
							participe da nossa comunidade no whatsapp
						</p>
						<Whatsapp />
					</div>
					<div className="col items-center gap-10">
						<p className="text-center font-bold text-xl uppercase">
							inscreva-se em nossa newsletter
						</p>
						<RdStation />
					</div>
				</div>
				<Blog isDarkBackground />
			</div>
		</div>
	);
}
