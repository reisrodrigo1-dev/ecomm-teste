"use client";
import { productGroup } from "@/constants/products-data";
import { CartError } from "@/errors";
import { toast } from "sonner";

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
		const selectedProduct = product.Children.find((item) => item.Selected);
		return selectedProduct?.SpecialPrice ?? product.Children[0].SpecialPrice;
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

	// return discountAmount + pixDiscount;
	return discountAmount;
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

const handleCartError = (error: unknown): void => {
	console.error("Cart operation failed:", error);

	switch (true) {
		case error instanceof CartError:
			toast.error(error.message);
			break;
		case error instanceof Error:
			toast.error(error.message);
			break;
		default:
			toast.error("Erro inesperado");
	}
};

export {
	getEffectivePrice,
	calculateDiscount,
	handleCartError,
	processProduct,
	isProductAlreadyInCart,
};
