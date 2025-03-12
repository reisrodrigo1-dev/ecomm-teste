import { CourseAttributes } from "@/components/pages/attributes/course-attributes";
import { Button } from "@/components/ui/button";
import { colorMap } from "@/constants/products-data";
import { cn, priceBr } from "@/lib/utils";

interface ProductCardFloatingProps {
	item: Product;
}

const ProductCardFloating = ({ item }: ProductCardFloatingProps) => {
	const buttonColor = colorMap[item.ApiEcommerceFrontEndTypes] || null;

	return (
		<div className="col sticky top-40 h-max gap-5 rounded-2xl bg-muted p-5 px-10 shadow-black/25 shadow-md">
			<span>
				de <s>{priceBr(item.Price)}</s> por {priceBr(item.SpecialPrice)}
			</span>
			<h4 className="text-4xl ">12x de {priceBr(item.SpecialPrice / 12)}</h4>
			<Button className={cn("text-xl", buttonColor)}>Inscreva-se agora</Button>
			<CourseAttributes
				ProductEcommerceAttributes={item.ProductEcommerceAttributes}
			/>
			<i className="font-thin text-xs">SKU: {item.SKU}</i>
		</div>
	);
};

export { ProductCardFloating };
