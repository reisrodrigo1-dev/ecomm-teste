"use client";
import { Spinner } from "@/components/special/spinner";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Button } from "@/components/ui/button";
import { buyButtonText } from "@/constants/products-data";
import { useHandleAddToCart } from "@/hooks/handle-add-to-cart";
import { HeartStraight } from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";
import Link from "next/link";

interface FilterProductCardProps {
	product: ProductList;
}

const FilterProductCard = ({ product }: FilterProductCardProps) => {
	const { handleAddToCart, isLoading } = useHandleAddToCart({
		URLKey: product.URLKey,
	});
	return (
		<div className="col w-full max-w-72 overflow-hidden rounded-lg bg-background text-muted-foreground">
			<Link
				href={`produto/${product.URLKey}`}
				title={product.Name}
				className="transition-all duration-200 hover:brightness-75"
			>
				<AspectRatio ratio={16 / 9}>
					<Image
						alt={product.Name}
						src={product.SmallImageUrl}
						fill
					/>
				</AspectRatio>
			</Link>
			<div className="col gap-5 p-5">
				<div className="max-w-[250px]">
					<h2 className="line-clamp-2">{product.Name}</h2>
				</div>
				<div className="flex items-center justify-between">
					<Button
						onClick={handleAddToCart}
						className="w-max rounded-full bg-accent-primary p-3"
						disabled={isLoading}
					>
						{isLoading && <Spinner />}
						{!isLoading && buyButtonText}
					</Button>

					{false && (
						<Button
							variant={"ghost"}
							className=""
						>
							<HeartStraight />
						</Button>
					)}
				</div>
			</div>
		</div>
	);
};

export { FilterProductCard, type FilterProductCardProps };
