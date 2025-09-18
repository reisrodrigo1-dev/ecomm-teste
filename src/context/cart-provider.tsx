import { useQuery } from "@tanstack/react-query";
import { useCart } from "@/store/cart-store";
import type { ReactNode } from "react";

export function CartProvider({ children }: { children: ReactNode }) {
	const { fetchCart } = useCart();

	useQuery({
		queryKey: ["cart"],
		queryFn: () => fetchCart(),
		staleTime: 1000 * 60, // 1 min de cache
	});

	return <>{children}</>;
}
