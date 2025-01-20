import { cn } from "@/lib/utils";

interface ProductLabelProps {
	name: string;
	className?: string;
}

const ProductLabel = ({ className, name }: ProductLabelProps) => {
	return (
		<div
			className={cn(
				className,
				"bg-zinc-900 opacity-0 duration-300 hover:bg-zinc-700 group-hover:opacity-100",
			)}
		>
			<p className="text-gray-50">{name}</p>
		</div>
	);
};

export { ProductLabel, type ProductLabelProps };
