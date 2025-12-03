import { CategoryIds, FrontendType } from "@/constants/categories-data";

const categories: Categories = {
	EVENT: {
		id: CategoryIds.OAB_EVENT,
		name: "EVENTOS",
		categoryUrlKey: "",
		frontendType: FrontendType.OAB,
		urlKey: "",
		colors: { primary: "bg-events-primary" },
		title: "EVENTOS",
	},
} as const;

const buttonEventData = {
	text: "Inscreva-se para ficar antenado nas novidades",
	link: "https://conteudo.meucurso.com.br/detona-oab-1-fase",
};

const categoriesEvent = [categories.EVENT];

export { categoriesEvent, buttonEventData };
