import { CategoryNames, FrontendType } from "@/constants/products-data";
import { notFound } from "next/navigation";
import { Description } from "../description/description";
import { ProductHeader } from "../product/header/product-header";
import { CourseAttributes } from "./attributes/course-attributes";
import { Differential } from "./differential/differential";

interface ContestPageProps {
	product: Product;
}

const ContestPage = ({ product }: ContestPageProps) => {
	if (product.ApiEcommerceFrontEndTypes !== FrontendType.CONT)
		notFound()
	return (
		<div>
			<ProductHeader
				size={{ height: 0, width: 0 }}
				items={{ ...product }}
				categoryTitle={CategoryNames.CONT}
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
