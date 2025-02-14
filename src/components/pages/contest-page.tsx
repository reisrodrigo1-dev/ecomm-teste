import { ProductTree } from "@/components/product/tree/product-tree";
import { Button } from "@/components/ui/button";
import { CategoryNames, FrontendType } from "@/constants/products-data";
import { notFound } from "next/navigation";
import { ProductHeader } from "../product/header/product-header";
import { CourseAttributes } from "./attributes/course-attributes";

interface ContestPageProps {
	product: Product;
}

const ContestPage = ({ product }: ContestPageProps) => {
	if (product.ApiEcommerceFrontEndTypes !== FrontendType.CONT) notFound();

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
