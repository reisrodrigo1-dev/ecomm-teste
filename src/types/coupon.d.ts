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
