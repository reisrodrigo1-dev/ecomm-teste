import { ShoppingCart } from "lucide-react";
import Link from "next/link";
import { CartSteps } from "./cart-steps";

const CartHeader = () => {
	return (
		<div className="flex justify-between flex-1">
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

export { CartHeader };
