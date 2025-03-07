import { ProductAbout } from "@/components/product/about/product-about";
import { ProductCardFloating } from "@/components/product/card/product-card-floating";
import { ProductHeader } from "@/components/product/header/product-header";
import { CategoryNames } from "@/constants/products-data";

interface ProductPageProps {
	product: Product;
}

const ProductPage = ({ product }: ProductPageProps) => {
	return (
		<div className="col items-center">
			<ProductHeader
				categoryTitle={CategoryNames.OAB}
				items={product}
			/>
			<div className="contain relative items-center justify-center p-10">
				<section className="flex w-full flex-1 justify-start">
					<ProductAbout description={product.ShortDescription} />
				</section>
				<section className="fixed top-50 translate-x-120">
					<ProductCardFloating item={product} />
				</section>
			</div>
		</div>
	);
};

export { ProductPage, type ProductPageProps };
