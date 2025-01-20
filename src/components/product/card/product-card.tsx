import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import { memo } from "react";
import { DiscountBadge } from "../../price/discount-badge";
import { Price } from "../../price/price";
import { Button } from "../../ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "../../ui/card";
import { ProductLabel } from "./product-label";

interface ProductCardProps {
	image: string;
	price: number | string;
	name: string;
	link: string;
	fullPrice: number | string;
	className?: string;
}

const ProductCard = memo(
	({ link, image, price, name, fullPrice, className }: ProductCardProps) => {
		return (
			<Card
				className={cn(
					className,
					"flex select-none flex-col overflow-hidden rounded-3xl border-accent md:max-w-80",
				)}
			>
				<Link
					href={link}
					className="group relative"
				>
					<CardHeader className="group relative p-0">
						<DiscountBadge
							discount={23}
							className="absolute top-3 left-2 z-20"
						/>
						<picture className="relative h-52 w-full scale-90 transform duration-200 group-hover:scale-100 ">
							<Image
								src={image}
								fill
								alt={name}
								className="rounded-3xl"
								sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
							/>
						</picture>
						<ProductLabel
							className="absolute bottom-0 z-10 w-full p-3 text-center"
							name={name}
						/>
					</CardHeader>
				</Link>
				<CardContent>
					<Price
						fullPrice={fullPrice}
						price={price}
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
	},
);

export { ProductCard, type ProductCardProps };
