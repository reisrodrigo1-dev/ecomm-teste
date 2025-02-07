import { couponService } from "@/services/service-coupon";
import { toast } from "sonner";
import { create } from "zustand";
import { useCart } from "./cart-store";

const useCoupon = create<CouponStore>()((set, get) => ({
	coupon: "",
	checkoutDetails: {
		DiscountAmount: 0,
		Total: 0,
	},
	resetCoupon: () => {
		set({
			checkoutDetails: {
				DiscountAmount: 0,
				Total: useCart.getState().fullPrice,
			},
		});
	},

	setCoupon: async ({ urlkeys, coupon }) => {
		try {
			const res = await couponService({
				urlkeys: urlkeys,
				couponName: coupon,
			});
			set({
				checkoutDetails: {
					DiscountAmount: res.DiscountAmount,
					Total: res.Total,
				},
			});

			toast.success("Cupom inserido!");
			return {};
		} catch (e) {
			toast.error("Cupom inválido");
		}
	},
}));

export { useCoupon };
