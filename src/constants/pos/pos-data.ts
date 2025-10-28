import { CategoryIds, FrontendType } from "@/constants/categories-data";

const categoriesPos: Categories = {
	POS: {
		id: CategoryIds.POS_CURSOS,
		name: "CURSO",
		categoryUrlKey: "pos-graduacao",
		frontendType: FrontendType.POS,
		urlKey: "",
		color: "bg-course-pos-primary",
		title: "Cursos em Destaque",
		gradient: "",
	},
	MODULAR: {
		id: CategoryIds.POS_MODULES,
		name: "Pós Graduação Modulos",
		categoryUrlKey: "",
		frontendType: FrontendType.POS,
		urlKey: "",
		color: "bg-course-pos-primary",
		title: "Pós Modular",
		gradient: "",
	},
	EVENTS: {
		id: CategoryIds.POS_EVENTS_2,
		name: "Eventos",
		categoryUrlKey: "",
		frontendType: FrontendType.POS,
		urlKey: "",
		color: "bg-course-pos-primary",
		title: "Eventos",
		gradient: "",
	},
} as const;

const categoryEnumPOS = [
	categoriesPos.POS,
	categoriesPos.MODULAR,
	categoriesPos.EVENTS,
];

export { categoryEnumPOS };
