"use client";
import { CheckoutProductCard } from "@/components/checkout/checkout-product-card";
import { CouponSurprise } from "@/components/coupon/coupon-surprise";
import { useCart } from "@/store/cart-store";
import { useCoupon } from "@/store/coupon-store";
import { useEffect } from "react";

export default function CarrinhoPage() {
	const { products } = useCart();

	const { resetCoupon, couponName } = useCoupon();

	// biome-ignore lint/correctness/useExhaustiveDependencies: <explanation>
	useEffect(() => {
		if (couponName) resetCoupon();
	}, []);

	return (
		<div className="col relative gap-4 text-primary">
			{products.length <= 0 && "Não há items em seu carrinho."}
			{products.length > 0 && <CouponSurprise />}
			{products.map((product) => (
				<CheckoutProductCard
					product={product}
					key={product.SKU}
				/>
			))}
		</div>
	);
}
