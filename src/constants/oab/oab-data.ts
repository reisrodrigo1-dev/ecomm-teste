const categoriesOab = {
	EXAME43: {
		id: 279,
		name: "Exame - 43",
		categoryUrlKey: "OAB-1-fase-43-Exame",
		frontendType: 2,
		urlKey: "OAB",
		color: "bg-course-oab-primary",
	},

	EXAME44: {
		id: 295,
		name: "Exame - 44",
		categoryUrlKey: "OAB-1-fase-Destaques-44",
		frontendType: 2,
		urlKey: "OAB",
		color: "bg-course-oab-primary",
	},
	EVENTOS: {
		id: 134,
		name: "Eventos",
		categoryUrlKey: "oab-1-fase-eventos",
		frontendType: 2,
		urlKey: "OAB",
		color: "bg-course-oab-primary",
	},
	ASSINATURAS: {
		id: 133,
		name: "Planos de assinatura",
		categoryUrlKey: "oab-1-fase-planos-de-assinatura",
		frontendType: 2,
		urlKey: "OAB",
		color: "bg-course-oab-primary",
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
