"use client";
import { useModal } from "@/context/modal-context";
import { useCart } from "@/store/cart-store";
import { Question, ShoppingCart, User } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import { memo } from "react";
import DATA from "../../constants/nav-constants.json";
import { CustomTooltip } from "../tooltip/custom-tooltip";
import { Button } from "../ui/button";

interface NavButtonsProps {}

const NavButtons = memo((_props: NavButtonsProps) => {
	const { HELP_CENTER, LOGIN_BUTTON, CART } = DATA;
	const { products } = useCart();
	const { handleOpenCartModal, handleOpenLoginModal } = useModal();
	return (
		<div className="flex gap-3">
			<CustomTooltip content={LOGIN_BUTTON.TOOL_TIP_TEXT}>
				<Button
					variant={"secondary"}
					onClick={handleOpenLoginModal}
				>
					<User size={20} />
				</Button>
			</CustomTooltip>
			<CustomTooltip content={HELP_CENTER.TOOL_TIP_TEXT}>
				<Link href={HELP_CENTER.LINK}>
					<Button variant={"secondary"}>
						<Question
							weight="fill"
							size={20}
						/>
					</Button>
				</Link>
			</CustomTooltip>
			<CustomTooltip content={CART.TOOL_TIP_TEXT}>
				<Button
					onClick={handleOpenCartModal}
					variant={"secondary"}
					className="relative"
				>
					{products.length > 0 && (
						<span className="-top-2 -right-2 absolute flex size-5 items-center justify-center rounded-full bg-accent-primary text-accent text-xs">
							{products.length}
						</span>
					)}
					<ShoppingCart size={20} />
				</Button>
			</CustomTooltip>
		</div>
	);
});

export { NavButtons, type NavButtonsProps };
