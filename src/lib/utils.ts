import { productGroup } from "@/constants/products-data";
import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
	return twMerge(clsx(inputs));
}

const priceBr = (price: string | number) => {
	return Number(price).toLocaleString("pt-br", {
		style: "currency",
		currency: "BRL",
	});
};

const isPmg = (item: Product) => {
	if (!item.Children) return false;

	if (item.ProductGroupId === productGroup.PMG) return true;

	if (item.Children?.find((tmp) => tmp.ProductGroupId === productGroup.PMG))
		return true;

	return false;
};

const removeDuplicateProducts = (productArrays: ProductList[][]) => {
	const seenProductIds = new Set<number>();
	const uniqueArrays: ProductList[][] = [];

	productArrays.forEach((productArray, index) => {
		if (!productArray) return;

		const uniqueProducts = productArray.filter((product) => {
			// Se já vimos este produto, vamos filtrá-lo
			if (seenProductIds.has(product.ProductId)) {
				return false;
			}

			// Caso contrário, adicionamos ao Set e mantemos o produto
			seenProductIds.add(product.ProductId);
			return true;
		});

		uniqueArrays[index] = uniqueProducts;
	});

	return uniqueArrays;
};

const selectPmg = ({
	product,
	selectedSku,
}: {
	product: Product;
	selectedSku: string;
}): Product => {
	const updated: Product = {
		...product,
		Children: product.Children?.map((item) => {
			if (item.ProductGroupId === productGroup.PMG) {
				return {
					...item,
					Selected: true,
					SKU: item.ProductChildSku,
					Children: item.Children.map((tmp) => ({
						...tmp,
						SKU: tmp.ProductChildSku,
						Selected: tmp.ProductChildSku === selectedSku,
					})),
				};
			}

			return {
				...item,
				SKU: item.ProductChildSku,
				Selected: item.ProductChildSku === selectedSku,
			};
		}),
	};

	return updated;
};

const parseAttributes = (attributes: string): Attributes[] => {
	if (!attributes) return [];

	const parsedAttributes: PlainAttributes[] = JSON.parse(attributes as string);

	return parsedAttributes
		.map((item: { [s: string]: string }) => ({
			title: Object.values(item)[0] as string,
			value: Object.values(item)[1] as string,
		}))
		.filter((item) => item.title !== "" && item.value !== "");
};

export {
	cn,
	priceBr,
	isPmg,
	selectPmg,
	removeDuplicateProducts,
	parseAttributes,
};
