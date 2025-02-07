"use client";
import { useModal } from "@/context/modal-context";
import { priceBr } from "@/lib/utils";
import { useCart } from "@/store/cart-store";
import { ShoppingCart } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import type { ReactNode } from "react";
import { Button } from "../ui/button";
import {
	Sheet,
	SheetContent,
	SheetDescription,
	SheetFooter,
	SheetHeader,
	SheetPortal,
	SheetTitle,
} from "../ui/sheet";
import { CartProductCard } from "./cart-product-card";

interface CartSheetProps {
	children: ReactNode;
}

const CartSheet = () => {
	const { handleOpenCartModal, isCartModalOpen } = useModal();
	const { products, fullPrice } = useCart();

	return (
		<Sheet
			open={isCartModalOpen}
			onOpenChange={handleOpenCartModal}
		>
			<SheetPortal>
				<SheetContent className="col gap-0 p-0">
					<SheetHeader className="border-b border-b-gray-400/20 p-6">
						<SheetTitle className="flex items-center gap-4">
							<ShoppingCart
								size={24}
								weight="fill"
								className="text-accent-primary"
							/>
							<span>Cart</span>
						</SheetTitle>
						<SheetDescription className="sr-only">
							Barra lateral de carrinho
						</SheetDescription>
					</SheetHeader>
					<div className="col flex-1 divide-y-2 p-6">
						{products.map((items) => (
							<CartProductCard
								product={items}
								key={items.SKU}
							/>
						))}
					</div>
					<SheetFooter className="flex-1 p-4 sm:justify-center">
						<Button
							asChild
							variant={"mc"}
							className="flex w-full"
						>
							<Link href={"/carrinho"}>Carrinho ({priceBr(fullPrice)})</Link>
						</Button>
					</SheetFooter>
				</SheetContent>
			</SheetPortal>
		</Sheet>
	);
};

export { CartSheet, type CartSheetProps };
