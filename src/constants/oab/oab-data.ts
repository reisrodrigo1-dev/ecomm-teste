const categoriesOab: Categories = {
	EXAME43: {
		id: 279,
		name: "EXAME43 - 43",
		categoryUrlKey: "OAB-1-fase-43-Exame",
		frontendType: 2,
		urlKey: "OAB",
		color: "bg-course-oab-primary",
		title: "COMECE SEUS ESTUDOS AGORA!",
	},

	EXAME44: {
		id: 295,
		name: "EXAME - 44",
		categoryUrlKey: "OAB-1-fase-Destaques-44",
		frontendType: 2,
		urlKey: "OAB",
		color: "bg-course-oab-primary",
		title: "COMECE SEUS ESTUDOS AGORA!",
	},
	EVENTOS: {
		id: 134,
		name: "EVENTOS",
		categoryUrlKey: "oab-1-fase-eventos",
		frontendType: 2,
		urlKey: "OAB",
		color: "bg-course-oab-primary",
		title: "COMECE SEUS ESTUDOS AGORA!",
	},
	ASSINATURAS: {
		id: 133,
		name: "PLANOS DE ASSINATURA",
		categoryUrlKey: "oab-1-fase-planos-de-assinatura",
		frontendType: 2,
		urlKey: "OAB",
		color: "bg-course-oab-primary",
		title: "COMECE SEUS ESTUDOS AGORA!",
	},
};

export const oabVideos = [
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

const categoryEnumOAB = [
	categoriesOab.EXAME43,
	categoriesOab.EXAME44,
	categoriesOab.EVENTOS,
	categoriesOab.ASSINATURAS,
];

export { categoryEnumOAB, categoriesOab };
