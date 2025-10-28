import { CartError } from "@/errors";
import { useCart } from "@/store/cart-store";
import { useModal } from "@/store/modal-store";

import { useRouter } from "next/navigation";
import { useCallback, useState } from "react";
import { toast } from "sonner";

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
			if (e instanceof Error) {
				if (e.message === "NEXT_REDIRECT")
					return toast.error("Erro ao autenticar, faça login novamente.");
			}
			if (e instanceof CartError && e.errorCode === "UNAUTHORIZED")
				handleLoginModalOpen();
		} finally {
			setIsLoading(false);
		}
	}, [URLKey, addCartItem, router, handleLoginModalOpen]); // Removido isLoading

	return { handleAddToCart, isLoading };
};

export { useHandleAddToCart };
