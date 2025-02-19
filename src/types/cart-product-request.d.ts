interface CartProductRequest {
	price: number;
	qty: number;
	name: string;
	imgUrl: string;
	ProductId: number;
	Children: Product[];
	SKU: string;
	URLKey: string;
	Selected: boolean;
}
