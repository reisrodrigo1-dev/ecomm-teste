import { priceBr } from "@/lib/utils";

interface PriceProps {
	fullPrice: number;
	price: number;
}

const Price = ({ fullPrice, price }: PriceProps) => {
	return (
		<div className="col select-none items-center p-2 text-muted-foreground text-xs leading-normal">
			{fullPrice > 0 && (
				<div className="col items-center">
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
							{priceBr(price / 12).replace("R$", "")}
						</p>
					</h3>
					<span>{priceBr(price)} à vista</span>
				</div>
			)}
			{fullPrice <= 0 && (
				<h2 className="h-full flex-1 font-bold text-3xl">GRATUITO</h2>
			)}
		</div>
	);
};

export { Price, type PriceProps };
