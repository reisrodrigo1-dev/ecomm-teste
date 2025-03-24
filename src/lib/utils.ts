import { productGroup, productType } from "@/constants/products-data";
import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
	return twMerge(clsx(inputs));
}

function priceBr(price: string | number) {
	return Number(price).toLocaleString("pt-br", {
		style: "currency",
		currency: "BRL",
	});
}

const hasPmg = (item: Product) => {
	switch (true) {
		case item.ProductGroupId === productGroup.PMG:
			return true;
		case item.ProductGroupId === productGroup.COMBO &&
			!!item.Children.find(
				(child) => child.ProductGroupId === productGroup.PMG,
			):
			return true;
		default:
			return false;
	}
};

export { cn, priceBr, hasPmg };
