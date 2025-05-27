"use client";
import { CheckoutProductCard } from "@/components/checkout/checkout-product-card";
import { CouponSurprise } from "@/components/coupon/coupon-surprise";
import { useCart } from "@/store/cart-store";
import { useCoupon } from "@/store/coupon-store";
import { useEffect } from "react";

export default function CarrinhoPage() {
	const { products } = useCart();
	const { resetCoupon, Coupon } = useCoupon();

	// biome-ignore lint/correctness/useExhaustiveDependencies: <explanation>
	useEffect(() => {
		if (Coupon) resetCoupon();
	}, []);
	return (
		<div className="col gap-4 text-primary">
			{products.map((product) => (
				<CheckoutProductCard
					product={product}
					key={product.SKU}
				/>
			))}
			<CouponSurprise />
		</div>
	);
}
