"use client";
import { Button } from "@/components/ui/button";
import { logout } from "@/services/service-auth";
import { useCart } from "@/store/cart-store";
import { SignOutIcon } from "@phosphor-icons/react/dist/ssr";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

const ButtonLogout = () => {
	const [isLoading, setIsLoading] = useState(false);
	const { resetCart } = useCart();
	const { refresh } = useRouter();

	const logoutHandle = async () => {
		setIsLoading(true);
		try {
			await logout();
			resetCart();
			refresh();
		} catch (e) {
			if (e instanceof Error) {
				if (e.message === "NEXT_REDIRECT") return;
				toast.error(e.message);
			}
		} finally {
			setIsLoading(false);
		}
	};

	return (
		<Button
			type="submit"
			variant={"ghost"}
			className="w-full p-0"
			onClick={logoutHandle}
			disabled={isLoading}
		>
			<div className="mx-2 flex w-full items-center justify-between gap-5">
				<SignOutIcon size={24} />
				<span className="text-xs">Sair da conta</span>
			</div>
		</Button>
	);
};

export { ButtonLogout };
