"use client";

import { Button } from "@/components/ui/button";
import { useCart } from "@/store/cart-store";
import { usePathname } from "next/navigation";

const PaymentButton = () => {
	const path = usePathname();
	const { products, isLoadingPayment } = useCart();

	if (path === "/pagamento")
		return (
			<Button
				disabled={isLoadingPayment || products.length <= 0}
				className="bg-accent-primary"
				type="submit"
				form="checkout-form"
			>
				{isLoadingPayment ? "Carregando pagamento..." : "Finalizar compra"}
			</Button>
		);
};

export { PaymentButton };
