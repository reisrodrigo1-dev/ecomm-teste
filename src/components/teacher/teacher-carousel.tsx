"use client";
import { TeacherCard } from "@/components/teacher/teacher-card";

interface TeacherCarouselProps {
	teachers: Teacher[];
}

const TeacherCarousel = ({ teachers }: TeacherCarouselProps) => {
	return (
		<div className="flex max-w-290 flex-wrap gap-5">
			{teachers.map((item) => (
				<TeacherCard
					openOverView={false}
					teacher={item}
					IsCoordinator={item.IsCoordinator}
				/>
			))}
		</div>
	);
};

export { TeacherCarousel, type TeacherCarouselProps };
