import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { useCart } from "./cart-store";

const useCoupon = create<CouponStore>()(
	persist(
		(set, get) => ({
			Coupon: "",
			isPixSelected: false,
			pixDiscountPercentage: 3,
			DiscountAmount: 0,
			handlePixDiscount: () => {
				set({ isPixSelected: !get().isPixSelected });
				useCart.getState().updateSubtotal();
			},
			resetCoupon: () => {
				set({ DiscountAmount: 0, Coupon: "" });
				useCart.getState().updateSubtotal();
			},

			setCoupon: async ({ DiscountAmount, Coupon }) => {
				set({ DiscountAmount, Coupon });
				useCart.getState().updateSubtotal();
			},
		}),
		{
			name: "coupon-storage",
			partialize: (state) => ({ Coupon: state.Coupon }),
			storage: createJSONStorage(() => sessionStorage),
		},
	),
);

export { useCoupon };
