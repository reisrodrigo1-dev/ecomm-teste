interface CouponStore {
	Coupon: string;
	DiscountAmount: number;
	resetCoupon: () => void;
	setCoupon: ({
		DiscountAmount,
		Coupon,
	}: { DiscountAmount: number; Coupon: string }) => void;
}
