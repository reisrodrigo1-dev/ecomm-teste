import { CategoryNames, FrontendType } from "@/data/products-data";
import { ProductHeader } from "../product/header/product-header";
import { CourseAttributes } from "./attributes/course-attributes";

interface Oab2PageProps {
	product: Product;
}

const Oab2Page = ({ product }: Oab2PageProps) => {
	if (product.ApiEcommerceFrontEndTypes !== FrontendType.OAB2)
		throw Error("Curso não encontrado");
	return (
		<div>
			<ProductHeader
				items={{ ...product }}
				size={{ height: 200, width: 550 }}
				categoryTitle={CategoryNames.OAB2}
				className="gradient-oab"
			/>
			<div className="contain pt-10">
				<CourseAttributes
					ProductEcommerceAttributes={product.ProductEcommerceAttributes}
				/>
			</div>
		</div>
	);
};

export { Oab2Page };
