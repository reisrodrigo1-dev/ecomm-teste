"use client";
import { CheckoutProductCard } from "@/components/checkout/checkout-product-card";
import { useCart } from "@/store/cart-store";

interface PageProps {}

export default function CarrinhoPage(_props: PageProps) {
	const { products } = useCart();
	return (
		<div className="col gap-4 text-primary">
			{products.map((product) => (
				<CheckoutProductCard
					product={product}
					key={product.SKU}
				/>
			))}
		</div>
	);
}
