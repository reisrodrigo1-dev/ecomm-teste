const CategoryNames = {
	OAB: "OAB 1ª FASE",
	OAB2: "OAB 2ª FASE",
	SIM: "SIMULADOS",
	CONT: "CONCURSOS",
	POS: "PÓS-GRADUAÇÃO",
	PRACT: "PRÁTICA NA ADVOCACIA",
} as const;

enum CategoryIds {
	// OAB
	OAB = 1,
	OAB_ASS = 133,
	OAB_EVENT = 134,
	OAB_EXAME_43 = 279,
	OAB_EXAME_44 = 295,
	OAB_EXAME_45 = 317,
	OAB_EXAME_46 = 332,

	// PUBLIC CONTEST
	CONT = 275,
	CONT_TRIB = 139,
	CONT_PROC = 140,
	CONT_ENAM = 193,
	CONT_ASS = 141,

	// DEFENSORIAS PUBLICAS
	DEFENSORIA = 294,

	// OAB 2
	OAB_2 = 328,
	OAB_2_PAGE = 161,
	OAB_2_MENTOR = 157,
	OAB_2_SIM = 159,

	// POS
	POS = 3,
	POS_CURSOS = 330,
	POS_EVENTS = 304,
	POS_MODULES = 329,
	POS_EVENTS_2 = 321,

	// Misc
	ASS = 288,
	EBOOK = 220,
	LIBR = 13,
	PRACT = 12,
	PRACT_BLACK = 217,
	SIM = 159,
	DESTAQUES = 296,
	RETA_FINAL = 327,
	RESOL_QUEST = 311,
	EVENTOS_PRIMEIRA_FASE = 333,

	// ADV DO FUTURO
	POS_ADV_FUTURO = 248,
	PRACT_ADV_FUTURO = 258,
	FIRST_STEPS_ADV_FUTURO = 238,

	// Páginas

	// Home

	HOME_EXAM_ORDEM = 340,
	HOME_POS = 341,
	HOME_CONCURSOS = 342,
	HOME_ATT_PRACT = 343,
	HOME_DESTAQUES = 344,
}

type CategoryUrlKey =
	| "oab"
	| "oab2"
	| "concursos"
	| "pos"
	| "autalizacao-e-pratica";

enum FrontendType {
	POS = 1,
	OAB = 2,
	OAB_2 = 3,
	CONT = 7,
	NEW_POS = 8,
	PRACT = 9,
	ASS = 10,
	VEST = 11,
	DEFAULT = 0,
}

const categories: Categories = {
	OAB: {
		id: CategoryIds.OAB, // Category Id
		name: "OAB 1ª FASE", // Category Name
		urlKey: "oab", // Category URL KEY
		frontendType: FrontendType.OAB, // Frontend Type
		categoryUrlKey: "oab-1-fase-destaques", // Url who is used in 'ver mais' in product carousels
		courseUrl: "/cursos/cursos-oab-1fase",
		colors: {
			primary: "bg-course-oab-primary",
			gradient: "gradient-oab",
			teacher: "bg-gradient-to-bl from-rose-700 to-rose-900",
		},
	},
	OAB2: {
		id: CategoryIds.OAB_2,
		name: "OAB 2ª FASE",
		urlKey: "oab2",
		frontendType: FrontendType.OAB_2,
		categoryUrlKey: "oab-2-fase-todas-as-areas",
		colors: {
			primary: "bg-course-oab-primary",
			gradient: "gradient-oab",
		},
		courseUrl: "/cursos/cursos-oab-2fase",
	},
	POS: {
		id: CategoryIds.POS_CURSOS,
		name: "PÓS-GRADUAÇÃO",
		urlKey: "pos",
		frontendType: FrontendType.POS,
		categoryUrlKey: "pos-graduacao",
		colors: { primary: "bg-course-pos-primary", gradient: "gradient-pos" },
		courseUrl: "/adv-do-futuro",
		title: "Pós-Graduação FADEG",
	},
	POS_EXCLUSIVA: {
		id: 0,
		name: "PÓS-GRADUAÇÃO",
		urlKey: "pos",
		frontendType: FrontendType.NEW_POS,
		categoryUrlKey: "pos-graduacao",
		title: "Pós-Graduação FADEG",
		courseUrl: "/adv-do-futuro",
		colors: {
			primary: "bg-course-pos-exclusive-primary",
			gradient: "gradient-pos-exclusive",
		},
	},
	CONCURSOS: {
		id: CategoryIds.CONT,
		name: "CONCURSOS",
		urlKey: "concursos",
		frontendType: FrontendType.CONT,
		categoryUrlKey: "concursos-publicos-home-procuradorias",
		colors: {
			primary: "bg-course-contests-primary",
			gradient: "gradient-contests",
		},
		courseUrl: "/cursos/concursos-publicos",
		title: "Concursos Públicos",
	},
	PRATICA: {
		id: CategoryIds.PRACT_BLACK,
		name: "PRÁTICA NA ADVOCACIA",
		urlKey: "atualizacao-e-pratica",
		frontendType: FrontendType.PRACT,
		categoryUrlKey: "atualizacao-e-pratica",
		colors: {
			primary: "bg-course-practical-primary",
			gradient: "gradient-practical",
		},
		courseUrl: "/adv-do-futuro",
		title: "Atualizações e Práticas",
	},
	EBOOK: {
		id: CategoryIds.EBOOK,
		name: "Ebooks",
		categoryUrlKey: "Livraria-E-books",
		frontendType: FrontendType.DEFAULT,
		courseUrl: "/livraria",
		urlKey: "",
		colors: { primary: "teste" },
	},
	ASS: {
		id: CategoryIds.ASS,
		name: "Assinatura",
		categoryUrlKey: "assinatura",
		frontendType: FrontendType.ASS,
		urlKey: "assinatura",
		colors: {
			primary: "bg-accent-primary",

			gradient: "bg-linear-to-r from-black to-red-500",
		},
		courseUrl: "/cursos/cursos-oab-1fase",
	},
	DESTAQUES: {
		id: CategoryIds.DESTAQUES,
		name: "DESTAQUES",
		urlKey: "destaques-HOME",
		categoryUrlKey: "destaques-HOME",
		colors: { primary: "bg-course-oab-primary" },
		frontendType: 0,
	},
} as const;

const categoryUrlKeysMap: Record<number, string> = {
	0: "Maratona",
	1: "pos",
	2: "oab",
	3: "oab2",
	7: "concursos",
	9: "atualizacao-e-pratica",
	10: "assinatura",
	11: "vestibular",
} as const;

const categoryCourseUrl = {
	[categories.CONCURSOS.frontendType]: categories.CONCURSOS.courseUrl,
	[categories.OAB.frontendType]: categories.OAB.courseUrl,
	[categories.POS.frontendType]: categories.POS.courseUrl,
	[categories.PRATICA.frontendType]: categories.PRATICA.courseUrl,
	[categories.OAB2.frontendType]: categories.OAB2.courseUrl,
	[categories.ASS.frontendType]: categories.ASS.courseUrl,
};

const categoryTitle = {
	[categories.CONCURSOS.frontendType]: categories.CONCURSOS.name,
	[categories.OAB.frontendType]: categories.OAB.name,
	[categories.POS.frontendType]: categories.POS.name,
	[categories.PRATICA.frontendType]: categories.PRATICA.name,
	[categories.OAB2.frontendType]: categories.OAB2.name,
	[categories.ASS.frontendType]: categories.ASS.name,
};

export {
	type CategoryUrlKey,
	FrontendType,
	CategoryIds,
	categoryUrlKeysMap,
	categoryTitle,
	CategoryNames,
	categoryCourseUrl,
	categories,
};
