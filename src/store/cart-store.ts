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

				if (fetchedProducts.Items.length > 0) {
					const filtered = fetchedProducts.Items.filter(
						(item) => item.OrderItemProductLevelId === 1,
					);

					set((state) => {
						return {
							orderId: fetchedProducts.OrderId,
							products: [...state.products, ...filtered],
						};
					});
				}

				get().updateSubtotal();
			},

			orderId: null,

			resetCart: () => {
				set({ products: [], subtotal: 0, total: 0 });
				return;
			},

			addCartItem: async (product: CartProduct) => {
				set((state) => {
					const productExist = state.products.find(
						(tmpProduct) => tmpProduct.SKU === product.SKU,
					);

					if (!productExist) {
						addCartItems([
							{
								...product,
								price: product.SpecialPrice,
								qty: 1,
								name: product.Name,
								imgUrl: product.SmallImageUrl,
							},
						]);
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
