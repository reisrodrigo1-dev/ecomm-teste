"use client";
import { TeacherCard } from "@/components/teacher/teacher-card";
import {
	Carousel,
	CarouselContent,
	CarouselItem,
	CarouselNext,
	CarouselPrevious,
} from "@/components/ui/carousel";
import { cn } from "@/lib/utils";
import { useState } from "react";

interface TeacherCarouselProps {
	teachers: Teacher[];
}

const TeacherCarousel = ({ teachers }: TeacherCarouselProps) => {
	const [openOverView, setOpenOverView] = useState<number | null>(null);

	const handleOpen = (teacherId: number) => {
		if (teacherId === openOverView) return setOpenOverView(null);

		return setOpenOverView(teacherId);
	};

	return (
		<Carousel
			orientation="vertical"
			opts={{ align: "start", active: true, skipSnaps: true }}
			className="h-max "
		>
			<CarouselContent
				data-open={!!openOverView}
				className="-mt-1 max-h-[570px] select-none"
			>
				{teachers.map((item) => (
					<CarouselItem
						className={cn(teachers.length >= 3 && "basis-1/3")}
						key={item.TeacherId}
						onClick={() => handleOpen(item.TeacherId)}
					>
						<TeacherCard
							openOverView={openOverView === item.TeacherId}
							teacher={item}
							IsCoordinator={item.IsCoordinator}
						/>
					</CarouselItem>
				))}
			</CarouselContent>

			<CarouselNext className="top-1/1 left-2/3" />
			<CarouselPrevious className="top-1/1 left-1/3" />
		</Carousel>
	);
};

export { TeacherCarousel, type TeacherCarouselProps };
