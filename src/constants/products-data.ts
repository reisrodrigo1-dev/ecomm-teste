enum CategoryNames {
	OAB = "OAB 1ª FASE",
	OAB2 = "OAB 2ª FASE",
	SIM = "SIMULADOS",
	CONT = "CONCURSOS",
	POS = "PÓS-GRADUAÇÃO",
	PRACT = "PRÁTICA NA ADVOCACIA",
}

const categories = {
	OAB: {
		id: 203, // Category Id
		name: "OAB 1ª FASE", // Category Name
		urlKey: "oab", // Category URL KEY
		frontendType: 2, // Frontend Type
		categoryUrlKey: "oab-1-fase-destaques", // Url who is used in 'ver mais' in product carousels
		color: "bg-course-oab-primary",
	},
	OAB2: {
		id: 161,
		name: "OAB 2ª FASE",
		urlKey: "oab2",
		frontendType: 3,
		categoryUrlKey: "oab-2-fase-todas-as-areas",
		color: "bg-course-oab-primary",
	},
	POS: {
		id: 3,
		name: "PÓS-GRADUAÇÃO",
		urlKey: "pos",
		frontendType: 1,
		categoryUrlKey: "pos-graduacao",
		color: "bg-course-pos-primary",
	},
	CONCURSOS: {
		id: 275,
		name: "CONCURSOS",
		urlKey: "concursos",
		frontendType: 7,
		categoryUrlKey: "concursos-publicos-home-procuradorias",
		color: "bg-course-contests-primary",
	},
	PRATICA: {
		id: 12,
		name: "PRÁTICA NA ADVOCACIA",
		urlKey: "atualizacao-e-pratica",
		frontendType: 9,
		categoryUrlKey: "atualizacao-e-pratica",
		color: "bg-course-practical-primary",
	},
	EBOOK: {
		id: 220,
		name: "Ebooks",
		categoryUrlKey: "Livraria-E-books",
	},
};

const colorMap = {
	[categories.CONCURSOS.frontendType]: categories.CONCURSOS.color,
	[categories.OAB.frontendType]: categories.OAB.color,
	[categories.POS.frontendType]: categories.POS.color,
	[categories.PRATICA.frontendType]: categories.PRATICA.color,
	[categories.OAB2.frontendType]: categories.OAB2.color,
};

const categoryTitle = {
	[categories.CONCURSOS.frontendType]: categories.CONCURSOS.name,
	[categories.OAB.frontendType]: categories.OAB.name,
	[categories.POS.frontendType]: categories.POS.name,
	[categories.PRATICA.frontendType]: categories.PRATICA.name,
	[categories.OAB2.frontendType]: categories.OAB2.name,
};

enum CategoryIds {
	OAB = 203,
	OAB2 = 161,
	SIM = 159,
	CONT = 275,
	POS = 3,
	PRACT = 12,
	ASS = 288,
	EBOOK = 220,
	LIBR = 13,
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
	OAB2 = 3,
	CONT = 7,
	NEW_POS = 8,
	PRACT = 9,
}

const categoryEnum = [
	categories.OAB,
	categories.OAB2,
	categories.POS,
	categories.CONCURSOS,
	categories.PRATICA,
];

const categoryUrlKeysMap: Record<number, string> = {
	2: "oab",
	3: "oab2",
	1: "pos",
	7: "concursos",
	9: "atualizacao-e-pratica",
};

const productGroup = {
	UNIQUE: 1,
	COMBO: 2,
	PMG: 3,
};

const productType = {
	COURSE: 1,
	BOOK: 2,
	EBOOK: 3,
	PHYSICAL_PRODUCT: 4,
	COMBO: 5,
	EVENT: 6,
	BIPE_COIN: 7,
};

export {
	type CategoryUrlKey,
	CategoryIds,
	CategoryNames,
	FrontendType,
	categoryEnum,
	categoryUrlKeysMap,
	categories,
	productGroup,
	productType,
	colorMap,
	categoryTitle,
};
