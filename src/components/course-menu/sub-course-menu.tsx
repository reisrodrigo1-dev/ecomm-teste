"use client";
import { SubCourseCard } from "@/components/course-menu/sub-course-card";
import { getCourseInfos } from "@/services/service-categories";
import { SpinnerGapIcon } from "@phosphor-icons/react/dist/ssr";
import { useQuery } from "@tanstack/react-query";

const SubCourseMenu = () => {
	const {
		data: courses,
		isLoading,
		isError,
		error,
	} = useQuery({
		queryKey: ["course-info"],
		queryFn: async () => await getCourseInfos(),
	});

	return (
		<div>
			{isError && error.message}
			{isLoading && (
				<SpinnerGapIcon
					className="animate-spin"
					size={20}
				/>
			)}
			{courses?.map((item, i) => (
				<SubCourseCard
					key={item.id}
					item={item}
					index={i}
				/>
			))}
		</div>
	);
};

export { SubCourseMenu };
