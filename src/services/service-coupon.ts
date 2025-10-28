"use server";
import { api } from "@/lib/api";

const couponService = async ({
	coupon,
	orderId,
}: {
	orderId: number;
	coupon: string;
}): Promise<Coupon["checkoutDetails"]["DiscountAmount"]> => {
	const encodedCoupon = encodeURIComponent(coupon.trim());

	const { DiscountAmount } = await api.get<Coupon["checkoutDetails"]>(
		`/Coupons/ValidCoupon?OrderId=${orderId}&CouponName=${encodedCoupon}`,
		{ auth: "session", cacheable: "no-cache", revalidate: false },
	);

	return DiscountAmount;
};

export { couponService };
