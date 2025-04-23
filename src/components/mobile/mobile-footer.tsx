"use client";
import { CartSheet } from "@/components/cart/cart-sheet";
import { House, ShoppingCart, User } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import { Button } from "../ui/button";
import { useModal } from "@/store/modal-store";

const MobileFooter = () => {
	const { handleLoginModalOpen } = useModal();

	return (
		<div className="[&_a_button]:col fixed bottom-0 z-20 flex w-full justify-around border-neutral-700/20 border-t bg-background px-4 py-5 sm:hidden dark:border-neutral-700/70">
			<Link href={"/"}>
				<Button variant={"link"}>
					<p className="col items-center justify-center gap-2">
						<House size={28} />
						Início
					</p>
				</Button>
			</Link>
			<Link href={"/"}>
				<Button variant={"link"}>
					<p className="col items-center justify-center gap-2">
						<House size={28} />
						Area do aluno
					</p>
				</Button>
			</Link>
			{/* TODO - make student modal */}

			<Button
				variant={"link"}
				onClick={handleLoginModalOpen}
			>
				<p className="col text items-center justify-center gap-2">
					<User size={28} />
					Entrar
				</p>
			</Button>
			<CartSheet>
				<Button variant={"link"}>
					<p className="col text items-center justify-center gap-2">
						<ShoppingCart size={28} />
						Carrinho
					</p>
				</Button>
			</CartSheet>
		</div>
	);
};

export { MobileFooter };
