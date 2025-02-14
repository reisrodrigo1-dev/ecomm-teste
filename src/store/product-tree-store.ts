import { addCartItems } from "@/services/service-cart";
import { getSingleProductBySlug } from "@/services/service-products";
import { useCart } from "@/store/cart-store";
import { toast } from "sonner";
import { create } from "zustand";

interface ProductTree {
	isOpen: boolean;
	product: Product | null;
	handleisOpen: () => void;
	addProduct: ({ product }: { product: Product }) => void;
}

const useProductTree = create<ProductTree>()((set, get) => ({
	isOpen: false,
	product: null,

	addProduct: async ({ product }) => {

		console.log(product)

		if (product.ProductParentSku) {
			const data = await addCartItems([
				{
					...product,
					price: product.SpecialPrice,
					qty: 1,
					name: product.Name,
					imgUrl: product.SmallImageUrl
				}])


			if (data) {
				useCart.getState().addCartItem(
					{ ...product }, data.OrderId
				)
				return toast.success("Produto adicionado no carrinho");
			}
			return toast.error("Algo deu errado...")
		}

		const singleProduct = await getSingleProductBySlug(product.URLKey);
		const orderId = useCart.getState().orderId



		const needsToSelect = singleProduct?.Children.some(
			(item) => [1, 2].includes(item.ProductGroupId) && !item.Selected,
		);

		if (!needsToSelect) {
			const productExist = useCart.getState().products.find(
				(tmpProduct) => tmpProduct.SKU === singleProduct.SKU,
			);

			if (productExist) {
				toast.error("O produto já está no carrinho...")
				return
			}

			const data = await addCartItems([
				{
					...singleProduct,
					price: singleProduct.SpecialPrice,
					qty: 1,
					name: singleProduct.Name,
					imgUrl: singleProduct.SmallImageUrl
				},
			]);

			if (!orderId && data) {
				useCart.getState().addCartItem({ ...singleProduct }, data.OrderId);
			}

			useCart.getState().addCartItem({ ...singleProduct });

			return toast.success("Produto adicionado no carrinho");
		}

		if (needsToSelect) {
			return set((state) => ({
				isOpen: !state.isOpen,
				product: singleProduct,
			}));
		}
	},

	handleisOpen: () => {
		set((state) => {
			if (state.isOpen) return { isOpen: !state.isOpen, product: null };
			return { isOpen: !state.isOpen };
		});
	},
}));

export { useProductTree };
