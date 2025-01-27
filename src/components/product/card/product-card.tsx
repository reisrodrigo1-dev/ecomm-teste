import { DiscountBadge } from "@/components/price/discount-badge";
import { Price } from "@/components/price/price";
import { CategoryUrlKey, FrontendId } from "@/data/course-data";
import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import { memo } from "react";
import { Button } from "../../ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "../../ui/card";
import { ProductLabel } from "./product-label";

interface ProductCardProps {
	product: Product;
	className?: string;
}

const ProductCard = memo(({ product, className }: ProductCardProps) => {
	const route = () => {
		switch (product.ApiEcommerceFrontEndTypes) {
			case FrontendId.OAB:
				return CategoryUrlKey.OAB;
			case FrontendId.OAB2:
				return CategoryUrlKey.OAB2;
			case FrontendId.POS:
				return CategoryUrlKey.POS;
			case FrontendId.CONT:
				return CategoryUrlKey.CONT;
			case FrontendId.PRACT:
				return CategoryUrlKey.PRACT;
			default:
				return "default";
		}
	};

	return (
		<Card
			className={cn(
				className,
				"flex select-none flex-col overflow-hidden rounded-3xl border-accent shadow-md md:max-w-80",
			)}
		>
			<Link
				href={`/produto/${route()}/${product.URLKey}`}
				className="group relative"
			>
				<CardHeader className="group relative p-0">
					<DiscountBadge
						price={product.Price}
						specialPrice={product.SpecialPrice}
						className="absolute top-3 left-2 z-20 shadow-md"
					/>
					<picture className="relative h-52 w-full scale-90 transform duration-200 group-hover:scale-100 ">
						<Image
							src={product.SmallImageUrl}
							fill
							alt={product.Name}
							className="rounded-3xl"
							sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
						/>
					</picture>
					<ProductLabel
						className="absolute bottom-0 z-10 w-full p-3 text-center"
						name={product.Name}
					/>
				</CardHeader>
			</Link>
			<CardContent>
				<Price
					fullPrice={product.Price}
					price={product.SpecialPrice}
				/>
			</CardContent>
			<CardFooter className="flex justify-between">
				<Button
					className="rounded-full"
					variant={"mc"}
				>
					Matricule-se
				</Button>
				<Button
					className="rounded-full"
					variant={"ghost"}
				>
					Saiba mais
				</Button>
			</CardFooter>
		</Card>
	);
});

export { ProductCard, type ProductCardProps };
