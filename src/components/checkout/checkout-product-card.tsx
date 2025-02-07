import { priceBr } from "@/lib/utils";
import Image from "next/image";
import { Button } from "../ui/button";

interface CheckoutProductCardProps {
	product: CartProduct;
}

const CheckoutProductCard = ({ product }: CheckoutProductCardProps) => {
	const { CHILDREN, IMAGE, NAME, PRICE, SKU } = product;
	return (
		<div className="flex w-full gap-5 overflow-hidden rounded-2xl border-2 border-accent-foreground/10 shadow-lg">
			<Image
				width={210}
				height={140}
				alt={NAME}
				src={IMAGE}
			/>
			<div className="col justify-center ">
				<h2>{NAME}</h2>
				<span>{priceBr(PRICE)}</span>
			</div>
		</div>
	);
};

export { CheckoutProductCard, type CheckoutProductCardProps };
