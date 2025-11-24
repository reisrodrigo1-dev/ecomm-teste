import { CategoryIds, FrontendType } from "@/constants/categories-data";

const categoriesOab: Categories = {
	EXAME45: {
		id: CategoryIds.OAB_EXAME_45,
		name: "EXAME - 45",
		categoryUrlKey: "OAB-1-Fase-45-Exame",
		frontendType: FrontendType.OAB,
		urlKey: "OAB",
		color: "bg-course-oab-primary",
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
		color: "bg-course-oab-primary",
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
		color: "bg-course-oab-primary",
		title: "COMECE SEUS ESTUDOS AGORA!",
		active: false,
	},
	ASSINATURAS: {
		id: CategoryIds.OAB_ASS,
		name: "PLANOS DE ASSINATURA",
		categoryUrlKey: "oab-1-fase-planos-de-assinatura",
		frontendType: FrontendType.OAB,
		urlKey: "OAB",
		color: "bg-course-oab-primary",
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
		color: "bg-course-oab-primary",
		title: "EVENTOS",
		active: true,
	},
} as const;

const categoryEnumEvents = Object.values(events).filter((item) => item.active);
const categoryEnumOAB = Object.values(categoriesOab).filter(
	(item) => item.active,
);

const calendarOab: Record<"exame" | "cronograma", Calendar[]> = {
	exame: [
		{
			content: "Edital de Abertura",
			day: "01",
			id: 1,
			month: "Out",
		},
		{
			content: "Período de inscrições",
			day: "06 a 13",
			id: 2,
			month: "Out",
		},
		{
			content: "Exame 44º - Edital Complementar da Repescagem",
			day: "10",
			id: 3,
			month: "Nov",
		},
		{
			content: "Inscrições na Repescagem - Reprovados no Exame 44º",
			day: "17 a 24",
			id: 4,
			month: "Nov",
		},
		{
			content: "Prova Objetiva - 1ª fase",
			day: "21",
			id: 5,
			month: "Dez",
		},
		{
			content: "Prova - 2ªfase",
			day: "22",
			id: 6,
			month: "Fev",
		},
	],
	cronograma: [
		{
			content: "TOP 10 - Início",
			day: "17",
			month: "Nov",
			id: 1,
		},
		{
			content: "Regular FDS OAB 46º Exame",
			day: "22",
			month: "Nov",
			id: 2,
		},
		{
			content: "Intensivo Semanal OAB 46º Exame",
			day: "24",
			month: "Nov",
			id: 3,
		},

		{
			content: "Top 10",
			day: "24",
			month: "Nov",
			id: 4,
		},
		{
			content: "Extensivo 46º Exame",
			day: "Início imediato",
			id: 5,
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
