interface CouponStore {
	coupon: string;
	DiscountAmount: number;
	resetCoupon: () => void;
	setCoupon: ({ DiscountAmount }: { DiscountAmount: number }) => void;
}
