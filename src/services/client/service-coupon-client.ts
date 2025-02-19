import {
	couponServiceLogged,
	couponServiceNotLogged,
} from "@/services/service-coupon";
import { useMutation } from "@tanstack/react-query";
import type { SessionContextValue } from "next-auth/react";

interface CouponService {
	coupon: string;
	urlkeys: string[];
	orderId: number;
}

const notLoggedCoupon = async ({
	coupon,
	urlkeys,
}: Pick<CouponService, "coupon" | "urlkeys">) =>
	await couponServiceNotLogged({
		coupon,
		urlkeys,
	});

const loggedCoupon = async ({
	coupon,
	orderId,
}: Pick<CouponService, "orderId" | "coupon">) =>
	await couponServiceLogged({
		orderId,
		coupon,
	});

const useCouponService = ({
	session,
	coupon,
}: { session: SessionContextValue; coupon: CouponService }) =>
	useMutation({
		mutationKey: ["set-coupon"],
		mutationFn: async () => {
			switch (session.status) {
				case "authenticated":
					try {
						const discount = await loggedCoupon();
						setCoupon({ DiscountAmount: discount });
						if (startTimer) timerRef.current?.restart();

						if (!startTimer) {
							setStartTimer(true);
							timerRef.current?.start();
						}
						return toast.success("Cupom aplicado!");
					} catch {
						return toast.error("Cupom indisponível");
					}
				case "unauthenticated":
					try {
						const discount = await notLoggedCoupon();
						setCoupon({ DiscountAmount: discount });
						if (startTimer) timerRef.current?.restart();

						if (!startTimer) {
							setStartTimer(true);
							timerRef.current?.start();
						}
						return toast.success("Cupom aplicado!");
					} catch {
						return toast.error("Cupom indisponível");
					}
				default:
					return toast.error("Cupom indisponível");
			}
		},
	});
