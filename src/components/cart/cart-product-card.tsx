"use client";

import { Button } from "@/components/ui/button";
import { SheetClose } from "@/components/ui/sheet";
import { categoryUrlKeysMap } from "@/constants/categories-data";
import { productGroup } from "@/constants/products-data";
import { isPmg, priceBr } from "@/lib/utils";
import { useCart } from "@/store/cart-store";
import { X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const CartProductCard = ({ product }: { product: Product }) => {
	const { Name, SpecialPrice, SmallImageUrl: img, SKU, URLKey } = product;
	const { deleteCartItems } = useCart();
	const handleDeleteItem = () => deleteCartItems(SKU);

	const productPmg =
		isPmg(product) &&
		product.Children.find(
			(item) => item.Selected && item.ProductGroupId !== productGroup.PMG,
		);

	const route =
		categoryUrlKeysMap[product.ApiEcommerceFrontEndTypes] || "default";

	const price = productPmg ? productPmg.SpecialPrice : SpecialPrice;

	return (
		<div className="flex w-full items-start rounded-xl bg-accent p-4">
			<SheetClose asChild>
				<Link
					href={`/produto/${route}/${URLKey}`}
					className="flex w-full items-start gap-5 first:pt-0 last:pb-0"
				>
					<Image
						className=" rounded-lg"
						alt={Name}
						src={img}
						height={66}
						width={100}
						title={Name}
						loading="lazy"
					/>
					<div className="col gap-2">
						<h2
							title={Name}
							className="line-clamp-1 font-semibold text-muted-foreground"
						>
							{Name}
						</h2>
						<h3 className="text-accent-primary text-sm">
							{price > 0 && priceBr(price)}
							{!price && "GRÁTIS!"}
						</h3>
					</div>
				</Link>
			</SheetClose>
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
