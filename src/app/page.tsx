import { BannerCarouselRender } from "@/components/banner/banner-carousel-render";
import { Blog } from "@/components/blog/blog";
import { CarouselWrapper } from "@/components/carousel/carousel-wrapper";
import { Modal } from "@/components/modal/modal";
import { ProductCarouselRender } from "@/components/product/carousel/product-carousel-render";
import { MotivesToBuyCard } from "@/components/special/motives-to-buy-card";
import { CategoryTabs } from "@/components/tabs/CategoryTabs";
import { CarouselItem } from "@/components/ui/carousel";
import { BannerId } from "@/constants/banners-data";
import { motivesToBuy } from "@/constants/motives-to-buy-data";
import { CategoryIds, categoryEnum } from "@/constants/products-data";
import { Suspense } from "react";

export default async function Home() {
	return (
		<div className="col w-full items-center justify-center">
			<BannerCarouselRender id={BannerId.HOME} />
			<div className="contain col items-center justify-center gap-10 pt-10">
				<h1 className="text-center font-bold text-2xl text-muted-foreground">
					MeuCurso - Do seu jeito. No seu tempo.
				</h1>
				<CategoryTabs
					mapItems={categoryEnum}
					defaultValue={CategoryIds.OAB.toString()}
				>
					{({ id, urlkey }) => (
						<ProductCarouselRender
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
		</div>
	);
}
