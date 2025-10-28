"use client";
import { productGroup } from "@/constants/products-data";
import { isPmg, priceBr } from "@/lib/utils";
import { useCart } from "@/store/cart-store";
import { X } from "lucide-react";
import Image from "next/image";
import { Button } from "../ui/button";

interface CheckoutProductCardProps {
	product: Product;
}

const CheckoutProductCard = ({ product }: CheckoutProductCardProps) => {
	const { SmallImageUrl, Name, SpecialPrice, SKU } = product;
	const { deleteCartItems } = useCart();

	const handleDeleteItem = async () => await deleteCartItems(SKU);

	const productPmg =
		isPmg(product) &&
		product.Children.find(
			(item) => item.Selected && item.ProductGroupId !== productGroup.PMG,
		);

	const price = productPmg ? productPmg.SpecialPrice : SpecialPrice;

	return (
		<div className="col relative flex w-full max-w-[310px] gap-5 overflow-hidden rounded-2xl border border-accent-foreground/10 shadow-lg md:max-w-none md:flex-row">
			<picture className="relative h-[150px] w-full md:max-w-[250px]">
				<Image
					fill
					className="object-fill md:object-fill"
					alt={Name}
					src={SmallImageUrl}
				/>
			</picture>
			<div className="flex w-full py-3">
				<div className="col justify-center gap-4 p-4 md:justify-around md:gap-0 md:p-0">
					<h2 className="text-wrap">{Name}</h2>
					<span className="text-accent-primary">
						{price > 0 && priceBr(price)}
						{price <= 0 && "GRÁTIS!"}
					</span>
				</div>
				<div className="absolute top-0 right-0 flex flex-1 justify-end p-2 md:static">
					<Button
						variant={"ghost"}
						onClick={handleDeleteItem}
					>
						<X size={18} />
					</Button>
				</div>
			</div>
		</div>
	);
};

export { CheckoutProductCard, type CheckoutProductCardProps };
