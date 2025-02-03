import { CategoryNames, FrontendType } from "@/constants/products-data";
import { notFound } from "next/navigation";
import { ProductHeader } from "../product/header/product-header";
import { CourseAttributes } from "./attributes/course-attributes";

interface AtualizacaoPageProps {
	product: Product;
}

const AtualizacaoPage = ({ product }: AtualizacaoPageProps) => {
	if (product.ApiEcommerceFrontEndTypes !== FrontendType.PRACT)
		notFound()
	return (
		<div className="col w-full items-center">
			<ProductHeader
				items={{ ...product }}
				size={{ width: 400, height: 300 }}
				categoryTitle={CategoryNames.PRACT}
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
