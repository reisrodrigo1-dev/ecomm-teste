import { productGroup } from "@/constants/products-data";
import { toastData } from "@/constants/toast-data";
import { isPmg } from "@/lib/utils";
import {
	addCartItemService,
	deleteCartItem,
	fetchCartItems,
} from "@/services/service-cart";
import { getSingleProductBySlug } from "@/services/service-products";
import serviceSession from "@/services/service-session";
import { useProductTree } from "@/store/product-tree-store";
import { toast } from "sonner";
import { create } from "zustand";
import { useCoupon } from "./coupon-store";
import { CartError } from "@/errors";

const useCart = create<Cart>()((set, get) => ({
	products: [],
	subtotal: 0,
	total: 0,
	orderId: null,
	isLoadingPayment: false,
	setLoadingPayment: () => set({ isLoadingPayment: !get().isLoadingPayment }),
	updateSubtotal: () => {
		set((state) => {
			const isPixSelected = useCoupon.getState().isPixSelected;

			const newSubtotal = state.products.reduce((total, product) => {
				const updatedProduct =
					product.ProductGroupId === productGroup.PMG &&
					product.Children.length > 0
						? product.Children[0]
						: product;

				return total + updatedProduct.SpecialPrice;
			}, 0);

			const discount = isPixSelected
				? useCoupon.getState().DiscountAmount +
					(useCoupon.getState().pixDiscountPercentage / 100) * newSubtotal
				: useCoupon.getState().DiscountAmount;

			return {
				subtotal: newSubtotal,
				total: newSubtotal - discount,
			};
		});
	},

	deleteCartItems: async (sku: string) => {
		set((state) => ({
			products: state.products.filter((item) => item.SKU !== sku),
		}));

		const orderId = get().orderId;

		if (orderId) await deleteCartItem({ orderId: orderId, sku: sku });

		if (get().products.length <= 0) {
			set({ orderId: null });
		}

		get().updateSubtotal();
	},

	resetCart: () => {
		return set({ products: [], subtotal: 0, total: 0, orderId: null });
	},

	fetchCart: async () => {
		const session = serviceSession();
		if (!session) return get().resetCart();

		const fetchedProducts = await fetchCartItems();

		if (!fetchedProducts || fetchedProducts.Products.length <= 0) {
			set({ orderId: null, products: [] });
			return;
		}

		fetchedProducts.Products.map((item) => {
			if (
				item.ProductGroupId === productGroup.PMG &&
				item.Children.length > 0
			) {
				item.SpecialPrice = item.Children[0].SpecialPrice;
			}

			return item;
		});

		set({
			orderId: fetchedProducts.OrderId,
			products: fetchedProducts.Products,
		});

		get().updateSubtotal();
	},

	addCartItem: async ({ URLKey, childProduct }) => {
		const session = await serviceSession();
		if (childProduct) {
			try {
				if (!session) throw new CartError("UNAUTHORIZED");
				const data = await addCartItemService({
					Qty: 1,
					SKU: childProduct.SKU,
					Children: childProduct.Children,
					Selected: true,
				});

				set({
					orderId: data?.OrderId,
					products: [...get().products, { ...childProduct }],
				});

				get().updateSubtotal();
				toast.success(toastData.cart.success);
				return { redirect: "/carrinho" };
			} catch (e) {
				if (e instanceof CartError) toast.error(e.message);
				return;
			}
		}

		const alreadyInCart = !!get().products.find(
			(item) => item.URLKey === URLKey,
		);

		if (alreadyInCart) {
			toast.error(toastData.cart.error.duplicateItem);
			return;
		}

		const singleProduct = await getSingleProductBySlug(URLKey);

		const isProductPmg = isPmg(singleProduct);

		if (isProductPmg) {
			await useProductTree
				.getState()
				.addProduct({ product: { ...singleProduct } });
			return;
		}

		try {
			if (!session) throw new CartError("UNAUTHORIZED");
			const data = await addCartItemService({
				Children: singleProduct.Children ?? [],
				Qty: 1,
				Selected: true,
				SKU: singleProduct.SKU,
			});

			set({
				orderId: data?.OrderId,
				products: [...get().products, { ...singleProduct }],
			});

			get().updateSubtotal();
			toast.success(toastData.cart.success);
			return { redirect: "/carrinho" };
		} catch (e) {
			if (e instanceof CartError) toast.error(e.message);
			return;
		}
	},
}));

export { useCart };
