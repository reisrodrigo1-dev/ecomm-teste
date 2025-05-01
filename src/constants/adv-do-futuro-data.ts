const categoriesFilter = [
	{
		title: "Pós-Graduação",
		selected: true,
		value: "pos",
	},
	{
		title: "Atualização e Prática",
		selected: true,
		value: "att",
	},
	{
		title: "Primeiros passos",
		selected: false,
		value: "steps",
	},
];

const subCategoriesFilter = [
	{ value: "administrativo", title: "Administrativo", selected: false },
	{ value: "ambiental", title: "Ambiental", selected: false },
	{ value: "civil", title: "Civil", selected: false },
	{ value: "civil e penal", title: "Civil e Penal", selected: false },
	{ value: "consumidor", title: "Consumidor", selected: false },
	{
		value: "digital e compliance",
		title: "Digital e Compliance",
		selected: false,
	},
	{ value: "diversos", title: "Diversos", selected: false },
	{ value: "empresarial", title: "Empresarial", selected: false },
	{ value: "família", title: "Família", selected: false },
	{ value: "penal", title: "Penal", selected: false },
	{ value: "previdenciário", title: "Previdenciário", selected: false },
	{ value: "pub", title: "Público", selected: false },
	{ value: "trabalho", title: "Trabalho", selected: false },
	{ value: "tributário", title: "Tributário", selected: false },
	{ value: "médico", title: "Médico", selected: false },
];

export { categoriesFilter, subCategoriesFilter };
