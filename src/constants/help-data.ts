const attendants = {
	presencial: {
		dia_util: "Segunda a Sexta: 09:00 às 20:00",
		other: "Sábado: 08:00 às 13:00",
	},
	online: {
		dia_util: "Segunda a Sexta: 09:00 às 20:00",
		other: "Sábado: 09:00 às 13:00",
	},
};

const address = {
	mapLink: "https://maps.app.goo.gl/2ZqyXVProp221CZGA",
};

const contacts = {
	email: "contato@meucurso.com.br",
	ouvidoria: " ouvidoria@meucurso.com.br",
	tel: { value: "+551142004460", displayed: "(11) 4200-4460" },
};

const aboutHelp: InfoChild[] = [
	{
		infoTitle: "Blog",
		infoLink: "https://blog.meucurso.com.br",
		openNewTab: true,
	},
	{
		infoTitle: "Canal no Youtube",
		infoLink: "https://www.youtube.com/@MeuCursooficial",
		openNewTab: true,
	},
	{ infoTitle: "Depoimentos", infoLink: "/" },
	{ infoTitle: "Embaixadores", infoLink: "/Ambassors" },
	{ infoTitle: "Livraria", infoLink: "/livraria" },
	{ infoTitle: "Parceiros", infoLink: "/" },
	{
		infoTitle: "Trabalhe Conosco",
		infoLink: "https://meucurso.vagas.solides.com.br/",
		openNewTab: true,
	},
	{ infoTitle: "/Professor", infoLink: "/Professor" },
];

const presencialAttendantArray: InfoChild[] = [
	{
		infoTitle: attendants.presencial.dia_util,
	},
	{
		infoTitle: attendants.presencial.other,
	},
	{
		infoTitle:
			"Rua Luis Coelho, 340 - Loja Terrea\nCONJ 31 A 42 6 - CEP 01.309-000\nSão Paulo - SP",
	},
];

const onlineAttendantArray: InfoChild[] = [
	{
		infoTitle: attendants.online.dia_util,
	},
	{
		infoTitle: attendants.online.other,
	},
	{
		infoTitle: "WhatsApp: +55 (11) 99188-4370",
		infoLink: "https://api.whatsapp.com/send?phone=5511991884370",
		openNewTab: true,
	},
];

const contacstArray: InfoChild[] = [
	{ infoTitle: `Email: ${contacts.email}` },
	{ infoTitle: `Ouvidoria: ${contacts.ouvidoria}` },
	{ infoTitle: `Telefone: ${contacts.tel.displayed}` },
];

const help: InfoChild[] = [
	{ infoTitle: "Central de Ajuda", infoLink: "/central-de-ajuda" },
	{
		infoTitle: "Perguntas Frequentes (FAQ)",
		infoLink: "/central-de-ajuda#faq",
	},
	{
		infoTitle: "Requisitos Minimos",
		infoLink: "/central-de-ajuda#requisitos-minimos",
	},
];

const faqArray = [
	{
		id: "cadastro",
		title: "Como realizar o cadastro no site?",
		content:
			"Ao acessar o site: www.meucurso.com.br – clique no ícone: CRIAR CONTA; Preencha os dados solicitados e crie sua senha de acesso. IMPORTANTE – Esta senha de acesso não é a mesma da plataforma do aluno, você poderá alterar posteriormente se preferir;",
	},
	{
		id: "pagamento",
		title: "Quais são as formas de pagamento disponíveis?",
		content:
			"Todo o site está parcelado em até 12x sem juros no cartão de crédito (PayPal). Boleto bancário somente para pagamento à vista com vencimento para 3 dias úteis contados da data de emissão. Para condições especiais entre em contato com nossa Central de Atendimento.",
	},
	{
		id: "efetivacao_de_compra",
		title:
			"Após a efetivação da compra em quanto tempo terei a liberação de acesso?",
		content:
			"Após o pagamento via cartão de crédito o acesso é liberado imediatamente após aprovação pela administradora de cartão. Caso após a compra o status de pedido esteja como PENDENTE, o aluno deverá verificar com sua administradora e aguardar o prazo de compensação (geralmente 24 horas após a efetivação da compra); Pagamentos realizados em boleto bancário a liberação do acesso ocorre em até 72 horas úteis para compensação bancária;",
	},
	{
		id: "rota",
		title: "Por onde acesso minha rota de estudos?",
		content:
			"O aluno deve acessar o portal através do endereço: aluno.meucurso.com.br (sem o www); Inserir e-mail e senha - no primeiro acesso sua senha será o nº do CPF sem pontos e traço;",
	},
	{
		id: "periodo_rota",
		title: "Qual o período de acesso à rota?",
		content:
			"Os cursos possuem no descritivo data de início e termino de disponibilização de conteúdo e o aluno pode acessar até a data da prova (para cursos da OAB e de Concursos Públicos).",
	},
	{
		id: "ver_outro_dia",
		title:
			"Não assisti a aula no dia, perco o conteúdo e acesso à aula ou posso ver em outro dia?",
		content:
			"Sim, se você não assistir a aula no dia e horário que ela ocorre, você poderá assistir em outro dia e horário disponível – Do seu jeito, no seu tempo! Após a gravação a aula a equipe técnica tem até 24hrs para subir na plataforma a gravação; Você não perderá o conteúdo nem o acesso à aula.",
	},
	{
		id: "excesso",
		title: "Excedi o limite de visualizações. O que devo fazer?",
		content:
			"Todas as aulas possuem a limitação de 3 visualizações por clique no objeto pedagógico de videoaulas, ou seja, o aluno pode ver o bloco completo até 3 vezes, conforme manual do aluno. Caso exceda o limite de visualização, entre em contato com a nossa Central de Atendimento.",
	},
	{
		id: "ir",
		title: "Posso deduzir os valores pagos no IR?",
		content:
			"Pelo regulamento do IR apenas os cursos de Pós-Graduação podem ser objeto de dedução, na declaração anual do imposto de renda. Valores relativos aos cursos livres (Preparatórios para OAB, Concursos Públicos, Extensão e Atualização e Prática) não são dedutíveis. Para saber os valores que você pagou ao Meu Curso, em sua plataforma siga o seguinte passo a passo:",
		list: [
			{
				id: 1,
				text: "Clique no seu nome localizado no canto superior direito da página;",
			},
			{
				id: 2,
				text: "Clique em Meus Produtos - selecione o produto que deseja ver os valores e clique em: Detalhes do Pedido.",
			},
			{
				id: 3,
				text: "Verifique o valor que consta no campo total pago, esse é o valor que deverá informar para declarar o IR.",
			},
		],
	},
];

export {
	faqArray,
	address,
	aboutHelp,
	attendants,
	contacstArray,
	contacts,
	help,
	onlineAttendantArray,
	presencialAttendantArray,
};
