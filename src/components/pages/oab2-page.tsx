import { CategoryNames, FrontendId } from "@/data/course-data";
import { ProductHeader } from "../product/header/product-header";
import { CourseAttributes } from "./attributes/course-attributes";

interface CourseOab2PageProps {
	product: Product;
}

const CourseOab2Page = ({ product }: CourseOab2PageProps) => {
	return (
		<div>
			<ProductHeader
				frontType={FrontendId.OAB2}
				productName={product?.Name}
				categoryTitle={CategoryNames.OAB2}
				coordinatorImage={
					product.ProductImageDetailsUrl || product.CourseCoordinatorUrl
				}
				className="bg-course-oab-gradient-secondary"
			/>
			<div className="contain pt-10">
				<CourseAttributes
					ProductEcommerceAttributes={product.ProductEcommerceAttributes}
				/>
			</div>
		</div>
	);
};

export { CourseOab2Page };
