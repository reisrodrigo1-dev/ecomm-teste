enum CategoryIds {
	OAB = 203,
	OAB2 = 161,
	SIM = 159,
	CONT = 275,
	POS = 3,
	PRACT = 12,
	ASS = 288,
}

enum CategoryUrlKey {
	OAB = 'oab',
	OAB2 = 'oab2',
	CONT = 'concursos',
	POS = 'pos',
	PRACT = 'autalizacao-e-pratica',
}

enum FrontendId {
	OAB = 2,
	OAB2 = 3,
	CONT = 7,
	POS = 8,
	PRACT = 9,
}

enum CategoryNames {
	OAB = "OAB 1ª FASE",
	OAB2 = "OAB 2ª FASE",
	SIM = "SIMULADOS",
	CONT = "CONCURSOS",
	POS = "PÓS-GRADUAÇÃO",
	PRACT = "PRÁTICA NA ADVOCACIA"
}

const categoryEnum = [
	{
		id: CategoryIds.OAB,
		name: CategoryNames.OAB,
		title: "OAB 1ª FASE",
		color: "bg-course-oab-primary",
	},
	{
		id: CategoryIds.OAB2,
		name: CategoryNames.OAB2,
		title: "OAB 2ª FASE",
		color: "bg-course-oab-primary",
	},
	{
		id: CategoryIds.POS,
		name: CategoryNames.POS,
		title: "Pós-Graduação FADEG",
		color: "bg-course-pos-primary",
	},
	{
		id: CategoryIds.CONT,
		name: CategoryNames.CONT,
		title: "Concursos Públicos",
		color: "bg-course-contests-primary",
	},
	{
		id: CategoryIds.PRACT,
		name: CategoryNames.PRACT,
		title: "Atualizações e Práticas",
		color: "bg-course-practical-primary",
	},
];
export { CategoryUrlKey, CategoryIds, CategoryNames, FrontendId, categoryEnum };
