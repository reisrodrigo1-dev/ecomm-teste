import { CategoryIds, FrontendType } from "@/constants/products-data";

const categoriesPos: Categories = {
	DESTAQUES: {
		id: CategoryIds.POS,
		name: "DESTAQUES",
		categoryUrlKey: "pos-graduacao",
		frontendType: FrontendType.POS,
		urlKey: "",
		color: "bg-course-pos-primary",
		title: "Cursos em Destaque",
		gradient: "",
	},
} as const;

const videosPos = [];

const contestPos: CourseCards[] = [];
const categoryEnumPOS = [categoriesPos.DESTAQUES];

export { categoryEnumPOS };
