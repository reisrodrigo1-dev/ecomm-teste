import { TeacherCard } from "@/components/teacher/teacher-card";
import {
	Carousel,
	CarouselContent,
	CarouselItem,
} from "@/components/ui/carousel";
import { cn } from "@/lib/utils";

interface TeacherCarouselProps {
	teachers: Teacher[];
}

const TeacherCarousel = ({ teachers }: TeacherCarouselProps) => {
	return (
		<Carousel
			opts={{ align: "center", active: true, skipSnaps: true }}
			className="w-full max-w-6xl overflow-hidden "
		>
			<div className="peer pointer-events-none absolute inset-y-0 right-0 z-20 w-32 bg-gradient-to-l from-background to-transparent" />
			<CarouselContent className="relative flex select-none">
				{teachers.map((item) => (
					<CarouselItem
						className={cn(
							"col relative w-max max-w-max items-center justify-center",
							teachers.length >= 3 && "basis-1/2",
						)}
						key={item.TeacherId}
					>
						<TeacherCard teacher={item} />
					</CarouselItem>
				))}
			</CarouselContent>
		</Carousel>
	);
};

export { TeacherCarousel, type TeacherCarouselProps };
