"use client";
import { priceBr } from "@/lib/utils";
import { Card, CardHeader, CardTitle } from "../ui/card";
import { Separator } from "../ui/separator";
import { PaymentCoupon } from "./payment-coupon";

interface PaymentCardProps {
	totalOrder: number;
	discountAmount: number;
	total: number;
}

const PaymentDetails = ({
	discountAmount,
	total,
	totalOrder,
}: PaymentCardProps) => {
	return (
		<div className="col gap-4 [&>div]:flex [&>div]:gap-4 [&_div_p]:flex-1 [&_div_p]:text-gray-400">
			<div>
				<p>Subtotal:</p>
				<h3>{priceBr(totalOrder) || 0}</h3>
			</div>
			<div>
				<p>Cupom:</p>
				<h3>{priceBr(discountAmount)}</h3>
			</div>
			<Separator />
			<div>
				<p>Total:</p>
				<h3>{priceBr(total) || 0}</h3>
			</div>
		</div>
	);
};

export { PaymentDetails, type PaymentCardProps };
