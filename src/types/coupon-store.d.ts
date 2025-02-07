interface CouponStore {
	coupon: string;
	checkoutDetails: Pick<Coupon["checkoutDetails"], "Total" | "DiscountAmount">;
	resetCoupon: () => void;
	setCoupon: ({
		coupon,
		urlkeys,
	}: { urlkeys: string[]; coupon: string }) => void;
}
