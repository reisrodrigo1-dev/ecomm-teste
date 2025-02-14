"use client";
import { DiscountBadge } from "@/components/price/discount-badge";
import { Price } from "@/components/price/price";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { categoryUrlKeysMap } from "@/constants/products-data";
import { cn } from "@/lib/utils";
import { useCart } from "@/store/cart-store";
import { useProductTree } from "@/store/product-tree-store";
import Image from "next/image";
import Link from "next/link";
import { memo } from "react";
import { toast } from "sonner";
import { Button } from "../../ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "../../ui/card";
import { ProductLabel } from "./product-label";

interface ProductCardProps {
	product: Product;
	className?: string;
}

const ProductCard = memo(({ product, className }: ProductCardProps) => {
	const route = () => {
		return categoryUrlKeysMap[product.ApiEcommerceFrontEndTypes] || "default";
	};

	const { products } = useCart();
	const { addProduct } = useProductTree();

	const handleAddToCart = () => {
		if (products.find((item) => item.SKU === product.SKU)) {
			toast.error("O produto já está no carrinho...");
			return;
		}

		addProduct(product.URLKey);
	};

	return (
		<Card
			className={cn(
				"col h-full select-none overflow-hidden rounded-3xl border-accent shadow-md md:max-w-80",
				className,
			)}
		>
			<Link
				href={`/produto/${route()}/${product.URLKey}`}
				className="group col relative "
			>
				<CardHeader className="group relative p-0">
					<DiscountBadge
						price={product.Price}
						specialPrice={product.SpecialPrice}
						className="absolute top-3 left-2 z-10 shadow-md"
					/>

					<picture className="relative w-full ">
						<AspectRatio
							ratio={3 / 2}
							className="relative scale-90 transform duration-200 group-hover:scale-100"
						>
							<Image
								src={product.SmallImageUrl}
								fill
								loading="lazy"
								alt={product.Name}
								className="rounded-3xl"
								sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
							/>
						</AspectRatio>
						<ProductLabel
							className="absolute bottom-0 z-10 w-full p-3 text-center"
							name={product.Name}
						/>
					</picture>
				</CardHeader>
			</Link>
			<CardContent className="col flex-1 justify-center">
				<Price
					fullPrice={product.Price}
					price={product.SpecialPrice}
				/>
			</CardContent>
			<CardFooter className="flex justify-between">
				<Button
					onClick={handleAddToCart}
					className="rounded-full"
					variant={"mc"}
				>
					Matricule-se
				</Button>
				<Button
					className="rounded-full"
					variant={"ghost"}
					asChild
				>
					<Link href={`/produto/${route()}/${product.URLKey}`}>Saiba mais</Link>
				</Button>
			</CardFooter>
		</Card>
	);
});

export { ProductCard, type ProductCardProps };
