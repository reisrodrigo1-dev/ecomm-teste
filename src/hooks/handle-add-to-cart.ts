import { CartError } from "@/errors";
import { handleCartError } from "@/lib/cart-utils";
import { useCart } from "@/store/cart-store";
import { useModal } from "@/store/modal-store";

import { useRouter } from "next/navigation";
import { useCallback, useState } from "react";

const useHandleAddToCart = ({ URLKey }: { URLKey: string }) => {
	const [isLoading, setIsLoading] = useState(false);
	const { handleLoginModalOpen } = useModal();
	const { addCartItem } = useCart();
	const router = useRouter();

	// biome-ignore lint/correctness/useExhaustiveDependencies: <explanation>
	const handleAddToCart = useCallback(async () => {
		if (!URLKey) {
			console.error("URLKey is required");
			throw new Error(
				"Ocorreu um erro com a URLKey do produto, por favor entre em contato com o suporte.",
			);
		}

		if (isLoading) return;

		setIsLoading(true);

		try {
			const result = await addCartItem({ URLKey });

			if (result?.redirect) router.push(result.redirect);
		} catch (e) {
			handleCartError(e);
			if (e instanceof CartError && e.errorCode === "UNAUTHORIZED")
				handleLoginModalOpen();
		} finally {
			setIsLoading(false);
		}
	}, [URLKey, addCartItem, router, handleLoginModalOpen]); // Removido isLoading

	return { handleAddToCart, isLoading };
};

export { useHandleAddToCart };
