import { PaymentCoupon } from "./payment-coupon";
import { PaymentDetails } from "./payment-details";

const PaymentCard = () => {
	// const {
	// 	coupon: { couponText, couponValue, coupons },
	// 	handleCoupon: addCoupon,
	// } = useStore();

	// const { data: session } = useSession();

	// const handleCoupon = async () => {
	// 	try {
	// 		const orderId = 20325;
	// 		const response = await fetch(
	// 			`${env.API_ECOMM_PREFIX}/Coupons/ValidCoupon?OrderId=${orderId}&CouponName=${couponValue}`,
	// 			{
	// 				headers: { Authorization: `Bearer ${session?.user?.Token}` },
	// 			},
	// 		);
	// 		const data: ICoupon["coupons"] = await response.json();

	// 		addCoupon({ couponValue, coupons: data, couponText: "Cupom inserido!" });
	// 	} catch (e) {
	// 		addCoupon({ couponValue, coupons, couponText: "Cupom inválido" });
	// 	}
	// };

	const coupon = { TotalOrder: 100, DiscountAmount: 20, Total: 80 };

	return (
		<div className="card w-full max-w-80 gap-4 rounded-xl">
			<PaymentDetails
				discountAmount={10}
				total={200}
				totalOrder={200}
			/>
			<PaymentCoupon />
		</div>
	);
};

export { PaymentCard };
