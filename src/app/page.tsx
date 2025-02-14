import { BannerCarouselRender } from "@/components/banner/banner-carousel-render";
import { BlogRender } from "@/components/blog/blog-render";
import { ProductCarouselRender } from "@/components/product/carousel/product-carousel-render";
import { MotivesToBuyCard } from "@/components/special/motives-to-buy-card";
import { Spinner } from "@/components/special/spinner";
import { CategoryTabs } from "@/components/tabs/category-tabs";
import { BannerId } from "@/constants/banners-data";
import { motivesToBuy } from "@/constants/motives-to-buy-data";
import { CategoryIds, categoryEnum } from "@/constants/products-data";
import { Suspense } from "react";

export default async function Home() {
	return (
		<div className="col w-full items-center justify-center">
			<Suspense fallback={<Spinner />}>
				<BannerCarouselRender id={BannerId.HOME} />
			</Suspense>
			<div className="contain col items-center justify-center gap-10 pt-10">
				<CategoryTabs
					mapItems={categoryEnum}
					defaultValue={CategoryIds.OAB.toString()}
				>
					{({ id, urlkey }) => (
						<Suspense fallback={"Carregando..."}>
							<ProductCarouselRender
								categoryUrlKey={urlkey}
								category={id}
							/>
						</Suspense>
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
				<BlogRender />
			</div>
		</div>
	);
}
