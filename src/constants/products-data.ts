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
	OAB = 203,
	OAB_ASS = 133,
	OAB_EVENT = 134,
	OAB_EXAME_43 = 279,
	OAB_EXAME_44 = 295,

	// Public Contest
	CONT = 275,
	CONT_TRIB = 139,
	CONT_PROC = 140,
	CONT_ENAM = 193,
	CONT_ASS = 141,

	// OAB 2
	OAB_2 = 161,
	OAB_2_MENTOR = 157,
	OAB_2_SIM = 159,

	// Misc

	ASS = 288,
	EBOOK = 220,
	LIBR = 13,
	POS = 3,
	PRACT = 12,
	SIM = 159,
}

type CategoryUrlKey =
	| "oab"
	| "oab2"
	| "concursos"
	| "pos"
	| "autalizacao-e-pratica";

const FrontendType = {
	POS: 1,
	OAB: 2,
	OAB_2: 3,
	CONT: 7,
	NEW_POS: 8,
	PRACT: 9,
	DEFAULT: 0,
} as const;

const categories: Categories = {
	OAB: {
		id: CategoryIds.OAB, // Category Id
		name: "OAB 1ª FASE", // Category Name
		urlKey: "oab", // Category URL KEY
		frontendType: FrontendType.OAB, // Frontend Type
		categoryUrlKey: "oab-1-fase-destaques", // Url who is used in 'ver mais' in product carousels
		color: "bg-course-oab-primary",
		gradient: "gradient-oab",
	},

	OAB2: {
		id: CategoryIds.OAB_2,
		name: "OAB 2ª FASE",
		urlKey: "oab2",
		frontendType: FrontendType.OAB_2,
		categoryUrlKey: "oab-2-fase-todas-as-areas",
		color: "bg-course-oab-primary",
		gradient: "gradient-oab",
	},
	POS: {
		id: CategoryIds.POS,
		name: "PÓS-GRADUAÇÃO",
		urlKey: "pos",
		frontendType: FrontendType.POS,
		categoryUrlKey: "pos-graduacao",
		color: "bg-course-pos-primary",
		gradient: "gradient-pos",
		title: "Pós-Graduação FADEG",
	},
	POS_EXCLUSIVA: {
		id: 0,
		name: "PÓS-GRADUAÇÃO",
		urlKey: "pos",
		frontendType: FrontendType.NEW_POS,
		categoryUrlKey: "pos-graduacao",
		title: "Pós-Graduação FADEG",
		color: "bg-course-pos-exclusive-primary",
		gradient: "gradient-pos-exclusive",
	},
	CONCURSOS: {
		id: CategoryIds.CONT,
		name: "CONCURSOS",
		urlKey: "concursos",
		frontendType: FrontendType.CONT,
		categoryUrlKey: "concursos-publicos-home-procuradorias",
		color: "bg-course-contests-primary",
		gradient: "gradient-contests",
		title: "Concursos Públicos",
	},
	PRATICA: {
		id: CategoryIds.PRACT,
		name: "PRÁTICA NA ADVOCACIA",
		urlKey: "atualizacao-e-pratica",
		frontendType: FrontendType.PRACT,
		categoryUrlKey: "atualizacao-e-pratica",
		color: "bg-course-practical-primary",
		gradient: "gradient-practical",
		title: "Atualizações e Práticas",
	},
	EBOOK: {
		id: CategoryIds.EBOOK,
		name: "Ebooks",
		categoryUrlKey: "Livraria-E-books",
		frontendType: FrontendType.DEFAULT,
		urlKey: "",
		color: "teste",
	},
} as const;

const colorMap = {
	[categories.CONCURSOS.frontendType]: {
		color: categories.CONCURSOS.color,
		gradient: categories.CONCURSOS.color,
	},
	[categories.OAB.frontendType]: {
		color: categories.OAB.color,
		gradient: categories.OAB.gradient,
	},
	[categories.POS.frontendType]: {
		color: categories.POS.color,
		gradient: categories.POS.gradient,
	},
	[categories.PRATICA.frontendType]: {
		color: categories.PRATICA.color,
		gradient: categories.PRATICA.gradient,
	},
	[categories.OAB2.frontendType]: {
		color: categories.OAB2.color,
		gradient: categories.OAB2.gradient,
	},
	[categories.POS_EXCLUSIVA.frontendType]: {
		color: categories.POS_EXCLUSIVA.color,
		gradient: categories.POS_EXCLUSIVA.gradient,
	},
	0: {
		color: categories.OAB.color,
		gradient: categories.OAB.gradient,
	},
};

const categoryEnumHome = [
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

const categoryTitle = {
	[categories.CONCURSOS.frontendType]: categories.CONCURSOS.name,
	[categories.OAB.frontendType]: categories.OAB.name,
	[categories.POS.frontendType]: categories.POS.name,
	[categories.PRATICA.frontendType]: categories.PRATICA.name,
	[categories.OAB2.frontendType]: categories.OAB2.name,
};

const productsInfo = [
	{
		title: "Plataforma BIPE - Área do Aluno",
		content:
			"Efetivada a pré-matrícula, o aluno terá acesso à Área do Aluno: aluno.meucurso.com.br",
	},
	{
		title: "Efetivação da matrícula",
		content: [
			"Efetivada a matrícula, o aluno terá acesso à Área do Aluno aluno.meucurso.com.br.",
			"O acesso é pelo prazo do curso/rota. Como regra, cada videoaula possui três acessos (o aluno poderá reabrir os acessos com o uso de diamantes adquiridos como bonificação das atividades acadêmicas ou por meio de requerimento no BIPE.)",
			"O corpo e o calendário / cronograma poderão sofrer alteração.Turmas presenciais poderão ter aulas online / gravadas na composição da carga horária.",
			"O curso pode conter mais de uma rota(por exemplo, a rota auxiliar de correção de provas anteriores).",
			"Cada aula poderá ser composta por videoaula(de aproximadamente 30 minutos); material de apoio em texto, questões, arquivos ou outros elementos pedagógicos.",
			"Certificado - o aluno deverá ter progressão na rota de estudos superior a 75%.Ao final do curso, o certificado é expedido na forma online.",
		],
	},
	{
		title: "Política de pagamento e contratação",
		content: [
			"O contrato de prestação de serviço está registrado no 5º Oficial de Registro de Títulos e Documentos Civil de Pessoa Jurídica da Comarca de São Paulo",
			"Ao efetivar a matrícula, o aluno aceita e adere ao contrato, aos termos de uso da Plataforma BIPE e políticas acadêmicas previstas no Manual do Aluno e Descritivo do Curso",
			"A rota de estudo poderá ser composta pelo curso(aulas e serviços de apoio ao aluno) e/ ou por e - book ou livro digital, ou mesmo livros impressos(conforme descrição do serviço / produto) de cada contratação",
			"A emissão da nota fiscal relativa ao curso poderá observar o tempo de prestação de serviço(período de acesso / tempo de curso)",
			"Havendo a aquisição de livros(físicos ou digitais), o faturamento(emissão da nota) será realizado em uma única vez",
			"As regras relativas às políticas de cancelamento, trancamento, desistência ou migração de turmas estão disponíveis no contrato de prestação de serviços, o Manual do Aluno (meucurso.com.br/contratopos)",
		],
	},
];

const buyButtonText = "Matricule-se!";

export {
	type CategoryUrlKey,
	CategoryIds,
	CategoryNames,
	FrontendType,
	categoryEnumHome,
	productsInfo,
	categoryUrlKeysMap,
	categories,
	productGroup,
	productType,
	colorMap,
	categoryTitle,
	buyButtonText,
};
