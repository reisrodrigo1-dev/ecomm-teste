'use server'
import { env } from "@/env";
import { getToken } from "./service-token";

const couponService = async ({
	orderId,
	urlkeys,
	couponName,
}: {
	orderId?: number;
	urlkeys: string[];
	couponName: string;
}): Promise<Pick<Coupon["checkoutDetails"], "DiscountAmount">> => {
	const token = await getToken();
	const promise = urlkeys.map((item) =>
		fetch(
			`${env.API_ECOMM_PREFIX}/Coupons/CheckCoupon?urlKey=${item}&couponName=${couponName}`,
			{ headers: { Authorization: `Bearer ${token}` } },
		),
	);


	const res = await Promise.all(promise);
	const jsonPromises = res.map(async (r) => await r.json());
	const values: Coupon["checkoutDetails"][] = await Promise.all(jsonPromises);

	const discount = values.reduce(
		(total, discount) => total + discount.DiscountAmount,
		0,
	);

	return {
		DiscountAmount: discount,
	};
};

export { couponService };

// Promise<
// 	Coupon["checkoutDetails"]
// >
