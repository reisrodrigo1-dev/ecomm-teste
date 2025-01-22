import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
	return twMerge(clsx(inputs));
}

function priceBr(price: string | number) {
	return price.toLocaleString("pt-br", { style: "currency", currency: "BRL" });
}

export { cn, priceBr };
