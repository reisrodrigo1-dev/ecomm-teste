"use client";
import { DiscountBadge } from "@/components/price/discount-badge";
import { Price } from "@/components/price/price";
import { Spinner } from "@/components/special/spinner";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Skeleton } from "@/components/ui/skeleton";
import { buyButtonText, colorMap } from "@/constants/products-data";
import { toastData } from "@/constants/toast-data";
import { cn } from "@/lib/utils";
import serviceSession from "@/services/service-session";
import { useCart } from "@/store/cart-store";
import { HeartStraightIcon } from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";
import Link from "next/link";
import { memo, useState } from "react";
import { toast } from "sonner";
import { Button } from "../../ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "../../ui/card";
import { ProductLabel } from "./product-label";
import { useRouter } from "next/navigation";
import { useModal } from "@/store/modal-store";

interface ProductCardProps {
	product: ProductList;
	className?: string;
}

const ProductCard = memo(({ product, className }: ProductCardProps) => {
	const [isLoading, setIsLoading] = useState(false);
	const { handleLoginModalOpen } = useModal();
	const { addCartItem } = useCart();
	const { push } = useRouter();

	// const routePrefix =
	// 	categoryUrlKeysMap[product.ApiEcommerceFrontEndTypes] || "default";

	const route = `/produto/${product.URLKey}`;

	const handleAddToCart = async () => {
		setIsLoading(true);

		const session = await serviceSession();
		if (!session) {
			toast.error(toastData.cart.error.unlogged);
			handleLoginModalOpen();
			return setIsLoading(false);
		}

		try {
			const data = await addCartItem({ URLKey: product.URLKey });
			setIsLoading(false);
			if (data?.redirect) return push(data.redirect);
			return;
		} catch {
			toast.error(toastData.cart.error.duplicateItem);
		}

		setIsLoading(false);

		return;
	};

	const buttonColor =
		colorMap[product.ApiEcommerceFrontEndTypes]?.color ?? "bg-green-500";

	return (
		<Card
			className={cn(
				"col relative h-[400px] w-[275px] select-none overflow-hidden rounded-2xl border-accent shadow-md",
				className,
			)}
		>
			<DiscountBadge
				price={product.Price}
				specialPrice={product.SpecialPrice}
				className="absolute top-2 left-2 z-10 m-1 shadow-md"
			/>
			<CardHeader className="group relative h-full max-h-[180px] p-2 duration-200 hover:p-0">
				<Link
					href={route}
					className="group col relative"
				>
					<picture className="relative w-full overflow-hidden">
						<AspectRatio
							ratio={3 / 2}
							className="relative"
						>
							{product.SmallImageUrl && (
								<Image
									src={product.SmallImageUrl}
									fill
									loading="lazy"
									alt={product.Name}
									className="rounded-[8px]"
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
				</Link>
			</CardHeader>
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
