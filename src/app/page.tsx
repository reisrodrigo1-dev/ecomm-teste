import { BannerCarouselRender } from "@/components/banner/banner-carousel-render";
import { BannerStripe } from "@/components/banner/banner-stripe";
import { Blog } from "@/components/blog/blog";
import { BlogRender } from "@/components/blog/blog-render";
import { ProductCarouselRender } from "@/components/product/carousel/product-carousel-render";
import { MotivesToBuyCard } from "@/components/special/motives-to-buy-card";
import { CategoryTabs } from "@/components/tabs/category-tabs";
import { BannerId } from "@/constants/banners-data";
import { motivesToBuy } from "@/constants/motives-to-buy-data";
import { CategoryIds, categoryEnumHome } from "@/constants/products-data";
import type { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
	title: "Início | MeuCurso",
};

export default async function Home() {
	const BANNER_STRIPE_URL = "/banners/stripe.webp";

	return (
		<div className="col w-full items-center justify-center">
			<BannerCarouselRender id={BannerId.HOME} />
			<BannerStripe
				name="Imersão 42"
				url={BANNER_STRIPE_URL}
			/>

			<div className="contain col items-center justify-center gap-10 py-10">
				<CategoryTabs
					mapItems={categoryEnumHome}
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
				<Blog />
			</div>
		</div>
	);
}
