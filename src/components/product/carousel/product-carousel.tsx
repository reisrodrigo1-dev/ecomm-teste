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
        className="flex w-full max-w-xs flex-col lg:max-w-4xl xl:max-w-5xl"
      >
        <h1 className="mb-2 text-center font-bold text-3xl">{categoryName}</h1>
        <CarouselContent className="md:flex md:justify-start">
          {products.map((item) => (
            <CarouselItem
              className={cn(
                "flex basis-1/1 justify-center",
                products.length === 2 && "lg:basis-1/2",
                products.length >= 3 && "lg:basis-1/3"
              )}
              key={item.ProductId}
            >
              <div className="h-full w-full max-w-[303px] py-2 pl-4 md:pl-7">
                <ProductCard className="w-full" product={item} />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <div className="max-sm:relative">
          <CarouselPrevious className="max-sm:-top-50 max-sm:right-80 " />
          <CarouselNext className="max-sm:-top-50 max-sm:left-80 " />
        </div>
        {products.length > 4 && (
          <div className="flex justify-end px-2">
            <Button asChild variant={"outline"} type="button">
              <Link href={`categorias/${categoryUrl}`}>Ver mais</Link>
            </Button>
          </div>
        )}
      </Carousel>
    );
  }
);

export { ProductCarousel };
