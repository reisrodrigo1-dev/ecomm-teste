import { ButtonLead } from "@/components/buttons/button-lead";
import { ProductAbout } from "@/components/product/about/product-about";
import { ProductCardFloating } from "@/components/product/card/product-card-floating";
import { ProductHeader } from "@/components/product/header/product-header";
import { TeacherCarousel } from "@/components/teacher/teacher-carousel";
import { Button } from "@/components/ui/button";
import { type CategoryNames, colorMap } from "@/constants/products-data";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { ProductInfo } from "../info/product-info";

interface ProductPageProps {
	product: Product;
}

const ProductPage = ({ product }: ProductPageProps) => {
	return (
		<div className="col items-center">
			<ProductHeader items={product} />
			<div className="contain relative h-full p-10 px-20">
				<div className="col">
					<section className="col w-max justify-start gap-10">
						<ProductAbout description={product.ShortDescription} />
						{product.DescriptionFileUrl && (
							<ButtonLead
								item={product}
								captureLead={product.ProductLeadCapture.Active}
							/>
						)}
					</section>
					<section className="flex w-auto py-10">
						<TeacherCarousel teachers={product.Teachers} />
					</section>
					<section className="w-auto">
						<ProductInfo />
					</section>
				</div>
				<section className="relative flex w-full flex-1 justify-center p-10">
					<ProductCardFloating item={product} />
				</section>
			</div>
		</div>
	);
};

export { ProductPage, type ProductPageProps };
