import { CategoryIds, FrontendType } from "@/constants/categories-data";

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

const categoryEnumPOS = [categoriesPos.DESTAQUES];

export { categoryEnumPOS };
