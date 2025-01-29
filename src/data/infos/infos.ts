const attendants = {
	presencial: {
		dia_util: "Segunda a Sexta: 08:00 às 20:00",
		other: "Sábado: 08:00 às 13:00"
	},
	online: {
		dia_util: "Segunda a Sexta: 08:00 às 20:00",
		other: "Sábado: 08:00 às 14:00"
	}
}

const address = {
	mapLink: "https://www.google.com/maps/place/MeuCurso/data=!4m2!3m1!1s0x0:0x33254a1a089207d3?sa=X&ved=1t:2428&ictx=111"
}

const contacts = {
	email: 'contato@meucurso.com.br',
	ouvidoria: ' ouvidoria@meucurso.com.br',
	tel: { value: '+551142004460', displayed: '(11) 4200-4460' }
}

const about: InfoChild[] = [
	{ infoTitle: "Blog", infoLink: "/" },
	{ infoTitle: "Canal no Youtube", infoLink: "/" },
	{ infoTitle: "Depoimentos", infoLink: "/" },
	{ infoTitle: "Embaixadores", infoLink: "/Ambassors" },
	{ infoTitle: "Livraria", infoLink: "/" },
	{ infoTitle: "Parceiros", infoLink: "/" },
	{ infoTitle: "Trabalhe Conosco", infoLink: "/" },
	{ infoTitle: "/Professor", infoLink: "/Professor" },
];

const presencialAttendantArray: InfoChild[] = [
	{
		infoTitle: attendants.presencial.dia_util,
	},
	{
		infoTitle: attendants.presencial.other,
	},
];

const onlineAttendantArray: InfoChild[] = [
	{
		infoTitle: attendants.online.dia_util,
	},
	{
		infoTitle: attendants.online.other,
	},
];

const contacstArray: InfoChild[] = [
	{ infoTitle: `Email: ${contacts.email}` },
	{ infoTitle: `Ouvidoria: ${contacts.ouvidoria}` },
	{ infoTitle: `Telefone: ${contacts.tel.displayed}` },
];

const help: InfoChild[] = [
	{ infoTitle: "Central de Ajuda", infoLink: "/central-de-ajuda" },
	{ infoTitle: "Perguntas Frequentes (FAQ)", infoLink: "/central-de-ajuda#faq" },
	{ infoTitle: "Requisitos Minimos", infoLink: "/central-de-ajuda#requisitos-minimos" },
];

export { address, about, attendants, contacstArray, contacts, help, onlineAttendantArray, presencialAttendantArray };
