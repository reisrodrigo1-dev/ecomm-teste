import { productGroup } from "@/constants/products-data";

interface CalculateDiscountInterface {
	subtotal: number;
	isPixSelected: boolean;
	discountAmount: number;
	pixDiscountPercentage: number;
}

const getEffectivePrice = (product: CartProduct): number => {
	if (
		product.ProductGroupId === productGroup.PMG &&
		product.Children.length > 0
	) {
		return product.Children[0].SpecialPrice;
	}
	return product.SpecialPrice;
};

const calculateDiscount = ({
	discountAmount,
	isPixSelected,
	pixDiscountPercentage,
	subtotal,
}: CalculateDiscountInterface): number => {
	if (!isPixSelected) return discountAmount;
	const pixDiscount = (pixDiscountPercentage / 100) * subtotal;

	return discountAmount + pixDiscount;
};

const processProduct = (product: CartProduct): CartProduct => {
	if (
		product.ProductGroupId === productGroup.PMG &&
		product.Children.length > 0
	)
		return {
			...product,
			SpecialPrice: product.Children[0].SpecialPrice,
		};

	return product;
};

const isProductAlreadyInCart = (
	products: Omit<CartProduct, "qty">[],
	URLKey: string,
): boolean => products.some((item) => item.URLKey === URLKey);

export {
	getEffectivePrice,
	calculateDiscount,
	processProduct,
	isProductAlreadyInCart,
};
