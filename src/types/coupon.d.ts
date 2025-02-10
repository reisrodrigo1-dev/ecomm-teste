interface Coupon {
	couponValue: number;
	couponText: string;
	checkoutDetails: {
		CouponName: string;
		Total: number;
		TotalOrder: number;
		DiscountAmount: number;
	};
}

//Object { CouponName: "MC3OFF", TotalOrder: 1747.77, DiscountAmount: 52.4331, Total: 1695.3369 }
