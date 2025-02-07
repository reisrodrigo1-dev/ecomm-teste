import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

const useCart = create<Cart>()(
	persist(
		(set, get) => ({
			products: [],

			fullPrice: 0,

			// Update prices automatically
			updateFullPrice: () => {
				set((state) => ({
					fullPrice: state.products.reduce(
						(total, product) => total + product.PRICE,
						0,
					),
				}));
			},
			deleteCartItems: () => {},

			//
			fetchCartItems: () => {},
			orderId: null,

			// Function that add an product in cart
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

				// Update the prices
				get().updateFullPrice();
			},
		}),
		{
			name: "cart-storage",
			storage: createJSONStorage(() => sessionStorage),
		},
	),
);

export { useCart };
