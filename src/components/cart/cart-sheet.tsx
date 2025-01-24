import { ShoppingCart } from "@phosphor-icons/react/dist/ssr";
import type { ReactNode } from "react";
import { Button } from "../ui/button";
import { Separator } from "../ui/separator";
import {
	Sheet,
	SheetClose,
	SheetContent,
	SheetDescription,
	SheetFooter,
	SheetHeader,
	SheetPortal,
	SheetTitle,
	SheetTrigger,
} from "../ui/sheet";

interface CartSheetProps {
	children: ReactNode;
}

const CartSheet = ({ children }: CartSheetProps) => {
	return (
		<Sheet key={12}>
			<SheetTrigger asChild>{children}</SheetTrigger>
			<SheetContent className="p-0 *:z-20">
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
		</Sheet>
	);
};

export { CartSheet, type CartSheetProps };
