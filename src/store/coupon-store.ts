import { create } from "zustand";
import { useCart } from "./cart-store";

const useCoupon = create<CouponStore>()((set, _get) => ({
	coupon: "",
	DiscountAmount: 0,
	resetCoupon: () => {
		set({ DiscountAmount: 0 });
		useCart.getState().updateSubtotal();
	},

	setCoupon: async ({ DiscountAmount }) => {
		set({ DiscountAmount });
		useCart.getState().updateSubtotal();
	},
}));

export { useCoupon };
