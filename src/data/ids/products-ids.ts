enum ProductIds {
	OAB = 203,
	OAB2 = 161,
	SIM = 159,
	CONT = 275,
	POS = 3,
	PRACT = 12,
	ASS = 288,

}

enum ProductNames {
	OAB = "OAB 1ª FASE",
	OAB2 = "OAB 2ª FASE",
	SIM = "SIMULADOS",
	CONT = "CONCURSOS",
	POS = "PÓS-GRADUAÇÃO",
	PRACT = "PRÁTICA NA ADVOCACIA"
}

const categoryEnum = [
	{
		id: ProductIds.OAB,
		name: ProductNames.OAB,
		title: "OAB 1ª FASE",
		color: "bg-courses-oab",
	},
	{
		id: ProductIds.OAB2,
		name: ProductNames.OAB2,
		title: "OAB 2ª FASE",
		color: "bg-courses-oab",
	},
	{
		id: ProductIds.POS,
		name: ProductNames.POS,
		title: "Pós-Graduação FADEG",
		color: "bg-courses-pos",
	},
	{
		id: ProductIds.CONT,
		name: ProductNames.CONT,
		title: "Concursos Públicos",
		color: "bg-courses-contests",
	},
	{
		id: ProductIds.PRACT,
		name: ProductNames.PRACT,
		title: "Atualizações e Práticas",
		color: "bg-courses-practical",
	},
];
export { ProductIds, ProductNames, categoryEnum };
