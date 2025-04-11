"use server";
import serviceSession from "@/services/service-session";
import { getToken } from "./service-token";
import { API_URL } from "@/env/server";

const couponServiceLogged = async ({
	coupon,
	orderId,
}: {
	orderId: number;
	coupon: string;
}): Promise<Coupon["checkoutDetails"]["DiscountAmount"]> => {
	const session = await serviceSession();
	const response = await fetch(
		`${API_URL}/Coupons/ValidCoupon?OrderId=${orderId}&CouponName=${coupon}`,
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
			`${API_URL}/Coupons/CheckCoupon?urlKey=${item}&couponName=${coupon}`,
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

	return discount;
};

export { couponServiceNotLogged, couponServiceLogged };
