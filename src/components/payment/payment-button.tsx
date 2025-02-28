"use client";

import { Button } from "@/components/ui/button";
import { usePathname } from "next/navigation";

const PaymentButton = () => {
	const path = usePathname();

	if (path === "/pagamento")
		return (
			<Button
				className="bg-accent-primary"
				type="submit"
				form="checkout-form"
			>
				Finalizar compra
			</Button>
		);
};

export { PaymentButton };
