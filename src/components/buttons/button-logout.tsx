"use client";
import { Button } from "@/components/ui/button";
import { logout } from "@/services/service-auth";
import { useCart } from "@/store/cart-store";
import { SignOut } from "@phosphor-icons/react/dist/ssr";

const ButtonLogout = () => {
	const { resetCart } = useCart();

	const logoutHandle = async () => {
		logout();
		resetCart();
	};

	return (
		<Button
			type="submit"
			variant={"ghost"}
			className="w-full p-0"
			onClick={logoutHandle}
		>
			<div className="mx-2 flex w-full items-center justify-between gap-5">
				<SignOut size={24} />
				<span className="text-xs">Sair da conta</span>
			</div>
		</Button>
	);
};

export { ButtonLogout };
