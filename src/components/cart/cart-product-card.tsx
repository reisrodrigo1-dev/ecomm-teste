"use client";
import { categoryUrlKeysMap } from "@/constants/products-data";
import { priceBr } from "@/lib/utils";
import { useCart } from "@/store/cart-store";
import { X } from "lucide-react";
import Image from "next/image";

const CartProductCard = ({ product }: { product: CartProduct }) => {
	const { Name, SpecialPrice, SmallImageUrl: img, SKU } = product;
	const { deleteCartItems } = useCart();
	const _route = () => {
		return categoryUrlKeysMap[product.ApiEcommerceFrontEndTypes] || "default";
	};

	const handleDeleteItem = () => {
		deleteCartItems(SKU);
	};

	return (
		<div className="flex w-full items-start gap-5 py-3 first:pt-0 last:pb-0">
			<Image
				priority
				className=" rounded-lg"
				alt={Name}
				src={img}
				height={100}
				width={100}
				title={Name}
				loading="eager"
			/>
			<div className="col gap-2">
				<h2
					title={Name}
					className="line-clamp-1 font-semibold text-muted-foreground"
				>
					{Name}
				</h2>
				<h3 className="text-accent-primary text-sm">{priceBr(SpecialPrice)}</h3>
			</div>
			<button
				type="button"
				className="cursor-pointer rounded-2xl p-2 hover:bg-accent"
				onClick={handleDeleteItem}
			>
				<X size={12} />
			</button>
		</div>
	);
};

export { CartProductCard };
