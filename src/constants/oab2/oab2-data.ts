import { CategoryIds, FrontendType } from "@/constants/categories-data";

const categoriesOab2: Categories = {
	CURSOS: {
		id: CategoryIds.OAB_2,
		name: "CURSOS",
		categoryUrlKey: "oab-2-fase",
		frontendType: FrontendType.OAB_2,
		urlKey: "OAB2",
		title: "COMECE SEUS ESTUDOS AGORA!",
		color: "bg-course-oab-primary",
	},
	MENTORIAS: {
		id: CategoryIds.OAB_2_MENTOR,
		name: "Mentorias",
		categoryUrlKey: "oab-2-fase-mentorias",
		frontendType: FrontendType.OAB_2,
		urlKey: "OAB2",
		color: "bg-course-oab-primary",
		title: "COMECE SEUS ESTUDOS AGORA!",
	},
	SIMULADOS: {
		id: CategoryIds.OAB_2_SIM,
		name: "Pacote de Simulados",
		categoryUrlKey: "oab-2-fase-pacotes-de-simulados",
		frontendType: FrontendType.OAB_2,
		urlKey: "OAB2",
		color: "bg-course-oab-primary",
		title: "COMECE SEUS ESTUDOS AGORA!",
	},
} as const;

const oab2Slides = [
	{
		id: 1,
		img: "/thumb-2fase.jpg",
		link: "https://www.youtube.com/watch?v=dK-UW3eC0X8&list=PLT4MVOUvZvO13urfDq7djU4ekU3VI0chd&index=3",
	},

	{
		id: 2,
		img: "/thumb_empre.jpg",
		link: "https://www.youtube.com/live/Gwjk1aT4DYo",
	},

	{
		id: 3,
		img: "/thumb_const.jpg",
		link: "https://www.youtube.com/live/C-iBfKdH3aA",
	},

	{
		id: 4,
		img: "/thumb_civil.jpg",
		link: "https://www.youtube.com/live/rke7Xq1HTII",
	},

	{
		id: 5,
		img: "/thumb_penal.jpg",
		link: "https://www.youtube.com/live/pXIzTL0ToNE",
	},

	{
		id: 6,
		img: "/thumb_trabalho.jpg",
		link: "https://www.youtube.com/live/xpCwsQBW6No",
	},
];

const calendarOab2: Calendar[] = [
	{
		id: 1,
		content: "Divulgação do gabarito definitivo e resultado preliminar.",
		day: "12",
		month: "Mar",
		link: "teste",
	},
	{
		id: 2,
		content: "Prazo recursal acerca do resultado preliminar da prova.",
		day: "13 - 16",
		month: "Mar",
		link: "teste",
	},
	{
		id: 3,
		content: "Decisão dos recursos e divulgação do resultado final.",
		day: "27",
		month: "Mar",
		link: "teste",
	},
]; // TODO colocar os coisos certos

const categoryEnumOAB2 = [categoriesOab2.CURSOS, categoriesOab2.SIMULADOS];

export { categoryEnumOAB2, oab2Slides, categoriesOab2, calendarOab2 };
