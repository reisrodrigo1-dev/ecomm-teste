import { BookOpen, CheckCircle, Clock, Users } from "@phosphor-icons/react/dist/ssr";

export const oab2026Plans = [
	{
		id: "OAB 46",
		title: "Cronograma 40 Dias",
		duration: "40 dias",
		description: "A turma do \"Ultimato\" para a OAB, com foco nos conteúdos mais importantes e \"queridinhos\" da FGV.",
		originalPrice: "De R$697,00",
		installmentPrice: "Por 12x R$19,78",
		cashPrice: "ou R$197,00 à vista",
		features: [
			"Cronograma de 40 dias",
			"Estudo de 2 disciplinas por dia",
			"Estudo de 10 disciplinas do edital",
			"Banco com +3.000 questões com gabarito comentado",
			"+150 aulas objetivas e atualizadas",
			"+10 simulados com gabarito comentado",
			"Suporte integral na Plataforma MeuCurso"
		],
		available: true,
		highlighted: true,
		startDate: "10/11/25"
	},
	{
		id: "OAB 46",
		title: "Cronograma 90 Dias",
		duration: "90 dias",
		description: "O tempo ideal para quem tem pouca base dos conteúdos da faculdade, mas ainda quer revisar para garantir a aprovação.",
		features: [
			"Cronograma de 90 dias",
			"Estudo de 2 disciplinas por dia",
			"Estudo de 14 disciplinas do edital",
			"Banco com +3.000 questões com gabarito comentado",
			"+250 aulas objetivas e atualizadas",
			"+10 simulados com gabarito comentado",
			"Suporte integral na Plataforma MeuCurso"
		],
		available: false,
		startDate: "15/09/25"
	},
	{
		id: "OAB 46",
		title: "Cronograma 120 Dias",
		duration: "120 dias",
		description: "A melhor turma para quem tem uma base dos conteúdos cobrados, mas precisa aprofundar e praticar bastante.",
		features: [
			"Cronograma de 120 dias",
			"Estudo de 1 disciplina por dia",
			"Estudo de 15 disciplinas do edital",
			"Banco com +3.000 questões com gabarito comentado",
			"+300 aulas objetivas e atualizadas",
			"+10 simulados com gabarito comentado",
			"Suporte integral na Plataforma MeuCurso"
		],
		available: false,
		startDate: "11/08/25"
	},
	{
		id: "OAB 46",
		title: "Cronograma 180 Dias",
		duration: "180 dias",
		description: "A turma mais tranquila e com mais semanas de preparação – perfeita para quem não tem uma boa base da faculdade.",
		features: [
			"Cronograma de 180 dias",
			"Estudo de 1 disciplina por dia",
			"Estudo de 15 disciplinas do edital",
			"Banco com +3.000 questões com gabarito comentado",
			"+300 aulas objetivas e atualizadas",
			"+10 simulados com gabarito comentado",
			"Suporte integral na Plataforma MeuCurso"
		],
		available: false,
		startDate: "23/06/25"
	}
];

export const testimonials = [
	{
		text: "Achei uma ótima plataforma, extremamente organizada e visualmente agradável. Quando tive dificuldades, a equipe esteve sempre pronta para ajudar de forma rápida e eficiente, o que tornou minha experiência ainda mais positiva.",
		author: "Aluno MeuCurso 1ª Fase"
	},
	{
		text: "O cronograma e essa orientação para saber o que estudar a cada dia foi fundamental. É muito difícil começar, e ter essa base é de suma importância para focar no que realmente importa para a prova!",
		author: "Aluno MeuCurso 1ª Fase"
	},
	{
		text: "É a melhor forma que já encontrei até hoje para estudar. Fiz o passo a passo, mas sem a leitura da lei seca separada e sem resolver as questões por uma questão de tempo mesmo.",
		author: "Aluno MeuCurso 1ª Fase"
	},
	{
		text: "Simplesmente, a melhor plataforma que já usei. Inclusive, melhor que as plataformas de estudos pra concurso que já assinei. Uma recomendação que faria é a de que vocês entrassem pra essa linha de concursos, certamente, faria sucesso.",
		author: "Aluno MeuCurso 1ª Fase"
	},
	{
		text: "Eu achei sensacional a forma que vocês recomendam seguir os estudos. Em vez de gastar tanto tempo em videoaula, vamos direto pra leitura. Isso é algo que vou aplicar também na faculdade.",
		author: "Aluno MeuCurso 1ª Fase"
	},
	{
		text: "Foi a melhor metodologia que me rendeu resultados até agora. A maneira ativa de estudo é sem dúvidas uma excelente forma de absorver e fixar o conteúdo mais rápido.",
		author: "Aluno MeuCurso 1ª Fase"
	},
	{
		text: "A metodologia mais perfeita que já fiz na vida! Estou sem contato com as matérias desde 2020 e eu relembrei e aprendi MUITA coisa, aprendi mais que na faculdade. Passei com 54 pontos e já estou no curso da 2ª Fase.",
		author: "Aluno MeuCurso 1ª Fase"
	},
	{
		text: "Foi maravilhoso para mim! Eu, como aluna TDAH, me senti muito acolhida pela forma como o curso organiza os conteúdos. Apesar de ter tido dificuldade em acompanhar o cronograma, o fato de tudo estar separadinho e bem estruturado me ajudou bastante na hora de recuperar o que perdi.",
		author: "Aluno MeuCurso 1ª Fase"
	},
	{
		text: "Plataforma incrível, super interativa, nota MIL! MeuCurso não deixa nada a desejar em relação a outros cursos.",
		author: "Aluno MeuCurso 1ª Fase"
	}
];

export const methodologySteps = [
	{
		stepNumber: "1º PASSO",
		title: "Resumo direcionado",
		description: "Pré-estudar o conteúdo, lendo resumos direcionados e objetivos que te deem uma base do assunto.",
		icon: <BookOpen className="w-8 h-8" />
	},
	{
		stepNumber: "2º PASSO",
		title: "Questões comentadas",
		description: "Fazer questões para contextualizar os conteúdos e se acostumar com o estilo de cobrança da 1ª fase.",
		icon: <CheckCircle className="w-8 h-8" />
	},
	{
		stepNumber: "3º PASSO",
		title: "Lei seca",
		description: "Mais de 90% das questões da OAB são fundamentadas na lei seca – por isso, incluímos a leitura no cronograma.",
		icon: <BookOpen className="w-8 h-8" />
	},
	{
		stepNumber: "4º PASSO",
		title: "Videoaulas",
		description: "Podem ser utilizadas para facilitar os assuntos mais difíceis ou de disciplinas que você tem dificuldade.",
		icon: <Users className="w-8 h-8" />
	},
	{
		stepNumber: "5º PASSO",
		title: "Revisão",
		description: "Durante a sua preparação, você estudará centenas de conteúdos. É impossível lembrar de tudo sem revisões frequentes.",
		icon: <Clock className="w-8 h-8" />
	}
];

export const statistics = [
	{
		number: "+60.000",
		description: "APROVADOS NA OAB"
	},
	{
		number: "+7 anos",
		description: "TRABALHANDO COM O EXAME DA ORDEM"
	},
	{
		number: "+120 mil",
		description: "LIVROS VENDIDOS PELA EDITORA"
	}
];

export const comparisonData = {
	otherMethods: [
		"Estudo passivo, principalmente por videoaulas, deixando a preparação chata e improdutiva.",
		"Planejamento geral, sem priorizar as disciplinas mais importantes.",
		"Pouco tecnológico, com plataformas simples e com poucas funcionalidades.",
		"Demanda muito tempo para assistir todos os conteúdos.",
		"Materiais em excesso e sem objetividade, mais atrapalhando do que ajudando o aluno."
	],
	ourMethod: [
		"Estudo ativo, envolvendo o aluno com a preparação e deixando ele mais engajado.",
		"Planejamento priorizado, focado em estudar o que é mais importante para a aprovação.",
		"Super tecnológico, com a possibilidade de o aluno ter toda a sua preparação conduzida pela Plataforma MeuCurso.",
		"Permite o aluno estudar quando possível, mesmo que nas brechas da sua rotina diária.",
		"Materiais objetivos abordando somente o que é cobrado pela prova da OAB."
	]
};

export const faqData = [
	{
		question: "O meu acesso vai até quando?",
		answer: "Até a data de prova do seu Exame de Ordem respectivo."
	},
	{
		question: "O material está atualizado?",
		answer: "Sim, todo o material é atualizado constantemente conforme as mudanças na legislação e no perfil das provas."
	},
	{
		question: "Quais materiais complementares eu vou ter acesso? Tem questões e videoaulas?",
		answer: "Você terá acesso a questões comentadas, videoaulas, resumos direcionados, simulados, lei seca organizada e muito mais."
	},
	{
		question: "Eu preciso ter um bom conhecimento prévio de direito da faculdade?",
		answer: "Não é necessário. Nossa metodologia foi desenvolvida para atender desde iniciantes até quem já tem alguma base jurídica."
	},
	{
		question: "Quais as formas de pagamento?",
		answer: "Aceitamos cartão de crédito, PIX, boleto bancário e parcelamento em até 12x sem juros."
	},
	{
		question: "Garantia MeuCurso. O que é?",
		answer: "É a nossa garantia de satisfação. Se você não gostar do curso, devolvemos 100% do seu investimento sem burocracia."
	}
];