"use client";
import { priceBr } from "@/lib/utils";
import { useCart } from "@/store/cart-store";
import { useCoupon } from "@/store/coupon-store";
import { useEffect } from "react";
import { Separator } from "../ui/separator";

interface PaymentCardProps {}

const PaymentDetails = (_props: PaymentCardProps) => {
	const { DiscountAmount, resetCoupon, isPixSelected, pixDiscountPercentage } =
		useCoupon();
	const { subtotal, total, products } = useCart();

	useEffect(() => {
		resetCoupon();
	}, [resetCoupon]);

	if (!products) return null;

	// Logic pix

	// const discount = isPixSelected
	// 	? DiscountAmount + (pixDiscountPercentage / 100) * total
	// 	: DiscountAmount;

	const discount = DiscountAmount;

	return (
		<div className="col gap-4 [&>div]:flex [&>div]:gap-4 [&_div_p]:flex-1 [&_div_p]:text-gray-400">
			{/* <div>
				<h3 className="text-green-600/60 text-xs">
					Pagando no pix você ganha 3% de desconto!
				</h3>
			</div> */}
			<div>
				<p>Subtotal:</p>
				<h3>{priceBr(subtotal)}</h3>
				{/* {DiscountAmount <= 0 && !isPixSelected && <h3>{priceBr(subtotal)}</h3>}
				{(DiscountAmount > 0 || isPixSelected) && (
					<s className="text-red-800">{priceBr(subtotal)}</s>
				)} */}
			</div>
			<div>
				<p>Cupom:</p>
				<h3>{priceBr(discount)}</h3>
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
