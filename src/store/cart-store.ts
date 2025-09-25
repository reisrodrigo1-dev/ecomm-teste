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
import { create, type StoreApi } from "zustand";
import { useCoupon } from "./coupon-store";
import { CartError } from "@/errors";
import {
	calculateDiscount,
	getEffectivePrice,
	isProductAlreadyInCart,
	processProduct,
} from "@/lib/cart-utils";

const defaultState = {
	products: [],
	subtotal: 0,
	total: 0,
	orderId: null,
	isLoadingPayment: false,
	isFetchLoading: false,
};

const useCart = create<Cart>()((set, get) => ({
	...defaultState,
	setLoadingPayment: () => set({ isLoadingPayment: !get().isLoadingPayment }),

	updateSubtotal: () => {
		set((state) => {
			const couponState = useCoupon.getState();
			const { isPixSelected, DiscountAmount, pixDiscountPercentage } =
				couponState;

			const newSubtotal = state.products.reduce((total, product) => {
				const effectivePrice = getEffectivePrice({ ...product, qty: 1 });
				return total + effectivePrice;
			}, 0);

			const discount = calculateDiscount({
				subtotal: newSubtotal,
				isPixSelected,
				discountAmount: DiscountAmount,
				pixDiscountPercentage,
			});

			return {
				subtotal: newSubtotal,
				total: Math.max(0, newSubtotal - discount),
			};
		});
	},

	deleteCartItems: async (sku: string) => {
		const { orderId, updateSubtotal, fetchCart } = get();

		if (!orderId) throw new CartError("NOORDERID");

		try {
			set((state) => ({
				products: state.products.filter((item) => item.SKU !== sku),
			}));

			if (orderId) await deleteCartItem({ orderId: orderId, sku: sku });
			if (get().products.length <= 0) {
				set({ orderId: null });
			}
			get().updateSubtotal();
			toast.success("Item removido com sucesso!");
		} catch (e) {
			if (e instanceof CartError) {
				toast.error(e.message);
				return;
			}

			toast.error("Ocorreu um erro ao tirar o item do carrinho");
			fetchCart();
		}
	},

	resetCart: () => set(defaultState),

	fetchCart: async () => {
		const { resetCart, updateSubtotal } = get();

		try {
			const session = serviceSession();
			if (!session) {
				resetCart();
				return;
			}
			const fetchedProducts = await fetchCartItems();
			if (!fetchedProducts?.Products?.length) {
				set({ orderId: null, products: [] });
				return;
			}

			const processedProducts = fetchedProducts.Products.map((item) =>
				processProduct({ ...item, qty: 1 }),
			);

			set({ orderId: fetchedProducts.OrderId, products: processedProducts });

			updateSubtotal();
		} catch (e) {
			console.error("Erro ao buscar o carrinho:", e);
			toast.error("Erro ao carregar o carrinho");
		}
	},

	addCartItem: async ({ URLKey, childProduct }) => {
		const { products, updateSubtotal } = get();

		try {
			const session = await serviceSession();

			if (!session) throw new CartError("UNAUTHORIZED");

			if (childProduct)
				return await addProductToCart(childProduct, updateSubtotal, set, get);

			if (isProductAlreadyInCart(products, URLKey)) {
				toast.error(toastData.cart.error.duplicateItem);
				return;
			}

			const singleProduct = await getSingleProductBySlug(URLKey);

			if (isPmg(singleProduct)) {
				await useProductTree.getState().addProduct({ product: singleProduct });
				return;
			}

			return await addProductToCart(singleProduct, updateSubtotal, set, get);
		} catch (e) {
			handleCartError(e);
		}
	},
}));

async function addProductToCart(
	singleProduct: Omit<CartProduct, "qty">,
	updateSubtotal: () => void,
	set: StoreApi<Cart>["setState"],
	get: StoreApi<Cart>["getState"],
): Promise<{ redirect: string }> {
	const data = await addCartItemService({
		Qty: 1,
		Children: singleProduct.Children ?? [],
		Selected: true,
		SKU: singleProduct.SKU,
	});

	set({
		orderId: data?.OrderId,
		products: [...get().products, { ...singleProduct }],
	});

	updateSubtotal();
	toast.success(toastData.cart.success);

	return { redirect: "/carrinho" };
}

function handleCartError(error: unknown): void {
	console.error("Cart operation failed:", error);

	if (error instanceof CartError) {
		toast.error(error.message);
	}
	if (error instanceof Error) {
		toast.error(error.message);
	}
}

export { useCart };
