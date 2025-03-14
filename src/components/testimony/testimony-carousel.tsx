import { TestimonyCard } from "@/components/testimony/testimony-card";
import {
	Carousel,
	CarouselContent,
	CarouselItem,
	CarouselNext,
	CarouselPrevious,
} from "@/components/ui/carousel";
import { testimonys } from "@/constants/testiomony-data";
import { cn } from "@/lib/utils";

const TestimonyCarousel = () => {
	return (
		<div className="col contain gap-5">
			<h4 className="text-center font-semibold text-3xl">Depoimentos</h4>
			<Carousel opts={{ align: "start", skipSnaps: true }}>
				<CarouselContent className="max-w-max">
					{testimonys.map((item) => (
						<CarouselItem
							key={item.id}
							className={cn(
								"flex justify-center md:basis-1/1",
								testimonys.length === 2 && "md:basis-1/2",
								testimonys.length >= 3 && "md:basis-1/4",
							)}
						>
							<TestimonyCard
								name={item.name}
								img={item.img}
								content={item.content}
							/>
						</CarouselItem>
					))}
				</CarouselContent>
				<CarouselNext />
				<CarouselPrevious />
			</Carousel>
		</div>
	);
};

export { TestimonyCarousel };
