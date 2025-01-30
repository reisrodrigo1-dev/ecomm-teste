import { cn } from "@/lib/utils";
import { Badge } from "../ui/badge";

interface DiscountBadgeProps {
	specialPrice: number;
	price: number;
	className?: string;
}

const DiscountBadge = ({
	price,
	specialPrice,
	className,
}: DiscountBadgeProps) => {
	const discount = (((specialPrice - price) / price) * 100).toFixed();
	if (price <= 0) return null;
	return (
		<Badge className={cn(className, "bg-accent-primary")}>
			{discount}% OFF
		</Badge>
	);
};

export { DiscountBadge, type DiscountBadgeProps };
