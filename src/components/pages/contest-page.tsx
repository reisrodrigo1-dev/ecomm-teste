import { CategoryNames, FrontendType } from "@/data/products-data";
import { ProductHeader } from "../product/header/product-header";
import { CourseAttributes } from "./attributes/course-attributes";

interface ContestPageProps {
	product: Product;
}

const ContestPage = ({ product }: ContestPageProps) => {
	if (product.ApiEcommerceFrontEndTypes !== FrontendType.CONT)
		throw Error("Curso não encontrado");
	return (
		<div>
			<ProductHeader
				size={{ height: 0, width: 0 }}
				frontType={FrontendType.CONT}
				productName={product?.Name}
				categoryTitle={CategoryNames.CONT}
				coordinatorImage={
					product.ProductImageDetailsUrl || product.CourseCoordinatorUrl || ""
				}
				className="gradient-contests"
			/>
			<div className="contain pt-10">
				<CourseAttributes
					ProductEcommerceAttributes={product.ProductEcommerceAttributes}
				/>
			</div>
		</div>
	);
};

export { ContestPage };
