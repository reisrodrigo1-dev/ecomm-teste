import { ProductAbout } from "@/components/product/about/product-about";
import { ProductCardFloating } from "@/components/product/card/product-card-floating";
import { ProductHeader } from "@/components/product/header/product-header";
import { TeacherCarousel } from "@/components/teacher/teacher-carousel";
import type { CategoryNames } from "@/constants/products-data";

interface ProductPageProps {
	product: Product;
}

const ProductPage = ({ product }: ProductPageProps) => {
	return (
		<div className="col items-center">
			<ProductHeader items={product} />
			<div className="contain overflow-hidden p-10 px-20">
				<div className="col">
					<section className="flex w-max justify-start">
						<ProductAbout description={product.ShortDescription} />
					</section>
					<section className="flex w-auto py-20">
						<TeacherCarousel teachers={product.Teachers} />
					</section>
				</div>
				<section className=" top-50 z-20 flex-1">
					<ProductCardFloating item={product} />
				</section>
			</div>
		</div>
	);
};

export { ProductPage, type ProductPageProps };
