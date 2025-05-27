"use client";
import { DiscountBadge } from "@/components/price/discount-badge";
import { Price } from "@/components/price/price";
import { Spinner } from "@/components/special/spinner";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { buyButtonText, colorMap } from "@/constants/products-data";
import { cn } from "@/lib/utils";
import serviceSession from "@/services/service-session";
import { useCart } from "@/store/cart-store";
import Image from "next/image";
import Link from "next/link";
import { memo, useState } from "react";
import { toast } from "sonner";
import { Button } from "../../ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "../../ui/card";
import { ProductLabel } from "./product-label";
import { categoryUrlKeysMap, FrontendType } from "@/constants/categories-data";
import { toastData } from "@/constants/toast-data";
import { Skeleton } from "@/components/ui/skeleton";
import { HeartStraightIcon } from "@phosphor-icons/react/dist/ssr";

interface ProductCardProps {
	product: ProductList;
	className?: string;
}

const ProductCard = memo(({ product, className }: ProductCardProps) => {
	const [isLoading, setIsLoading] = useState(false);
	const { addCartItem } = useCart();

	const routePrefix =
		categoryUrlKeysMap[product.ApiEcommerceFrontEndTypes] || "default";

	const route = `/produto/${routePrefix}/${product.URLKey}`;

	const handleAddToCart = async () => {
		const session = await serviceSession();

		if (session) {
			setIsLoading(true);

			try {
				await addCartItem({ URLKey: product.URLKey });
				setIsLoading(false);
			} catch {
				toast.error(toastData.cart.error.duplicateItem);
			}

			setIsLoading(false);
			return;
		}

		return toast.error(toastData.cart.error.unlogged);
	};

	const buttonColor =
		colorMap[product.ApiEcommerceFrontEndTypes]?.color ?? "bg-green-500";

	return (
		<Card
			className={cn(
				"col h-[400px] w-[275px] select-none overflow-hidden rounded-3xl border-accent shadow-md",
				className,
			)}
		>
			<Link
				href={route}
				className="group col relative "
			>
				<CardHeader className="group relative p-0">
					<DiscountBadge
						price={product.Price}
						specialPrice={product.SpecialPrice}
						className="absolute top-3 left-2 z-10 shadow-md"
					/>

					<picture className="relative w-full overflow-hidden ">
						<AspectRatio
							ratio={3 / 2}
							className="relative scale-90 transform duration-200 group-hover:scale-100"
						>
							{product.SmallImageUrl && (
								<Image
									src={product.SmallImageUrl}
									fill
									loading="lazy"
									alt={product.Name}
									className="rounded-3xl"
									sizes="(max-width: 768px) 100vw, (max-width: 1200px) 70vw, 33vw"
								/>
							)}
							{!product.SmallImageUrl && (
								<Skeleton className="absolute size-full object-fill" />
							)}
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
					className={`w-full flex-1 rounded-full dark:text-foreground ${buttonColor}`}
					variant={"mc"}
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
						<HeartStraightIcon />
					</Button>
				)}
			</CardFooter>
		</Card>
	);
});

export { ProductCard, type ProductCardProps };
