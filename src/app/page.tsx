import { Banner } from "@/components/banner/banner";
import { BannerCarousel } from "@/components/banner/banner-carousel";
import { BannerCarouselRender } from "@/components/banner/banner-carousel-render";
import { CategoryPicker } from "@/components/category-picker/category-picker";
import { ProductCard } from "@/components/product/card/product-card";
import { ProductCarousel } from "@/components/product/carousel/product-carousel";
import { ProductCarouselRender } from "@/components/product/carousel/product-carousel-render";
import { CategoryTabs } from "@/components/tabs/tabs";
import { TabsContent } from "@/components/ui/tabs";
import { BannerId } from "@/data/banners-ids";
import { ProductIds, categoryEnum } from "@/data/products-ids";

export default async function Home() {
	return (
		<div className="flex w-full flex-col items-center justify-center">
			<BannerCarouselRender id={BannerId.HOME} />
			{/* <Banner
				link="sexo"
				name="asdas"
				src="/logos/meu_curso_logo.png"
			/> */}
			<h1 className="font-bold text-2xl text-muted-foreground">
				MeuCurso - Do seu jeito. No seu tempo.
			</h1>
			{/* <ProductCarouselRender productId={ProductIds.OAB} /> */}
			<CategoryTabs
				mapItems={categoryEnum}
				defaultValue={ProductIds.OAB.toString()}
			>
				{(id) => <ProductCarouselRender productId={id} />}
			</CategoryTabs>
		</div>
	);
}
