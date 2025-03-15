interface CartProduct
	extends Pick<
		Product,
		| "ApiEcommerceFrontEndTypes"
		| "Price"
		| "SpecialPrice"
		| "Children"
		| "SKU"
		| "URLKey"
		| "ProductId"
		| "Name"
		| "SmallImageUrl"
		| "OrderItemProductLevelId"
		| "ProductGroupId"
		| "ProductName"
		| "Price"
	> {
	qty: number;
	Selected: boolean;
}
