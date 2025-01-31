import { getProducts } from "@/services/service-products";
import { Suspense } from "react";
import { ProductCarousel } from "./product-carousel";

interface ProductCarouselRenderProps {
	category: number;
	categoryUrlKey: string;
	categoryName?: string
}

const ProductCarouselRender = async ({
	category,
	categoryUrlKey,
	categoryName
}: ProductCarouselRenderProps) => {
	const data = await getProducts(category);
	return (

		<ProductCarousel
			categoryName={categoryName}
			products={data}
			categoryUrl={categoryUrlKey}
		/>
	);
};

export { ProductCarouselRender, type ProductCarouselRenderProps };
