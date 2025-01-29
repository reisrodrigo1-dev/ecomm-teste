import { CategoryNames, FrontendType } from "@/data/products-data";
import { ProductHeader } from "../product/header/product-header";
import { CourseAttributes } from "./attributes/course-attributes";

interface PosPageProps {
	product: Product;
}

const PosPage = ({ product }: PosPageProps) => {
	if (product.ApiEcommerceFrontEndTypes !== FrontendType.POS)
		throw Error("Curso não encontrado");

	return (
		<div>
			<ProductHeader
				items={{ ...product }}
				size={{ height: 250, width: 300 }}
				categoryTitle={CategoryNames.POS}
				className="gradient-pos"
			/>
			<div className="contain pt-10">
				<CourseAttributes
					ProductEcommerceAttributes={product.ProductEcommerceAttributes}
				/>
			</div>
		</div>
	);
};

export { PosPage };
