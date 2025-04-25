import { PaymentButton } from "@/components/payment/payment-button";
import { PaymentCoupon } from "./payment-coupon";
import { PaymentDetails } from "./payment-details";
import { memo } from "react";

const PaymentCard = memo(() => {
	return (
		<div className="card h-max w-full max-w-80 gap-4 rounded-xl">
			<PaymentDetails />
			<PaymentCoupon />
			<PaymentButton />
		</div>
	);
});

export { PaymentCard };
