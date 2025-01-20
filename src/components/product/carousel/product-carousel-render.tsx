import { getProducts } from "@/services/service-products";
import { Suspense } from "react";
import { ProductCarousel } from "./product-carousel";

interface ProductCarouselRenderProps {
	productId: number;
}

const ProductCarouselRender = async ({
	productId,
}: ProductCarouselRenderProps) => {
	const data = await getProducts(productId);
	return (
		<ProductCarousel
			products={data}
			categoryUrl="teste"
		/>
	);
};

export { ProductCarouselRender, type ProductCarouselRenderProps };
