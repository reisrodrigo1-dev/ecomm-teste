"use client";
import { SubCourseCard } from "@/components/course-menu/sub-course-card";
import { getCourseInfos } from "@/services/service-categories";
import { sendGTMEvent } from "@next/third-parties/google";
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
		queryFn: async () => {
			const data = await getCourseInfos();
			sendGTMEvent({
				event: "categoryView",
				ecommerce: {
					level: "macro",
					item_list_id: "cursos",
					item_list_name: "Todas as Categorias",
					items: data.map((item) => ({
						item_id: item.id,
						item_name: item.text,
					})),
				},
			});

			return data;
		},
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
