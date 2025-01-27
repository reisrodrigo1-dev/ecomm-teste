import { CategoryNames, FrontendId } from "@/data/course-data";
import { Star } from "@phosphor-icons/react/dist/ssr";
import { ProductHeader } from "../product/header/product-header";
import { RaSeal } from "../special/ra-seal";
import { CourseAttributes } from "./attributes/course-attributes";
import { Differential } from "./differential/differential";

interface CourseOabPageProps {
	product: Product;
}

const CourseOabPage = ({ product }: CourseOabPageProps) => {
	return (
		<div className="col w-full items-center">
			<ProductHeader
				frontType={FrontendId.OAB}
				productName={product?.Name}
				categoryTitle={CategoryNames.OAB}
				coordinatorImage={product.ProductImageDetailsUrl}
				className="gradient-oab"
			/>
			<div className="contain col items-center justify-center pt-10">
				<CourseAttributes
					ProductEcommerceAttributes={product.ProductEcommerceAttributes}
				/>
				<div className="flex">
					<div className="flex flex-1">
						Lorem ipsum dolor sit amet, consectetur adipisicing elit.
						Necessitatibus, est itaque illum, exercitationem officiis alias
						possimus repudiandae vero commodi autem ipsam non tenetur
						dignissimos a dolores esse sit facere repellendus!
					</div>
					<Differential
						title="Exclusivo"
						infos={["teste", "teste"]}
						icon={<Star weight="fill" />}
					/>
				</div>
			</div>
		</div>
	);
};

export { CourseOabPage, type CourseOabPageProps };
