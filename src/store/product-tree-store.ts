import { useCart } from "@/store/cart-store";
import { toast } from "sonner";
import { create } from "zustand";

interface ProductTree {
	isOpen: boolean;
	product: NewProduct | null;
	handleTreeOpen: () => void;
	addProduct: ({ product }: { product: NewProduct }) => Promise<void>;
}

const useProductTree = create<ProductTree>()((set) => ({
	isOpen: false,
	product: null,

	addProduct: async ({ product }) => {
		const productExist = useCart
			.getState()
			.products.find((tmpProduct) => tmpProduct.SKU === product.SKU);

		if (productExist) {
			toast.error("O produto já está no carrinho...");
			throw new Error();
		}

		set({ product, isOpen: true });
	},

	handleTreeOpen: () => {
		set((state) => {
			if (state.isOpen) return { isOpen: !state.isOpen, product: null };
			return { isOpen: !state.isOpen };
		});
	},
}));

export { useProductTree };
