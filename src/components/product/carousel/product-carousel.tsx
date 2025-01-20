import Link from "next/link";
import { memo } from "react";
import { Button, buttonVariants } from "../../ui/button";
import {
	Carousel,
	CarouselContent,
	CarouselItem,
	CarouselNext,
	CarouselPrevious,
} from "../../ui/carousel";
import { ProductCard } from "../card/product-card";

interface ProductProductProps {
	products: Product[];
	categoryUrl: string;
}

const ProductCarousel = memo(
	({ products, categoryUrl }: ProductProductProps) => {
		return (
			<Carousel
				opts={{
					align: "center",
					skipSnaps: true,
				}}
				className="flex w-full max-w-xs flex-col md:max-w-5xl"
			>
				<CarouselContent className="md:flex md:justify-start">
					{products.map((item) => (
						<CarouselItem
							className="md:basis-1/3"
							key={item.ProductId}
						>
							<div className="p-2 pl-4 md:pl-7">
								<ProductCard
									className="max-w-72"
									fullPrice={item.Price}
									price={item.SpecialPrice}
									image={item.SmallImageUrl}
									link={item.URLKey}
									name={item.Name}
								/>
							</div>
						</CarouselItem>
					))}
				</CarouselContent>
				<CarouselPrevious />
				<CarouselNext />
				<div className="flex justify-end">
					<Button
						asChild
						variant={"outline"}
						type="button"
					>
						<Link href={categoryUrl}>Ver mais</Link>
					</Button>
				</div>
			</Carousel>
		);
	},
);

export { ProductCarousel };
