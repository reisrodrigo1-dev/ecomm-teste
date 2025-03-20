import { toastData } from "@/constants/toast-data";
import { hasPmg } from "@/lib/utils";
import {
	addCartItemService,
	deleteCartItem,
	fetchCartItems,
} from "@/services/service-cart";
import { getSingleProductBySlug } from "@/services/service-products";
import serviceSession from "@/services/service-session";
import { useProductTree } from "@/store/product-tree-store";
import { useSession } from "next-auth/react";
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
					const newSubtotal = state.products.reduce((total, product) => {
						const updatedProduct =
							product.Children.find((item) => item.Selected) ?? product;

						return total + updatedProduct.SpecialPrice;
					}, 0);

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

			resetCart: () => {
				return set({ products: [], subtotal: 0, total: 0 });
			},

			fetchCartItems: async () => {
				const session = serviceSession();
				if (!session) return get().resetCart();

				const fetchedProducts = await fetchCartItems();
				if (!fetchedProducts) return;

				const filteredByProductLevel = fetchedProducts.Products.filter(
					(item) => item.OrderItemProductLevelId === 1,
				);

				set({
					orderId: fetchedProducts.OrderId,
					products: filteredByProductLevel,
				});

				get().updateSubtotal();
			},

			addCartItem: async ({ URLKey, childProduct }) => {
				if (childProduct) {
					try {
						await addCartItemService({
							qty: 1,
							SKU: childProduct.SKU,
							Children: childProduct.Children,
							Selected: true,
						});

						set({
							products: [...get().products, { ...childProduct }],
						});

						get().updateSubtotal();
						return toast.success(toastData.cart.success);
					} catch {
						return toast.error(toastData.generic.error);
					}
				}

				const alreadyInCart = !!get().products.find(
					(item) => item.URLKey === URLKey,
				);

				if (alreadyInCart)
					return toast.error(toastData.cart.error.duplicateItem);

				const singleProduct = await getSingleProductBySlug(URLKey);

				const isPmg = hasPmg(singleProduct);

				if (isPmg) {
					useProductTree
						.getState()
						.addProduct({ product: { ...singleProduct } });
					return;
				}

				try {
					await addCartItemService({
						Children: singleProduct.Children,
						qty: 1,
						Selected: true,
						SKU: singleProduct.SKU,
					});

					set({
						products: [...get().products, { ...singleProduct }],
					});

					get().updateSubtotal();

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
