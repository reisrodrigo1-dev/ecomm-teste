import { getSingleProductBySlug } from "@/services/service-products";
import { useCart } from "@/store/cart-store";
import { toast } from "sonner";
import { create } from "zustand";

interface ProductTree {
	isOpen: boolean;
	product: Product | null;
	handleisOpen: () => void;
	addProduct: (urlkey: Product["URLKey"]) => void;
}

const useProductTree = create<ProductTree>()((set, get) => ({
	isOpen: false,
	product: null,

	addProduct: async (urlkey) => {
		const singleProduct = await getSingleProductBySlug(urlkey);

		const needsToSelect = singleProduct?.Children.some(
			(item) => [1, 2].includes(item.ProductGroupId) && !item.Selected,
		);

		console.log({
			name1: singleProduct.Name,
			name2: singleProduct.ProductName,
		});

		if (!needsToSelect) {
			useCart.getState().addCartItem({
				...singleProduct,
			});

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
