interface Cart {
	products: NewProduct[];
	subtotal: number;
	total: number;
	orderId: number | null;

	updateSubtotal: () => void;
	deleteCartItems: (sku: string) => Promise<void>;
	fetchCartItems: () => Promise<void>;
	resetCart: () => void;
	addCartItem: ({
		URLKey,
		childProduct,
	}: { URLKey: string; childProduct?: NewProduct }) => Promise<
		undefined | string | number
	>;
}
