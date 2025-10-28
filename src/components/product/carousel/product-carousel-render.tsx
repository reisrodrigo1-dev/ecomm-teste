import { ProductListError } from "@/components/product/errors/product-list-error";
import { getProducts } from "@/services/service-products";
import { ProductCarousel } from "./product-carousel";

interface ProductCarouselRenderProps {
	category: number;
	categoryUrlKey: string;
	categoryName?: string;
	itemsPerView?: number;
}

const ProductCarouselRender = async ({
	category,
	categoryUrlKey,
	categoryName,
	itemsPerView,
}: ProductCarouselRenderProps) => {
	try {
		const products = await getProducts(category);

		return (
			<ProductCarousel
				categoryName={categoryName}
				categoryUrl={categoryUrlKey}
				itemsPerView={itemsPerView ?? 4}
				products={products}
			/>
		);
	} catch (error) {
		return <ProductListError error={error} />;
	}
};

export { ProductCarouselRender, type ProductCarouselRenderProps };
