import { getProducts } from "@/services/service-products";
import { Suspense } from "react";
import { ProductCarousel } from "./product-carousel";

interface ProductCarouselRenderProps {
	category: number;
}

const ProductCarouselRender = async ({
	category,
}: ProductCarouselRenderProps) => {
	const data = await getProducts(category);
	return (
		<ProductCarousel
			products={data}
			categoryUrl="teste"
		/>
	);
};

export { ProductCarouselRender, type ProductCarouselRenderProps };
