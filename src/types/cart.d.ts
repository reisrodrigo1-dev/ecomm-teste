interface Cart {
	products: CartProduct[];
	subtotal: number;
	total: number;
	orderId: number | null;

	updateSubtotal: () => void;
	deleteCartItems: (sku: string) => Promise<void>;
	fetchCartItems: () => Promise<void>;
	resetCart: () => void;
	addCartItem: (product: CartProduct) => Promise<undefined | string | number>;
}
