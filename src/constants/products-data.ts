import { categories } from "@/constants/categories-data";

const colorMap = {
	[categories.CONCURSOS.frontendType]: {
		color: categories.CONCURSOS.colors?.primary,
		gradient: categories.CONCURSOS.colors?.gradient,
		teacher: categories.CONCURSOS.colors?.teacher,
	},
	[categories.OAB.frontendType]: {
		color: categories.OAB.colors?.primary,
		gradient: categories.OAB.colors?.gradient,
		teacher: categories.OAB.colors?.teacher,
	},
	[categories.POS.frontendType]: {
		color: categories.POS.colors?.primary,
		gradient: categories.POS.colors?.gradient,
		teacher: categories.POS.colors?.teacher,
	},
	[categories.PRATICA.frontendType]: {
		color: categories.PRATICA.colors?.primary,
		gradient: categories.PRATICA.colors?.gradient,
		teacher: categories.PRATICA.colors?.teacher,
	},
	[categories.OAB2.frontendType]: {
		color: categories.OAB2.colors?.primary,
		gradient: categories.OAB2.colors?.gradient,
		teacher: categories.OAB2.colors?.teacher,
	},
	[categories.POS_EXCLUSIVA.frontendType]: {
		color: categories.POS_EXCLUSIVA.colors?.primary,
		gradient: categories.POS_EXCLUSIVA.colors?.gradient,
		teacher: categories.POS_EXCLUSIVA.colors?.teacher,
	},
	[categories.ASS.frontendType]: {
		color: categories.ASS.colors?.primary,
		gradient: categories.ASS.colors?.gradient,
		teacher: categories.ASS.colors?.teacher,
	},
	0: {
		color: categories.OAB.colors?.primary,
		gradient: categories.OAB.colors?.gradient,
		teacher: categories.OAB.colors?.teacher,
	},
};

const productGroup = {
	UNIQUE: 1,
	COMBO: 2,
	PMG: 3,
} as const;

const productType = {
	COURSE: 1,
	BOOK: 2,
	EBOOK: 3,
	PHYSICAL_PRODUCT: 4,
	COMBO: 5,
	EVENT: 6,
	BIPE_COIN: 7,
} as const;

const buyButtonText = "Matricule-se!";

export { productGroup, productType, colorMap, buyButtonText };
