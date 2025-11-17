import { CategoryIds, FrontendType } from "@/constants/categories-data";

const categoriesOab2: Categories = {
	CURSOS: {
		id: CategoryIds.OAB_2_PAGE,
		name: "CURSOS",
		categoryUrlKey: "oab-2-fase",
		frontendType: FrontendType.OAB_2,
		urlKey: "OAB2",
		title: "COMECE SEUS ESTUDOS AGORA!",
		color: "bg-course-oab-primary",
		itemsPerView: 4,
	},
	// RETA: {
	// 	id: CategoryIds.RETA_FINAL,
	// 	name: "Reta Final",
	// 	categoryUrlKey: "oab-2-fase-reta-final",
	// 	frontendType: FrontendType.OAB_2,
	// 	urlKey: "OAB2",
	// 	color: "bg-course-oab-primary",
	// 	title: "COMECE SEUS ESTUDOS AGORA!",
	// },
	// RESOL_QUEST: {
	// 	id: CategoryIds.RESOL_QUEST,
	// 	name: "Resolução de Questões",
	// 	urlKey: "",
	// 	categoryUrlKey: "",
	// 	frontendType: 0,
	// 	color: "bg-course-oab-primary",
	// 	title: "COMECE SEUS ESTUDOS AGORA!",
	// },
	SIMULADOS: {
		id: CategoryIds.OAB_2_SIM,
		name: "Pacote de Simulados",
		categoryUrlKey: "oab-2-fase-pacotes-de-simulados",
		frontendType: FrontendType.OAB_2,
		urlKey: "OAB2",
		color: "bg-course-oab-primary",
		title: "COMECE SEUS ESTUDOS AGORA!",
	},
	MENTORIAS: {
		id: CategoryIds.OAB_2_MENTOR,
		name: "Mentorias",
		urlKey: "",
		categoryUrlKey: "",
		color: "bg-course-oab-primary",
		title: "COMECE SEUS ESTUDOS AGORA!",
		frontendType: FrontendType.OAB_2,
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
		content:
			"	Publicação do Edital Complementar (reaproveitamento da 1ª fase)",
		day: "10",
		month: "Nov",
	},
	{
		id: 2,
		content: "Resultado Preliminar 2a fase 44º",
		day: "11",
		month: "Nov",
	},
	{
		id: 3,
		content: "Início dos Cursos de 2a Fase Repescagem",
		day: "13",
		month: "Nov",
	},
	{
		id: 4,
		content:
			"Prazo de inscrição para reaproveitamento da 1ª fase do 44º Exame de Ordem Unificado",
		day: "24",
		month: "Nov",
	},
	{
		id: 5,
		content: "Resultado definitivo da 2a Fase 44º",
		day: "26",
		month: "Nov",
	},
	{
		id: 6,
		content: "Prazo limite para pagamento da taxa de inscrição 1ª Fase 45º",
		day: "27",
		month: "Dez",
	},
	{
		id: 7,
		content: "Início novas turmas de 2a Fase Repescagem",
		day: "27",
		month: "Nov",
	},
	{
		id: 8,
		content: "Realização da 1ª fase (prova objetiva)",
		day: "21",
		month: "Dez",
	},
	{
		id: 9,
		content: "Início das turmas de 2a Fase Regular",
		day: "22",
		month: "Dez",
	},
	{
		id: 10,
		content: "Prazo recursal contra o gabarito preliminar da 1ª fase",
		day: "23 a 26",
		month: "Dez",
	},
	{
		id: 11,
		content:
			"Divulgação do gabarito definitivo da 1ª fase e resposta aos recursos",
		day: "19",
		month: "Jan",
	},
	{
		id: 12,
		content: "Resultado preliminar da 1ª fase",
		day: "19",
		month: "Jan",
	},
	{
		id: 13,
		content: "Prazo limite para pagamento de rearoveitamento",
		day: "21",
		month: "Jan",
	},
	{
		id: 14,
		content:
			"Divulgação do resultado final da 1ª fase (prova objetiva)",
		day: "30",
		month: "Jan",
	},
	{
		id: 15,
		content:
			"Realização da 2ª fase (prova prático-profissional)",
		day: "22",
		month: "Fev",
	},
	{
		id: 16,
		content:
			"Divulgação do padrão de resposta preliminar da prova prático-profissional",
		day: "22",
		month: "Fev",
	}
];

const recommendedCards = [
	{
		id: 1,
		courseName: "curso 2ª fase",
		title: "regular essencial",
		subtitle: "Indicado para quem já prestou e deseja focar no conteúdo",
		recommended: false,
		content: [
			{ emoji: "✅", text: "Aulas ao vivo e gravadas" },
			{ emoji: "✅", text: "8 simulados (correção por vídeos)" },
			{ emoji: "✅", text: "6 provas simuladas" },
			{ emoji: "✅", text: "15 provas anteriores corrigidas" },
			{ emoji: "✅", text: "3 Ebook exclusivos" },
			{ emoji: "✅", text: "Laboratórios de peças e questões" },
			{ emoji: "✅", text: "Técnicas de provas, marcação de VADE" },
			{ emoji: "✅", text: "Semana de revisão" },
			{ emoji: "✅", text: "Experiência MeuCurso" },
			{
				emoji: "✅",
				text: "Mentorias estratégicas (como estudar na 2ª fase, gestão das emoções)",
			},
		],
	},
	{
		id: 2,
		courseName: "curso 2ª fase",
		title: "regular avançado",
		subtitle: "Indicado para quem deseja uma preparação na medida",
		recommended: true,
		content: [
			{ emoji: "✅", text: "Aulas ao vivo e gravadas" },
			{ emoji: "✅", text: "8 simulados (5 com correção individual)" },
			{ emoji: "✅", text: "6 provas simuladas" },
			{ emoji: "✅", text: "15 provas anteriores corrigidas" },
			{ emoji: "✅", text: "3 Ebook exclusivos" },
			{
				emoji: "✅",
				text: "Laboratórios de peças e questões + plantão de dúvidas",
			},
			{ emoji: "✅", text: "Técnicas de provas, marcação de VADE" },
			{ emoji: "✅", text: "Semana de revisão" },
			{ emoji: "✅", text: "Experiência MeuCurso" },
			{
				emoji: "✅",
				text: "Mentorias estratégicas (como estudar na 2ª fase, gestão das emoções)",
			},
		],
	},
	{
		id: 3,
		courseName: "curso 2ª fase",
		title: "regular imersivo",
		subtitle:
			"Indicado para quem deseja uma preparação intensa com muito treino",
		recommended: false,
		content: [
			{ emoji: "✅", text: "Aulas ao vivo e gravadas" },
			{ emoji: "✅", text: "8 simulados (8 com correção individual)" },
			{ emoji: "✅", text: "6 provas simuladas" },
			{ emoji: "✅", text: "15 provas anteriores corrigidas" },
			{ emoji: "✅", text: "3 Ebook exclusivos" },
			{
				emoji: "✅",
				text: "Laboratórios de peças e questões",
			},
			{ emoji: "✅", text: "Técnicas de provas, marcação de VADE" },
			{ emoji: "✅", text: "Semana de revisão" },
			{ emoji: "✅", text: "Experiência MeuCurso" },
			{
				emoji: "✅",
				text: "Mentorias estratégicas (como estudar na 2ª fase, gestão das emoções)",
			},
			{
				emoji: "✅",
				text: "Curso Treino avançado de provas (+ 10 aulas)",
			},
		],
	},
	{
		id: 4,
		courseName: "Mentoria Personalizada",
		title: "+ CURSO 2ª FASE",
		subtitle:
			"Indicado para quem deseja um acompanhamento individualizado com professor.",
		recommended: false,
		content: [
			{ emoji: "✅", text: "Tudo que tem no IMERSIVO." },
			{
				emoji: "✅",
				text: "Até 6* sessões em grupo com Mentor e mentoreados.",
			},
			{
				emoji: "✅",
				text: "Até 4* sessões INDIVIDUAIS com professor.",
				hightlighted: true,
			},
			{ emoji: "✅", text: "Grupo exclusivo da mentoria no WhatsApp." },
			{ emoji: "✅", text: "Acesso contínuo ao professor pelo WhatsApp." },
			{
				emoji: "✅",
				text: "Auxílio no planejamento estratégico de estudos individualizados.",
			},
			{
				emoji: "✅",
				text: "Feedback diretamente pelo professor de simulados realizados.",
			},
			{
				emoji: "✅",
				text: "Se necessário, auxílio para elaboração de recurso contra resultado preliminar de 2ª fase.",
			},
		],
	},
];

const categoryEnumOAB2 = [
	categoriesOab2.CURSOS,
	// categoriesOab2.RETA,
	// categoriesOab2.RESOL_QUEST,
	categoriesOab2.SIMULADOS,
	// categoriesOab2.MENTORIAS,
];

export {
	categoryEnumOAB2,
	oab2Slides,
	categoriesOab2,
	calendarOab2,
	recommendedCards,
};
