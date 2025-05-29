"use client";
import { CartSheet } from "@/components/cart/cart-sheet";
import info from "@/constants/nav-constants.json";
import { useCart } from "@/store/cart-store";
import { useModal } from "@/store/modal-store";
import {
	House,
	ShoppingCart,
	Student,
	User,
} from "@phosphor-icons/react/dist/ssr";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { Button } from "../ui/button";

const MobileFooter = () => {
	const { handleLoginModalOpen } = useModal();
	const { data } = useSession();
	const { products } = useCart();
	const { STUDENT_AREA } = info;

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
			<Link href={STUDENT_AREA.LINK}>
				<Button variant={"link"}>
					<p className="col items-center justify-center gap-2">
						<Student size={28} />
						{STUDENT_AREA.TOOL_TIP_TEXT}
					</p>
				</Button>
			</Link>

			<Button
				variant={"link"}
				onClick={!data?.user ? handleLoginModalOpen : () => {}}
			>
				{!data?.user && (
					<p className="col text items-center justify-center gap-2">
						<User size={28} />
						Entrar
					</p>
				)}
				{data?.user && (
					<p className="col text items-center justify-center gap-2">
						<User size={28} />
						{data.user.Name}
					</p>
				)}
			</Button>
			<CartSheet>
				<Button variant={"link"}>
					<p className="col items-center justify-center gap-2">
						{products.length > 0 && (
							<span className="flex size-4 items-center justify-center rounded-full bg-accent-primary text-accent text-xs">
								{products.length}
							</span>
						)}
						{products.length <= 0 && <ShoppingCart size={28} />}
						Carrinho
					</p>
				</Button>
			</CartSheet>
		</div>
	);
};

export { MobileFooter };
