interface CartProduct
	extends Pick<
		Product,
		| "ApiEcommerceFrontEndTypes"
		| "SKU"
		| "Name"
		| "Price"
		| "SmallImageUrl"
		| "URLKey"
		| "Children"
	> {
	// CHILDREN: ProductCart[];
}
