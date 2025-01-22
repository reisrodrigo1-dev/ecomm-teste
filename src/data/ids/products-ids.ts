enum ProductIds {
	OAB = 203,
	OAB2 = 161,
	SIM = 159,
	CONT = 141,
	POS = 3,
}

enum ProductTitles {
	OAB = "1ª Fase OAB",
	OAB2 = "2ª Fase OAB",
	SIM = "Pacote de Simulados",
	CONT = "Concursos Públicos",
	POS = "Pós Graduação - Turmas 2024",
}

const categoryEnum = [
	{
		id: ProductIds.OAB,
		name: "OAB 1ª FASE",
		title: "OAB 1ª FASE",
		color: "bg-courses-oab",
	},
	{
		id: ProductIds.OAB2,
		name: "OAB 2ª FASE",
		title: "OAB 2ª FASE",
		color: "bg-courses-oab",
	},
	{
		id: ProductIds.POS,
		name: "PÓS-GRADUAÇÃO",
		title: "Pós-Graduação FADEG",
		color: "bg-courses-pos",
	},
	{
		id: ProductIds.CONT,
		name: "CONCURSOS",
		title: "Concursos Públicos",
		color: "bg-courses-contests",
	},
	{
		id: 4,
		name: "PRÁTICA NA ADVOCACIA",
		title: "Atualizações e Práticas",
		color: "bg-courses-practical",
	},
];
export { ProductIds, ProductTitles, categoryEnum };
