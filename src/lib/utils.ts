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

const hasPmg = (item: NewProduct) => {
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

// const updateSelected = (product: NewProduct): NewProduct => {
// 	const selectedChildren = product.Children?.find((item) => item.Selected);

// 	if (hasPmg(product) && selectedChildren) {
// 		return {
// 			...selectedChildren,
// 			Active: false,
// 			ApiEcommerceFrontEndTypes: 0,
// 			Categories: [],
// 			Children: [],
// 			CommingSoon: false,
// 			DateInserted: "",
// 			DateUpdated: "",
// 			LargeImageUrl: "",
// 			MetaDescription: "",
// 			MetaTitle: "",
// 			Name: "",
// 			OrderItemProductLevelId: 0,
// 			Price: 0,
// 			ProductEcommerceAttributes: "",
// 			ProductGroupId: 0,
// 			ProductId: undefined,
// 			Selected: false,
// 			ShortDescription: "",
// 			SKU: "",
// 			SpecialPrice: 0,
// 			Teachers: [],
// 		};
// 	}

// 	return product;
// };

// const updateChildrenSelected = (item: NewProduct): NewProduct => {
// 	const updatedItem = { ...item };
// 	const stack = [updatedItem];
// 	const processed = new Set();

// 	while (stack.length > 0) {
// 		const currentItem = stack.pop();

// 		if (processed.has(currentItem?.ProductId)) continue;
// 		processed.add(currentItem?.ProductId);

// 		if (currentItem && currentItem.Children.length > 0) {
// 			for (let i = currentItem.Children.length - 1; i >= 0; i--) {
// 				const child = currentItem.Children[i];

// 				switch (true) {
// 					// Caso 1: Produto filho UNICO e pai tipo PMG
// 					case currentItem.ProductGroupId === productGroup.PMG &&
// 						child.ProductGroupId === productGroup.UNIQUE:
// 						child.Selected = false;
// 						currentItem.Selected = false;
// 						break;

// 					// Caso 2: Produto filho tipo 1, não tipo 3 e pai tipo 2
// 					case child.ProductGroupId === productGroup.UNIQUE &&
// 						child.ProductTypeId !== productType.EBOOK &&
// 						currentItem.ProductGroupId === productGroup.COMBO:
// 						child.Selected = true;
// 						break;

// 					// Caso 3: Produto filho tipo 2 e pai tipo 3
// 					case child.ProductGroupId === productGroup.COMBO &&
// 						currentItem.ProductGroupId === productGroup.PMG:
// 						child.Selected = false;
// 						break;

// 					// Caso padrão: Todos os outros casos
// 					default:
// 						child.Selected = true;
// 						break;
// 				}

// 				stack.push(child);
// 			}
// 		}
// 	}
// 	return updatedItem;
// };

export { cn, priceBr, hasPmg };
