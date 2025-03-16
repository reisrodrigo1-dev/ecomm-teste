"use client";
import { priceBr } from "@/lib/utils";
import { useCart } from "@/store/cart-store";
import { useCoupon } from "@/store/coupon-store";
import { useEffect } from "react";
import { Separator } from "../ui/separator";

interface PaymentCardProps {}

const PaymentDetails = (_props: PaymentCardProps) => {
	const { DiscountAmount, resetCoupon } = useCoupon();
	const { subtotal, total, products } = useCart();

	useEffect(() => {
		resetCoupon();
	}, [resetCoupon]);

	if (!products) return null;

	return (
		<div className="col gap-4 [&>div]:flex [&>div]:gap-4 [&_div_p]:flex-1 [&_div_p]:text-gray-400">
			<div>
				<p>Subtotal:</p>
				{DiscountAmount <= 0 && <h3>{priceBr(subtotal)}</h3>}
				{DiscountAmount > 0 && (
					<s className="text-red-800">{priceBr(subtotal)}</s>
				)}
			</div>
			<div>
				<p>Cupom:</p>
				<h3>{priceBr(DiscountAmount)}</h3>
			</div>
			<Separator />
			<div>
				<p>Total:</p>
				<h3>{priceBr(total)}</h3>
			</div>
		</div>
	);
};

export { PaymentDetails, type PaymentCardProps };
