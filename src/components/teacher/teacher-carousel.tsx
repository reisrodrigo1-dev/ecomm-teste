"use client";
import { TeacherCard } from "@/components/teacher/teacher-card";
import { colorMap } from "@/constants/products-data";

interface TeacherCarouselProps {
	teachers: Teacher[];
	ApiEcommerceFrontEndTypes: Product["ApiEcommerceFrontEndTypes"];
}

const TeacherCarousel = ({
	teachers,
	ApiEcommerceFrontEndTypes,
}: TeacherCarouselProps) => {
	const color =
		colorMap[ApiEcommerceFrontEndTypes].teacher ?? colorMap[0].teacher;

	return (
		<div className="flex max-w-290 flex-wrap gap-5">
			{teachers.map((item) => (
				<TeacherCard
					openOverView={false}
					teacher={item}
					color={color}
					IsCoordinator={item.IsCoordinator}
				/>
			))}
		</div>
	);
};

export { TeacherCarousel, type TeacherCarouselProps };
