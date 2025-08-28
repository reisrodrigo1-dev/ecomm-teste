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
		itemsPerView: 4,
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
		content: "Realização da 1ª fase (prova objetiva)",
		day: "17",
		month: "Ago",
	},
	{
		id: 2,
		content: "Divulgação do gabarito preliminar da prova objetiva",
		day: "17",
		month: "Ago",
	},
	{
		id: 3,
		content: "19h aula estratégia de estudos da 2ª Fase",
		day: "18",
		month: "Ago",
		highlighted: true,
	},
	{
		id: 4,
		content: "Prazo recursal contra o gabarito preliminar da 1ª fase",
		day: "18/08 a 20/08",
		month: "Ago",
	},
	{
		id: 5,
		content: "Início das aulas regulares 2ª fase OAB MeuCurso",
		day: "19",
		month: "Ago",
		highlighted: true,
	},
	{
		id: 6,
		content:
			"Divulgação do gabarito definitivo da 1ª fase e resposta aos recursos",
		day: "03",
		month: "Set",
		highlighted: false,
	},
	{
		id: 7,
		content: "Resultado preliminar da 1ª fase",
		day: "03",
		month: "Set",
		highlighted: false,
	},
	{
		id: 8,
		content:
			"Prazo recursal contra o resultado preliminar da 1ª fase (erro material)",
		day: "04 a 05",
		month: "Set",
		highlighted: false,
	},
	{
		id: 9,
		content: "Divulgação do resultado final da 1ª fase (prova objetiva)",
		day: "17",
		month: "Set",
		highlighted: false,
	},
	{
		id: 10,
		content:
			"Divulgação dos locais de realização da prova prático-profissional",
		day: "13",
		month: "Out",
		highlighted: false,
	},
	{
		id: 11,
		content: "Realização da 2ª fase (prova prático-profissional)",
		day: "19",
		month: "Out",
		highlighted: false,
	},
	{
		id: 12,
		content:
			"Divulgação do padrão de resposta preliminar da prova prático-profissional",
		day: "19",
		month: "Out",
		highlighted: false,
	},
];

const categoryEnumOAB2 = [categoriesOab2.CURSOS, categoriesOab2.SIMULADOS];

export { categoryEnumOAB2, oab2Slides, categoriesOab2, calendarOab2 };
