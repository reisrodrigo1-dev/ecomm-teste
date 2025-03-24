import { cn } from "@/lib/utils";
import Link from "next/link";
import { memo } from "react";
import { Button } from "../../ui/button";
import {
	Carousel,
	CarouselContent,
	CarouselItem,
	CarouselNext,
	CarouselPrevious,
} from "../../ui/carousel";
import { ProductCard } from "../card/product-card";

interface ProductProductProps {
	products: ProductList[];
	categoryUrl: string;
	categoryName?: string;
}

const ProductCarousel = memo(
	({ products, categoryUrl, categoryName }: ProductProductProps) => {
		return (
			<Carousel
				opts={{
					align: "center",
					skipSnaps: true,
				}}
				className="flex w-full max-w-xs flex-col md:max-w-5xl"
			>
				<h1 className="mb-2 text-center font-bold text-3xl">{categoryName}</h1>
				<CarouselContent className="md:flex md:justify-start">
					{products.map((item) => (
						<CarouselItem
							className={cn(
								"md:basis-1/1",
								products.length >= 3 && "md:basis-1/3",
								products.length === 2 && "md:basis-1/2",
							)}
							key={item.ProductId}
						>
							<div className="h-full p-2 pl-4 md:pl-7">
								<ProductCard
									className="max-w-72"
									product={item}
								/>
							</div>
						</CarouselItem>
					))}
				</CarouselContent>
				<CarouselPrevious />
				<CarouselNext />
				{products.length > 4 && (
					<div className="flex justify-end px-2">
						<Button
							asChild
							variant={"outline"}
							type="button"
						>
							<Link href={`categorias/${categoryUrl}`}>Ver mais</Link>
						</Button>
					</div>
				)}
			</Carousel>
		);
	},
);

export { ProductCarousel };
