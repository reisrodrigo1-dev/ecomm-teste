import { ShoppingCart } from "@phosphor-icons/react/dist/ssr";
import type { ReactNode } from "react";
import { Separator } from "../ui/separator";
import {
	Sheet,
	SheetContent,
	SheetDescription,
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
		<Sheet>
			<SheetTrigger asChild>{children}</SheetTrigger>
			<SheetPortal>
				<SheetContent className="p-0">
					<SheetHeader className="border-b border-b-gray-400/20 p-6 drop-shadow-md">
						<SheetTitle className="flex items-center justify-center gap-4">
							<ShoppingCart
								size={24}
								weight="fill"
								className="text-accent-primary"
							/>
							<span>asdad</span>
						</SheetTitle>
						<SheetDescription className="sr-only">
							Barra lateral de carrinho
						</SheetDescription>
					</SheetHeader>
					<div className="p-6">asda</div>
				</SheetContent>
			</SheetPortal>
		</Sheet>
	);
};

export { CartSheet, type CartSheetProps };
