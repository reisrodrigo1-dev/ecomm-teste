interface Cart {
	products: CartProduct[];
	orderId: number | null;
	subtotal: number;
	total: number;
	updateSubtotal: () => void;
	fetchCartItems: VoidFunction;
	deleteCartItems: (SKU: string) => void;
	addCartItem: (product: Product, orderId?: number) => void;
	resetCart: () => void;
}
