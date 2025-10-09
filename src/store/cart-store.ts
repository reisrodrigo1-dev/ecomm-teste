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
import { sendGTMEvent } from "@next/third-parties/google";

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

			const selectedProducts = state.products.filter((item) => !item.Selected);

			const newSubtotal = selectedProducts.reduce((total, product) => {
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
		const { orderId, updateSubtotal, products } = get();

		if (!orderId) throw new CartError("NO_ORDER_ID");

		const prev = products;
		const updatedProducts = prev.filter((item) => item.SKU !== sku);

		set({ products: updatedProducts });

		try {
			await deleteCartItem({ orderId: orderId, sku });
			updateSubtotal();
			toast.success("Item removido com sucesso!");

			if (updatedProducts.length === 0) set({ orderId: null });
		} catch (e) {
			set({ products: prev });
			toast.error("Erro ao remover item");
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

			updateSubtotal();
			set({ orderId: fetchedProducts.OrderId, products: processedProducts });
		} catch (e) {
			console.error("Erro ao buscar o carrinho:", e);
			toast.error("Erro ao carregar o carrinho");
		}
	},

	addCartItem: async ({ URLKey, childProduct }) => {
		const { products, updateSubtotal } = get();

		const session = await serviceSession();

		if (!session) throw new CartError("UNAUTHORIZED");

		if (childProduct)
			return await addProductToCart(childProduct, updateSubtotal, set, get);

		if (isProductAlreadyInCart(products, URLKey))
			throw new CartError("DUPLICATED");

		const singleProduct = await getSingleProductBySlug(URLKey);

		if (isPmg(singleProduct)) {
			await useProductTree.getState().addProduct({ product: singleProduct });
			return;
		}

		return await addProductToCart(singleProduct, updateSubtotal, set, get);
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

	sendGTMEvent({
		event: "addToCart",
		ecommerce: "BRL",
		value: singleProduct.Price,
		items: {
			item_id: singleProduct.ProductId,
			item_name: singleProduct.Name,
			item_category: singleProduct.Categories,
			price: singleProduct.Price,
			quantity: 1,
		},
	});

	toast.success(toastData.cart.success);
	return { redirect: "/carrinho" };
}

export { useCart };
