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
				size={{ height: 200, width: 550 }}
				frontType={FrontendType.OAB2}
				productName={product?.Name}
				categoryTitle={CategoryNames.OAB2}
				coordinatorImage={
					product.ProductImageDetailsUrl || product.CourseCoordinatorUrl
				}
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
