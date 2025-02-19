"use client";
import { priceBr } from "@/lib/utils";
import { useCart } from "@/store/cart-store";
import { X } from "lucide-react";
import Image from "next/image";
import { Button } from "../ui/button";

interface CheckoutProductCardProps {
	product: CartProduct;
}

const CheckoutProductCard = ({ product }: CheckoutProductCardProps) => {
	const { SmallImageUrl: img, Name, SpecialPrice, SKU } = product;
	const { deleteCartItems } = useCart();

	const handleDeleteItem = () => {
		deleteCartItems(SKU);
	};

	return (
		<div className="flex w-full gap-5 overflow-hidden rounded-2xl border border-accent-foreground/10 shadow-lg">
			<Image
				width={210}
				height={140}
				alt={Name}
				src={img}
			/>
			<div className="col justify-center ">
				<h2>{Name}</h2>
				<span>{priceBr(SpecialPrice)}</span>
			</div>
			<div className="flex flex-1 justify-end p-2">
				<Button
					className=""
					variant={"ghost"}
					onClick={handleDeleteItem}
				>
					<X size={18} />
				</Button>
			</div>
		</div>
	);
};

export { CheckoutProductCard, type CheckoutProductCardProps };
