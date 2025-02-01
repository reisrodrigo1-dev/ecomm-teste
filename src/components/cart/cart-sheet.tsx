'use client'
import { useModal } from "@/context/modal-context";
import { ShoppingCart } from "@phosphor-icons/react/dist/ssr";
import type { ReactNode } from "react";
import {
	Sheet,
	SheetContent,
	SheetDescription,
	SheetHeader,
	SheetPortal,
	SheetTitle,
} from "../ui/sheet";

interface CartSheetProps {
	children: ReactNode;
}

const CartSheet = () => {
	const { handleOpenCartModal, isCartModalOpen } = useModal();

	return (
		<Sheet open={isCartModalOpen} onOpenChange={handleOpenCartModal} >
			<SheetPortal>
				<SheetContent className="p-0">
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
					<div className="p-6">Teste</div>
				</SheetContent>
			</SheetPortal>
		</Sheet>
	);
};

export { CartSheet, type CartSheetProps };
