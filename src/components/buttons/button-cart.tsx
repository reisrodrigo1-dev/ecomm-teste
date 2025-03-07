"use client";
import { CartSheet } from "@/components/cart/cart-sheet";
import { CustomTooltip } from "@/components/tooltip/custom-tooltip";
import { Button } from "@/components/ui/button";
import DATA from "@/constants/nav-constants.json";
import { useCart } from "@/store/cart-store";
import { ShoppingCart } from "lucide-react";

const ButtonCart = () => {
	const { CART } = DATA;
	const { products } = useCart();
	return (
		<CustomTooltip content={CART.TOOL_TIP_TEXT}>
			<CartSheet>
				<Button
					variant={"secondary"}
					className="relative aspect-square rounded-full p-3"
				>
					{products.length > 0 && (
						<span className="-top-2 -right-2 absolute flex size-5 items-center justify-center rounded-full bg-accent-primary text-accent text-xs">
							{products.length}
						</span>
					)}
					<ShoppingCart size={20} />
				</Button>
			</CartSheet>
		</CustomTooltip>
	);
};

export { ButtonCart };
