"use client";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";
import { Badge, badgeVariants } from "../ui/badge";
import { Separator } from "../ui/separator";

const CheckoutSteps = () => {
	const path = usePathname();
	const isActive = path === "/pagamento";

	return (
		<div className="flex items-center *:select-none md:*:text-base">
			<Badge className="z-10 bg-accent-primary px-4 py-2">1. Carrinho</Badge>
			<Separator
				className={cn(
					"-m-2 h-[4px] w-16 bg-secondary",
					isActive && "bg-accent-primary",
				)}
			/>
			<Badge
				className={cn(
					!isActive && badgeVariants({ variant: "secondary" }),
					"z-10 bg-secondary px-4 py-2",
					isActive && "bg-accent-primary",
				)}
			>
				2. Pagamento
			</Badge>
		</div>
	);
};

export { CheckoutSteps };
