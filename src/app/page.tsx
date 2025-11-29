import { BannerCarouselRender } from "@/components/banner/banner-carousel-render";
import { Blog } from "@/components/blog/blog";
import { ProductCarouselRender } from "@/components/product/carousel/product-carousel-render";
import { GtmTrigger } from "@/components/special/gtm-trigger";
import { MotivesToBuyCard } from "@/components/special/motives-to-buy-card";
import WheelClient from "@/components/blackfriday";
import { CategoryTabs } from "@/components/tabs/category-tabs";
import { BannerId } from "@/constants/banners-data";
import { categoriesHome } from "@/constants/home/home-data";
import { motivesToBuy } from "@/constants/motives-to-buy-data";
import type { Metadata } from "next";

export const metadata: Metadata = {
	title: "Início",
};

export default async function Home() {
	return (
		<div className="col w-full items-center justify-center">
			<BannerCarouselRender
				stripe
				id={BannerId.HOME}
			/>

			<div className="contain col items-center justify-center gap-10 py-10">
				<CategoryTabs
					mapItems={categoriesHome}
					defaultValue={categoriesHome[0].id.toString()}
				>
					{({ id, urlkey }) => (
						<ProductCarouselRender
							itemsPerView={4}
							categoryUrlKey={urlkey}
							category={id}
						/>
					)}
				</CategoryTabs>

				<h2 className="font-bold text-4xl text-muted-foreground">
					Motivos para aderir
				</h2>
				<div className="col w-full flex-wrap items-center justify-center gap-2 sm:flex-row sm:justify-between">
					{motivesToBuy.map((item) => (
						<MotivesToBuyCard
							title={item.title}
							key={item.title}
							content={item.content}
						/>
					))}
				</div>
				<Blog />
			</div>

			{/* Black Friday wheel client component (auto-opens on first visit; also has floating button) */}
			<WheelClient />

			<GtmTrigger
				event={{
					event: "homeView",
					ecommerce: { page_type: "home" },
				}}
			/>
			{/* <PopUpBlack /> */}
		</div>
	);
}
