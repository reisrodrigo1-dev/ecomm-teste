"use server";
import { env } from "@/env";
import serviceSession from "@/services/service-session";
import { getToken } from "./service-token";

const couponServiceLogged = async ({
	coupon,
	orderId,
}: {
	orderId: number;
	coupon: string;
}): Promise<Coupon["checkoutDetails"]["DiscountAmount"]> => {
	const session = await serviceSession();
	const response = await fetch(
		`${env.API_ECOMM_PREFIX}/Coupons/ValidCoupon?OrderId=${orderId}&CouponName=${coupon}`,
		{ headers: { Authorization: `Bearer ${session?.user.Token}` } },
	);

	const { DiscountAmount }: Coupon["checkoutDetails"] = await response.json();

	return DiscountAmount;
};

const couponServiceNotLogged = async ({
	urlkeys,
	coupon,
}: {
	urlkeys: string[];
	coupon: string;
}): Promise<Coupon["checkoutDetails"]["DiscountAmount"]> => {
	const token = await getToken();
	const promise = urlkeys.map((item) =>
		fetch(
			`${env.API_ECOMM_PREFIX}/Coupons/CheckCoupon?urlKey=${item}&couponName=${coupon}`,
			{ headers: { Authorization: `Bearer ${token}` } },
		),
	);

	const res = await Promise.all(promise);

	const jsonPromises = res.map(async (r) => r.ok && (await r.json()));
	const values: Coupon["checkoutDetails"][] = await Promise.all(jsonPromises);

	const filteredValues = values.filter((i) => i.DiscountAmount > 0);

	const discount = filteredValues.reduce(
		(total, discount) => total + discount.DiscountAmount,
		0,
	);

	console.log(filteredValues, discount);

	return discount;
};

export { couponServiceNotLogged, couponServiceLogged };

// Promise<
// 	Coupon["checkoutDetails"]
// >
