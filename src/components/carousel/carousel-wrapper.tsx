import type { ReactNode } from "react";
import {
	Carousel,
	CarouselContent,
	CarouselNext,
	CarouselPrevious,
} from "../ui/carousel";

interface CarouselWrapperProps {
	children: ReactNode;
}

const CarouselWrapper = ({ children }: CarouselWrapperProps) => {
	return (
		<Carousel>
			<CarouselContent>{children}</CarouselContent>
			<CarouselPrevious />
			<CarouselNext />
		</Carousel>
	);
};

export { CarouselWrapper, type CarouselWrapperProps };
