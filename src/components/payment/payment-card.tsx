import { useCart } from "@/store/cart-store";
import { PaymentCoupon } from "./payment-coupon";
import { PaymentDetails } from "./payment-details";

const PaymentCard = () => {
	return (
		<div className="card h-max w-full max-w-80 gap-4 rounded-xl">
			<PaymentDetails />
			<PaymentCoupon />
		</div>
	);
};

export { PaymentCard };
