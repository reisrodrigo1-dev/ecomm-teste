"use client";
import { Button } from "@/components/ui/button";
import { useCart } from "@/store/cart-store";
import { SignOutIcon } from "@phosphor-icons/react/dist/ssr";
import { useSession } from "next-auth/react";
import { signOut } from "next-auth/react";

const ButtonLogout = () => {
	const { resetCart } = useCart();
	const { update } = useSession();

	const logoutHandle = async () => {
		try {
			resetCart();
			await signOut({ redirect: false });
		} catch {}

		await update();
	};

	return (
		<Button
			type="submit"
			variant={"ghost"}
			className="w-full p-0"
			onClick={logoutHandle}
		>
			<div className="mx-2 flex w-full items-center justify-between gap-5">
				<SignOutIcon size={24} />
				<span className="text-xs">Sair da conta</span>
			</div>
		</Button>
	);
};

export { ButtonLogout };
