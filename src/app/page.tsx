import { BannerCarouselRender } from "@/components/banner/banner-carousel-render";
import { ProductCarouselRender } from "@/components/product/carousel/product-carousel-render";
import { CategoryTabs } from "@/components/tabs/CategoryTabs";
import { BannerId } from "@/data/banners-data";
import { CategoryIds, categoryEnum } from "@/data/products-data";

export default async function Home() {
	return (
		<div className="col w-full items-center justify-center">
			<BannerCarouselRender id={BannerId.HOME} />
			<div className="col items-center justify-center gap-10 pt-10">
				<h1 className="text-center font-bold text-2xl text-muted-foreground">
					MeuCurso
					<br />
					Do seu jeito.
					<br />
					No seu tempo.
				</h1>

				<CategoryTabs
					mapItems={categoryEnum}
					defaultValue={CategoryIds.OAB.toString()}
				>

					{({ id, urlkey }) => <ProductCarouselRender categoryUrlKey={urlkey} category={id} />}
				</CategoryTabs>
			</div>
		</div>
	);
}
