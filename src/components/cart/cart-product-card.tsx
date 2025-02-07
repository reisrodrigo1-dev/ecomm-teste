import { priceBr } from "@/lib/utils";
import Image from "next/image";
import { AspectRatio } from "../ui/aspect-ratio";

const CartProductCard = ({ product }: { product: CartProduct }) => {
	const { IMAGE, NAME, PRICE } = product;

	return (
		<div className="flex w-full gap-5 py-3 first:pt-0 last:pb-0">
			<Image
				priority
				className=" rounded-lg"
				alt={NAME}
				src={IMAGE}
				height={100}
				width={100}
				loading="eager"
			/>
			<div className="col gap-2">
				<h2 className="line-clamp-1 font-semibold text-muted-foreground">
					{NAME}
				</h2>
				<h3 className="text-accent-primary text-sm">{priceBr(PRICE)}</h3>
			</div>
		</div>
	);
};

export { CartProductCard };
