import { TeacherCategoriesCarousel } from "@/components/teacher/teacher-categories/teacher-categories-carousel";
import { getSingleProductBySlug } from "@/services/service-products";

interface TeacherCategoryRenderProps {
	slug: string;
}

const TeacherCategoryRender = async ({ slug }: TeacherCategoryRenderProps) => {
	const data = await getSingleProductBySlug(slug);
	return (
		<div className="col w-full justify-center gap-5 py-10">
			<p className="text-center font-bold font-poppins text-4xl text-muted-foreground">
				Conheça nosso time e professores!
			</p>
			<TeacherCategoriesCarousel teachers={data.Teachers} />
		</div>
	);
};

export { TeacherCategoryRender, type TeacherCategoryRenderProps };
