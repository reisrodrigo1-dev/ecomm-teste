import {
	addCartItems,
	deleteCartItem,
	fetchCartItems,
} from "@/services/service-cart";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { useCoupon } from "./coupon-store";

const useCart = create<Cart>()(
	persist(
		(set, get) => ({
			products: [],
			subtotal: 0,
			total: 0, // Initialize as 0, will be calculated in updateSubtotal
			orderId: null,

			updateSubtotal: () => {
				set((state) => {
					const newSubtotal = state.products.reduce(
						(total, product) => total + product.SpecialPrice,
						0,
					);

					return {
						subtotal: newSubtotal,
						total: newSubtotal - useCoupon.getState().DiscountAmount,
					};
				});
			},

			deleteCartItems: async (sku: string) => {
				set((state) => ({
					products: state.products.filter((item) => item.SKU !== sku),
				}));

				const orderId = get().orderId;

				if (orderId) {
					await deleteCartItem({ orderId: orderId, sku: sku });
				}
				get().updateSubtotal();
			},

			fetchCartItems: async () => {
				const fetchedProducts = await fetchCartItems();

				if (fetchedProducts.Items.length === 0) {
					get().resetCart();
				}

				if (fetchedProducts.Items.length > 0) {
					const filteredByProductLevel = fetchedProducts.Items.filter(
						(item) =>
							item.OrderItemProductLevelId === 1 &&
							!get().products.some(
								(insertedItem) => item.SKU === insertedItem.SKU,
							),
					);

					set((state) => ({
						orderId: fetchedProducts.OrderId,
						products: [...state.products, ...filteredByProductLevel],
					}));
				}

				get().updateSubtotal();
			},

			resetCart: () => {
				set({ products: [], subtotal: 0, total: 0 });
				return;
			},

			addCartItem: async (product: CartProduct) => {
				set((state) => {
					return {
						products: [...state.products, { ...product }],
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
