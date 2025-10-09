import { BannerCarouselRender } from "@/components/banner/banner-carousel-render";
import { BannerId } from "@/constants/banners-data";
import { Blog } from "@/components/blog/blog";
import { categoriesHome } from "@/constants/home/home-data";
import { CategoryTabs } from "@/components/tabs/category-tabs";
import { motivesToBuy } from "@/constants/motives-to-buy-data";
import { MotivesToBuyCard } from "@/components/special/motives-to-buy-card";
import { ProductCarouselRender } from "@/components/product/carousel/product-carousel-render";
import type { Metadata } from "next";
import { GtmTrigger } from "@/components/special/gtm-trigger";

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
			<GtmTrigger
				event={{
					event: "homeView",
					ecommerce: {
						page_type: "home",
					},
				}}
			/>
		</div>
	);
}
