import { CategoryIds, FrontendType } from "@/constants/categories-data";

const categoriesOab: Categories = {
	EXAME45: {
		id: CategoryIds.OAB_EXAME_45,
		name: "EXAME - 45",
		categoryUrlKey: "OAB-1-Fase-45-Exame",
		frontendType: FrontendType.OAB,
		urlKey: "OAB",
		colors: { primary: "bg-course-oab-primary" },
		title: "COMECE SEUS ESTUDOS AGORA!",
		active: true,
		itemsPerView: 4,
	},
	Exame45: {
		id: CategoryIds.OAB_EXAME_46,
		name: "EXAME - 46",
		categoryUrlKey: "OAB-1-Fase-46-Exame",
		frontendType: FrontendType.OAB,
		urlKey: "OAB",
		colors: { primary: "bg-course-oab-primary" },
		title: "COMECE SEUS ESTUDOS AGORA!",
		active: true,
		itemsPerView: 4,
	},

	EVENTOS: {
		id: CategoryIds.OAB_EVENT,
		name: "EVENTOS",
		categoryUrlKey: "oab-1-fase-eventos",
		frontendType: FrontendType.OAB,
		urlKey: "OAB",
		colors: { primary: "bg-course-oab-primary" },
		title: "COMECE SEUS ESTUDOS AGORA!",
		active: false,
	},
	ASSINATURAS: {
		id: CategoryIds.OAB_ASS,
		name: "PLANOS DE ASSINATURA",
		categoryUrlKey: "oab-1-fase-planos-de-assinatura",
		frontendType: FrontendType.OAB,
		urlKey: "OAB",
		colors: { primary: "bg-course-oab-primary" },
		title: "COMECE SEUS ESTUDOS AGORA!",
		active: true,
	},
} as const;

const events: Categories = {
	events: {
		id: CategoryIds.EVENTOS_PRIMEIRA_FASE,
		name: "EVENTOS",
		categoryUrlKey: "eventos",
		frontendType: FrontendType.OAB,
		urlKey: "",
		colors: { primary: "bg-course-oab-primary" },
		title: "EVENTOS",
		active: true,
	},
} as const;

const categoryEnumEvents = Object.values(events).filter((item) => item.active);
const categoryEnumOAB = Object.values(categoriesOab).filter(
	(item) => item.active,
);

const calendarOab: Record<"exame45" | "exame46", Calendar[]> = {
	exame45: [
		{
			id: 1,
			content: "Inicio das novas turmas do TOP10",
			day: "Inicio Imediato",
			month: "Dez",
		},
		{
			id: 2,
			content: "Realização da 1ª fase (prova objetiva)",
			day: "21",
			month: "Dez",
		},
		{
			id: 3,
			content: "Início das turmas de 2ª Fase Regular",
			day: "22",
			month: "Dez",
		},
		{
			id: 4,
			content: "Prazo recursal contra o gabarito preliminar da 1ª fase",
			day: "23 a 26",
			month: "Dez",
		},
		{
			id: 5,
			content:
				"Divulgação do gabarito definitivo da 1ª fase e resposta aos recursos",
			day: "19",
			month: "Jan",
		},
		{
			id: 6,
			content: "Resultado preliminar da 1ª fase",
			day: "19",
			month: "Jan",
		},
		{
			id: 7,
			content: "Prazo limite para pagamento de reaproveitamento",
			day: "21",
			month: "Jan",
		},
		{
			id: 8,
			content: "Divulgação do resultado final da 1ª fase (prova objetiva)",
			day: "30",
			month: "Jan",
		},
		{
			id: 9,
			content: "Realização da 2ª fase (prova prático-profissional)",
			day: "22",
			month: "Fev",
		},
		{
			id: 10,
			content:
				"Divulgação do padrão de resposta preliminar da prova prático-profissional",
			day: "22",
			month: "Fev",
		},
		{
			id: 11,
			content:
				"Divulgação do padrão de respostas definitivo e do resultado preliminar da 2ª fase",
			day: "17",
			month: "Mar",
		},
		{
			id: 12,
			content: "Prazo recursal acerca do resultado preliminar da 2ª fase",
			day: "18 a 20",
			month: "Mar",
		},
		{
			id: 13,
			content:
				"Decisão dos recursos acerca do resultado preliminar e divulgação do resultado final do Exame",
			day: "01",
			month: "Abr",
		},
	],
	exame46: [
		{
			id: 1,
			content: "Inicio das turmas do Extensivo 46",
			day: "Inicio Imediato",
			month: "Dez",
		},
		{
			id: 2,
			content: "Regular",
			day: "06",
			month: "Dez",
		},
		{
			id: 3,
			content: "Intensivo",
			day: "08",
			month: "Dez",
		},
		{
			id: 4,
			content: "Edital",
			day: "29",
			month: "Jan",
		},
		{
			id: 5,
			content: "Prova Objetiva - 1ª fase (Previsão)",
			day: "26/Abril ou 03/Maio",
		},
		{
			id: 6,
			content: "Prova - 2ª fase (Previsão)",
			day: "14 ou 21",
			month: "Jun",
		},
	],
} as const;

const oabVideos = [
	{
		id: 1,
		img: "https://campanhas.meucurso.com.br/thumb_oa1-01.jpg",
		link: "https://youtube.com/watch?v=FK7WRfIvIxc",
	},
	{
		id: 2,
		img: "https://campanhas.meucurso.com.br/thumb_oa1-02.jpg",
		link: "https://www.youtube.com/watch?v=0jubwKSQmsE",
	},
	{
		id: 3,
		img: "https://campanhas.meucurso.com.br/thumb_oa1-03.jpg",
		link: "https://www.youtube.com/live/PoZgX5WoBWk",
	},
];

export {
	categoryEnumOAB,
	categoriesOab,
	events,
	oabVideos,
	calendarOab,
	categoryEnumEvents,
};
