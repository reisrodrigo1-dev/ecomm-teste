import { toastData } from "@/constants/toast-data";
import { CartError } from "@/errors";
import {
	calculateDiscount,
	getEffectivePrice,
	isProductAlreadyInCart,
	processProduct,
} from "@/lib/cart-utils";
import { isPmg } from "@/lib/utils";
import {
	addCartItemService,
	deleteCartItem,
	fetchCartItems,
} from "@/services/service-cart";
import { getSingleProductBySlug } from "@/services/service-products";
import serviceSession from "@/services/service-session";
import { useProductTree } from "@/store/product-tree-store";
import { sendGTMEvent } from "@next/third-parties/google";
import { toast } from "sonner";
import { type StoreApi, create } from "zustand";
import { useCoupon } from "./coupon-store";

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
			const session = await serviceSession();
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
	const res = await addCartItemService({
		Qty: 1,
		Children: singleProduct.Children ?? [],
		Selected: true,
		SKU: singleProduct.SKU,
	});

	if (!res.ok) {
		toast.error(res.message);
		// biome-ignore lint/style/noNonNullAssertion: <explanation>
		throw new Error(res.message!);
	}

	const data = res.data;

	console.log(data);

	set({
		orderId: data?.OrderId,
		products: [...get().products, { ...singleProduct, qty: 1 }],
	});

	updateSubtotal();

	sendGTMEvent({
		event: "add_to_cart",
		ecommerce: {
			currency: "BRL",
			value: singleProduct.SpecialPrice,
			items: [
				{
					item_id: singleProduct.ProductId,
					item_name: singleProduct.Name,
					item_category: singleProduct.Categories,
					price: singleProduct.SpecialPrice,
					quantity: 1,
				},
			],
		},
	});

	toast.success(toastData.cart.success);
	return { redirect: "/carrinho" };
}

export { useCart };
