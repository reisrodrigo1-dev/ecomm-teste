interface CouponStore {
	Coupon: string;
	isPixSelected: boolean;
	DiscountAmount: number;
	resetCoupon: () => void;
	handlePixDiscount: () => void;
	setCoupon: ({
		DiscountAmount,
		Coupon,
	}: { DiscountAmount: number; Coupon: string }) => void;
}
