import { BannerCarouselRender } from "@/components/banner/banner-carousel-render";
import { ProductCarouselRender } from "@/components/product/carousel/product-carousel-render";
import { CategoryTabs } from "@/components/tabs/tabs";
import { BannerId } from "@/data/banners-ids";
import { ProductIds, categoryEnum } from "@/data/products-ids";

export default async function Home() {
	return (
		<div className="flex w-full flex-col items-center justify-center">
			<BannerCarouselRender id={BannerId.HOME} />
			<h1 className="font-bold text-2xl text-muted-foreground">
				MeuCurso - Do seu jeito. No seu tempo.
			</h1>
			
			<CategoryTabs
				mapItems={categoryEnum}
				defaultValue={ProductIds.OAB.toString()}
			>
				{(id) => <ProductCarouselRender productId={id} />}
			</CategoryTabs>
		</div>
	);
}
