import { CategoryNames, FrontendType } from "@/data/products-data";
import { ProductHeader } from "../product/header/product-header";
import { CourseAttributes } from "./attributes/course-attributes";

interface AtualizacaoPageProps {
	product: Product;
}

const AtualizacaoPage = ({ product }: AtualizacaoPageProps) => {
	if (product.ApiEcommerceFrontEndTypes !== FrontendType.PRACT)
		throw Error("Curso não encontrado");
	return (
		<div className="col w-full items-center">
			<ProductHeader
				size={{ width: 400, height: 300 }}
				frontType={FrontendType.PRACT}
				productName={product?.Name}
				categoryTitle={CategoryNames.PRACT}
				coordinatorImage={
					product.ProductImageDetailsUrl ?? product.CourseCoordinatorUrl
				}
				className="gradient-practical"
			/>
			<div className="contain items-center justify-center pt-10">
				<CourseAttributes
					ProductEcommerceAttributes={product.ProductEcommerceAttributes}
				/>
			</div>
		</div>
	);
};

export { AtualizacaoPage, type AtualizacaoPageProps };
