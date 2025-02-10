import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { useCoupon } from "./coupon-store";

interface Cart {
	products: CartProduct[];
	subtotal: number;
	total: number;
	updateSubtotal: () => void;
	deleteCartItems: (sku: string) => void;
	fetchCartItems: () => void;
	orderId: number | null;
	addCartItem: (product: CartProduct) => void;
}

const useCart = create<Cart>()(
	persist(
		(set, get) => ({
			products: [],
			subtotal: 0,
			total: 0, // Initialize as 0, will be calculated in updateSubtotal

			updateSubtotal: () => {
				set((state) => {
					const newSubtotal = state.products.reduce(
						(total, product) => total + product.Price,
						0,
					);

					return {
						subtotal: newSubtotal,
						total: newSubtotal - useCoupon.getState().DiscountAmount,
					};
				});
			},

			deleteCartItems: (sku: string) => {
				set((state) => ({
					products: state.products.filter((item) => item.SKU !== sku),
				}));
				get().updateSubtotal();
			},

			fetchCartItems: () => {
				// Implement fetch logic here
			},

			orderId: null,

			addCartItem: (product: CartProduct) => {
				set((state) => {
					const productExist = state.products.find(
						(tmpProduct) => tmpProduct.SKU === product.SKU,
					);

					if (!productExist) {
						return { products: [...state.products, { ...product }] };
					}

					return {
						products: state.products.map((tmpProduct) =>
							tmpProduct.SKU === product.SKU ? { ...tmpProduct } : tmpProduct,
						),
					};
				});

				get().updateSubtotal();
			},
		}),
		{
			name: "cart-storage",
			storage: createJSONStorage(() => sessionStorage),
		},
	),
);

export { useCart };
