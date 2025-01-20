import { priceBr } from "@/lib/utils";

interface PriceProps {
	fullPrice: string | number;
	price: string | number;
}

const Price = ({ fullPrice, price }: PriceProps) => {
	return (
		<div className="flex select-none flex-col items-center p-2 text-muted-foreground text-xs leading-normal">
			<h3>
				<s>{priceBr(fullPrice)}</s>
			</h3>
			<p>a partir de</p>
			<h3 className="flex items-center gap-1">
				<div className="flex flex-col">
					<span>12x</span>
					<strong className="text-sm">R$</strong>
				</div>
				<p className="font-bold text-[40px]">
					{priceBr(price).replace("R$", "")}
				</p>
			</h3>
		</div>
	);
};

export { Price, type PriceProps };
