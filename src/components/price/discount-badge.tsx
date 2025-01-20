import { cn } from "@/lib/utils";
import { Badge } from "../ui/badge";

interface DiscountBadgeProps {
	discount: string | number;
	className?: string;
}

const DiscountBadge = ({ discount, className }: DiscountBadgeProps) => {
	return (
		<Badge className={cn(className, "bg-accent-primary")}>
			{discount}% OFF
		</Badge>
	);
};

export { DiscountBadge, type DiscountBadgeProps };
