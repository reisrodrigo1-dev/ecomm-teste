import { ShoppingCart } from "lucide-react";
import Link from "next/link";
import { CartSteps } from "./cart-steps";

const CheckoutHeader = () => {
	return (
		<div className="flex flex-1 justify-between">
			<Link
				href={"/"}
				className="flex items-baseline gap-2 font-semibold text-accent-primary"
			>
				<ShoppingCart />
				<p>Continuar comprando</p>
			</Link>
			<CartSteps />
		</div>
	);
};

export { CheckoutHeader };
