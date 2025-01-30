import { CategoryNames, FrontendType } from "@/data/products-data";
import { Star } from "@phosphor-icons/react/dist/ssr";
import { notFound } from "next/navigation";
import { ProductHeader } from "../product/header/product-header";
import { RaSeal } from "../special/ra-seal";
import { CourseAttributes } from "./attributes/course-attributes";
import { Differential } from "./differential/differential";

interface OabPageProps {
	product: Product;
}

const OabPage = ({ product }: OabPageProps) => {
	if (product.ApiEcommerceFrontEndTypes !== FrontendType.OAB)
		notFound()
	return (
		<div className="col w-full items-center">
			<ProductHeader
				items={{ ...product }}
				size={{ height: 400, width: 600 }}
				categoryTitle={CategoryNames.OAB}
				className="gradient-oab"
			/>
			<div className="contain col items-center justify-center pt-10">
				<CourseAttributes
					ProductEcommerceAttributes={product.ProductEcommerceAttributes}
				/>
				<div className="my-10 flex">
					<div className="flex flex-1">
						Lorem ipsum dolor sit amet, consectetur adipisicing elit.
						Necessitatibus, est itaque illum, exercitationem officiis alias
						possimus repudiandae vero commodi autem ipsam non tenetur
						dignissimos a dolores esse sit facere repellendus!
					</div>
					<Differential
						title="Exclusivo"
						infos={["teste", "teste"]}
						circleColor="bg-course-oab-gradient-primary"
					/>
				</div>
			</div>
		</div>
	);
};

export { OabPage, type OabPageProps };
