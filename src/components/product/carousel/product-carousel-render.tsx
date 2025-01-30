import { getProducts } from "@/services/service-products";
import { Suspense } from "react";
import { ProductCarousel } from "./product-carousel";

interface ProductCarouselRenderProps {
	category: number;
	categoryUrlKey: string
}

const ProductCarouselRender = async ({
	category,
	categoryUrlKey
}: ProductCarouselRenderProps) => {
	const data = await getProducts(category);
	return (
		<ProductCarousel
			products={data}
			categoryUrl={categoryUrlKey}
		/>
	);
};

export { ProductCarouselRender, type ProductCarouselRenderProps };
