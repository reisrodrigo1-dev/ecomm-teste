import { BannerCarouselRender } from "@/components/banner/banner-carousel-render";
import { Modal } from "@/components/modal/modal";
import { ProductCarouselRender } from "@/components/product/carousel/product-carousel-render";
import { MotivesToBuyCard } from "@/components/special/motives-to-buy-card";
import { CategoryTabs } from "@/components/tabs/CategoryTabs";
import { BannerId } from "@/constants/banners-data";
import { CategoryIds, categoryEnum } from "@/constants/products-data";

export default async function Home() {
	return (
		<div className="col w-full items-center justify-center">
			<BannerCarouselRender id={BannerId.HOME} />
			<div className="col items-center justify-center gap-10 pt-10">
				<h1 className="text-center font-bold text-2xl text-muted-foreground">
					MeuCurso - Do seu jeito. No seu tempo.
				</h1>
				<CategoryTabs
					mapItems={categoryEnum}
					defaultValue={CategoryIds.OAB.toString()}
				>

					{({ id, urlkey }) => <ProductCarouselRender categoryUrlKey={urlkey} category={id} />}
				</CategoryTabs>

				<div className="relative flex w-full justify-end">
					<Modal trigger={<div>asdsa</div>} title="asdsa" description="dasda">
						asdasd
					</Modal>
					<MotivesToBuyCard content=" Aulas especiais de orientações de estudo, redação, edital e gestão das emoções." title="Gestão das Emoções" />
				</div>
			</div>
		</div>
	);
}
