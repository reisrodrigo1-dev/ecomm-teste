import { TestimonyCard } from "@/components/testimony/testimony-card";
import {
	Carousel,
	CarouselContent,
	CarouselItem,
} from "@/components/ui/carousel";
import { testimonys } from "@/constants/testiomony-data";

interface TestimonyCarouselProps {}

const TestimonyCarousel = (props: TestimonyCarouselProps) => {
	return (
		<Carousel>
			<CarouselContent>
				{testimonys.map((item) => (
					<CarouselItem
						key={item.id}
						className="basis-1/3"
					>
						<TestimonyCard
							name={item.name}
							img={item.img}
							content={item.content}
						/>
					</CarouselItem>
				))}
			</CarouselContent>
		</Carousel>
	);
};

export { TestimonyCarousel, type TestimonyCarouselProps };
