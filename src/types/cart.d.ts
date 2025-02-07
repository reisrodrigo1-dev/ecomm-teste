interface Cart {
	products: CartProduct[];
	orderId: number | null;
	fullPrice: number;
	updateFullPrice: () => void;
	fetchCartItems: VoidFunction;
	deleteCartItems: (session: string, SKU: string, orderId: number) => void;
	addCartItem: (product: CartProduct) => void;
}
