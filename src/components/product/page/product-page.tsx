import { AccordionMarkdown } from "@/components/accordion/accordion-markdown";
import { ButtonLead } from "@/components/buttons/button-lead";
import { ProductAbout } from "@/components/product/about/product-about";
import { ProductCardFloating } from "@/components/product/card/product-card-floating";
import { ProductHeader } from "@/components/product/header/product-header";
import { TeacherCarousel } from "@/components/teacher/teacher-carousel";
import { productsInfo } from "@/constants/common/commom-products-data";

interface ProductPageProps {
	product: Product;
}

const ProductPage = ({ product }: ProductPageProps) => {
	return (
		<div className="col items-center">
			<ProductHeader items={product} />
			<div className="contain p-10 px-20">
				<div className="col w-max">
					<section className="col justify-start gap-10">
						<ProductAbout description={product.ShortDescription} />
						{product.DescriptionFileUrl && (
							<ButtonLead
								item={product}
								captureLead={product.ProductLeadCapture?.Active}
							/>
						)}
					</section>
					{product.Teachers.length > 0 && (
						<section className="col w-auto py-10">
							<p className="font-medium text-2xl">Conheça os professores</p>
							<TeacherCarousel teachers={product.Teachers} />
						</section>
					)}
					<section className="mt-10 w-auto">
						<AccordionMarkdown
							backgroundColor="background"
							items={productsInfo}
						/>
					</section>
				</div>
				<div className="flex flex-1 justify-center pl-3">
					<ProductCardFloating product={product} />
				</div>
			</div>
		</div>
	);
};

export { ProductPage, type ProductPageProps };
