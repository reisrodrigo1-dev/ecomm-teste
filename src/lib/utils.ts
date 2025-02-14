import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
	return twMerge(clsx(inputs));
}

function priceBr(price: string | number) {
	return price.toLocaleString("pt-br", { style: "currency", currency: "BRL" });
}

const updateChildrenSelected = (item: Product): Product => {
	const updatedItem = { ...item };
	const stack = [updatedItem];
	const processed = new Set();

	while (stack.length > 0) {
		const currentItem = stack.pop();

		if (processed.has(currentItem?.ProductId)) continue;
		processed.add(currentItem?.ProductId);

		if (currentItem && currentItem.Children.length > 0) {
			for (let i = currentItem.Children.length - 1; i >= 0; i--) {
				const child = currentItem.Children[i];

				switch (true) {
					// Caso 1: Produto filho tipo 1 e pai tipo 3
					case child.ProductGroupId === 1 && currentItem.ProductGroupId === 3:
						child.Selected = false;
						currentItem.Selected = false;
						break;

					// Caso 2: Produto filho tipo 1, não tipo 3 e pai tipo 2
					case child.ProductGroupId === 1 &&
						child.ProductTypeId !== 3 &&
						currentItem.ProductGroupId === 2:
						child.Selected = true;
						break;

					// Caso 3: Produto filho tipo 2 e pai tipo 3
					case child.ProductGroupId === 2 && currentItem.ProductGroupId === 3:
						child.Selected = false;
						break;

					// Caso padrão: Todos os outros casos
					default:
						child.Selected = true;
						break;
				}

				stack.push(child);
			}
		}
	}
	return updatedItem;
};

export { cn, priceBr, updateChildrenSelected };
