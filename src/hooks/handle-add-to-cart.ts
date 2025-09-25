// useHandleAddToCart.ts
import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import { handleCartError } from "@/lib/cart-utils";
import { CartError } from "@/errors";
import { useCart } from "@/store/cart-store";
import { useModal } from "@/store/modal-store";

const useHandleAddToCart = ({ URLKey }: { URLKey: string }) => {
	const [isLoading, setIsLoading] = useState(false);
	const { handleLoginModalOpen } = useModal();
	const { addCartItem } = useCart();
	const router = useRouter();

	const handleAddToCart = useCallback(async () => {
		setIsLoading(true);
		try {
			const data = await addCartItem({ URLKey });
			if (data?.redirect) router.push(data.redirect);
		} catch (e) {
			handleCartError(e);
			if (e instanceof CartError && e.errorCode === "UNAUTHORIZED")
				handleLoginModalOpen();
		} finally {
			setIsLoading(false);
		}
	}, [addCartItem, router, handleLoginModalOpen, URLKey]);

	return { handleAddToCart, isLoading };
};

export { useHandleAddToCart };
