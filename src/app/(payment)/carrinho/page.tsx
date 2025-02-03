import { ProductCard } from "@/components/product/card/product-card";
import { productMock } from "@/constants/mocks/product-mock";

interface PageProps { }

export default function CarrinhoPage(props: PageProps) {
	return (
		<div className="text-primary">
			<ProductCard product={productMock} />
		</div>
	);
}
