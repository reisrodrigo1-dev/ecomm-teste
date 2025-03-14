import { toastData } from "@/constants/toast-data";
import { hasPmg } from "@/lib/utils";
import {
	addCartItemService,
	deleteCartItem,
	fetchCartItems,
} from "@/services/service-cart";
import { getProductsCategoriesByUrlKey } from "@/services/service-categories";
import { getSingleProductBySlug } from "@/services/service-products";
import { useProductTree } from "@/store/product-tree-store";
import { toast } from "sonner";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { useCoupon } from "./coupon-store";

const useCart = create<Cart>()(
	persist(
		(set, get) => ({
			products: [],
			subtotal: 0,
			total: 0,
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

				if (!fetchedProducts) return;

				const filteredByProductLevel = fetchedProducts.Items.filter(
					(item) =>
						item.OrderItemProductLevelId === 1 &&
						!get().products.some(
							(insertedItem) => item.SKU === insertedItem.SKU,
						),
				);

				set({
					orderId: fetchedProducts.OrderId,
					products: filteredByProductLevel,
				});

				get().updateSubtotal();
			},

			resetCart: () => {
				set({ products: [], subtotal: 0, total: 0 });
				return;
			},

			addCartItem: async (product: Product) => {
				const alreadyInCart = !!get().products.find(
					(item) => item.SKU === product.SKU,
				);

				if (alreadyInCart)
					return toast.error(toastData.cart.error.duplicateItem);

				const isPmg = hasPmg(product);

				if (isPmg) {
					const singleProduct = await getSingleProductBySlug(product.URLKey);

					useProductTree.getState().addProduct({ product: singleProduct });
					return;
				}

				try {
					await addCartItemService({
						Children: product.Children,
						qty: 1,
						Selected: true,
						SKU: product.SKU,
					});

					get().updateSubtotal();

					set({ products: [...get().products, product] });
					return toast.success(toastData.cart.success);
				} catch {
					return toast.error(toastData.generic.error);
				}
			},
		}),
		{
			name: "cart-storage",
			storage: createJSONStorage(() => localStorage),
		},
	),
);

export { useCart };
