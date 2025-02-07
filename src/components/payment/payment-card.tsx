"use client";
import { useCart } from "@/store/cart-store";
import { useCoupon } from "@/store/coupon-store";
import { PaymentCoupon } from "./payment-coupon";
import { PaymentDetails } from "./payment-details";

const PaymentCard = () => {
	const { checkoutDetails } = useCoupon();
	const { fullPrice, products } = useCart();

	if (!checkoutDetails && !fullPrice) return null;

	return (
		<div className="card w-full max-w-80 gap-4 rounded-xl">
			<PaymentDetails
				total={checkoutDetails.Total ? checkoutDetails.Total : fullPrice}
				totalOrder={fullPrice}
				discountAmount={checkoutDetails.DiscountAmount}
			/>
			<PaymentCoupon />
		</div>
	);
};

export { PaymentCard };
