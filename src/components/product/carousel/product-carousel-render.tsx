import { getProducts } from "@/services/service-products";
import { ProductCarousel } from "./product-carousel";
import Link from "next/link";
import { ProductListError } from "@/components/product/errors/product-list-error";

interface ProductCarouselRenderProps {
	category: number;
	categoryUrlKey: string;
	categoryName?: string;
}

const ProductCarouselRender = async ({
	category,
	categoryUrlKey,
	categoryName,
}: ProductCarouselRenderProps) => {
	try {
		const products = await getProducts(category);

		return (
			<ProductCarousel
				categoryName={categoryName}
				products={products}
				categoryUrl={categoryUrlKey}
			/>
		);
	} catch (error) {
		return <ProductListError error={error} />;
	}
};

export { ProductCarouselRender, type ProductCarouselRenderProps };
