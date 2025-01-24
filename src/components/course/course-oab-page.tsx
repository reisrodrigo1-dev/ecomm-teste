import { CategoryNames, FrontendId } from "@/data/course-data";
import { ProductHeader } from "../product/header/product-header";
import { RaSeal } from "../special/ra-seal";
import { CourseAttributes } from "./attributes/course-attributes";

interface CourseOabPageProps {
	product: Product;
}

const CourseOabPage = ({ product }: CourseOabPageProps) => {
	return (
		<div>
			<ProductHeader
				frontType={FrontendId.OAB}
				productName={product?.Name}
				categoryTitle={CategoryNames.OAB}
				coordinatorImage={product.ProductImageDetailsUrl}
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

export { CourseOabPage, type CourseOabPageProps };
