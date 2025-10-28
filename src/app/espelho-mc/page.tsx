"use client";

import {
	ArrowLeft,
	Award,
	BookOpen,
	Building2,
	Calculator,
	CheckCircle,
	FileText,
	Gavel,
	Scale,
	Target,
	TrendingUp,
	Users,
} from "lucide-react";

import React, { useState, useEffect } from "react";

const espelhoPenal = {
	pecaPraticoProfissional: {
		titulo: "PEÇA PRÁTICO-PROFISSIONAL",
		maximo: 5.0,
		itens: [
			{
				id: "enderecamento1",
				desc: "Endereçamento: Juizado Especial Criminal da Comarca de Flores/CB",
				opcoes: [0.0, 0.1],
			},
			{
				id: "fundamento",
				desc: "Fundamento legal: Art. 82 da Lei 9.099/95",
				opcoes: [0.0, 0.1],
			},
			{
				id: "tempestividade",
				desc: "Tempestividade: 10 dias",
				opcoes: [0.0, 0.1],
			},
			{
				id: "art82_par1",
				desc: "Art. 82,§1º, Lei 9.099/95",
				opcoes: [0.0, 0.1],
			},
			{
				id: "enderecamento2",
				desc: "Endereçamento: Turma Recursal do Estado de Campo Belo",
				opcoes: [0.0, 0.1],
			},
			{
				id: "preliminar_extincao",
				desc: "Preliminar: Extinção da punibilidade",
				opcoes: [0.0, 0.3],
			},
			{ id: "preliminar_art107", desc: "Art. 107, IV, CP", opcoes: [0.0, 0.1] },
			{
				id: "preliminar_perempcao",
				desc: "Ante a ocorrência da perempção",
				opcoes: [0.0, 0.4],
			},
			{
				id: "preliminar_ausencia",
				desc: "Em razão da ausência de requerimento de condenação por ocasião das alegações finais formuladas pela acusação",
				opcoes: [0.0, 0.3],
			},
			{ id: "preliminar_art60", desc: "art. 60, III, CPP", opcoes: [0.0, 0.1] },
			{
				id: "merito_absolvicao",
				desc: "Mérito: Absolvição por atipicidade",
				opcoes: [0.0, 0.3],
			},
			{ id: "merito_art386", desc: "art. 386, III, CPP", opcoes: [0.0, 0.1] },
			{
				id: "merito_erro_tipo",
				desc: "Diante da ocorrência de erro de tipo permissivo OU estado de necessidade putativo OU descriminante putativa, pois Aluisio confundiu a peça decorativa com um jacaré real, e, pensando estar em risco, tratou de golpear o suposto animal.",
				opcoes: [0.0, 0.4],
			},
			{ id: "merito_art20", desc: "art. 20, §1º, CP", opcoes: [0.0, 0.1] },
			{
				id: "merito_erro_vencivel",
				desc: "Ainda que se cogitasse de erro vencível, a ocorrência do erro afasta o dolo e não existe o tipo penal de dano culposo",
				opcoes: [0.0, 0.3],
			},
			{ id: "merito_art18", desc: "art. 18, CP", opcoes: [0.0, 0.1] },
			{
				id: "subsidiario_reincidencia",
				desc: "Subsidiariamente, afastamento da reincidência, pois crimes militares próprios não induzem reincidência.",
				opcoes: [0.0, 0.4],
			},
			{
				id: "subsidiario_art64",
				desc: "Art. 64, inciso II, do CP",
				opcoes: [0.0, 0.1],
			},
			{
				id: "subsidiario_regime",
				desc: "Fixação de regime inicial aberto",
				opcoes: [0.0, 0.2],
			},
			{
				id: "subsidiario_art33",
				desc: "art. 33, §2º, alínea c, CP",
				opcoes: [0.0, 0.1],
			},
			{
				id: "subsidiario_restritiva",
				desc: "Substituição da pena privativa de liberdade por uma pena restritiva de direitos",
				opcoes: [0.0, 0.2],
			},
			{
				id: "subsidiario_art44",
				desc: "art. 44, incisos I, II, III, e §2º, § 3º do CP",
				opcoes: [0.0, 0.1],
			},
			{
				id: "subsidiario_multa",
				desc: "Substituição da pena privativa de liberdade por pena isolada de multa",
				opcoes: [0.0, 0.2],
			},
			{
				id: "subsidiario_art60_163",
				desc: "Art. 60, §2º, do CP OU art. 163, CP",
				opcoes: [0.0, 0.1],
			},
			{
				id: "pedidos",
				desc: "Conhecimento (0,10) e provimento do recurso (0,30)",
				opcoes: [0.0, 0.1, 0.3, 0.4],
			},
			{ id: "prazo", desc: "Prazo: 15 de outubro de 2025", opcoes: [0.0, 0.1] },
			{ id: "local_data", desc: "Local, data, nome e OAB", opcoes: [0.0, 0.1] },
		],
	},
	questoes: [
		{
			titulo: "QUESTÃO 1",
			maximo: 1.25,
			itens: [
				{
					id: "q1a",
					desc: "A. A tese e o princípio da consunção OU da absorção (0,25) pois quando o falso se exaure no estelionato, sem mais potencialidade lesiva, é por este absorvido, havendo apenas o delito de estelionato (0,30)",
					opcoes: [0.0, 0.25, 0.3, 0.55],
				},
				{ id: "q1a_art", desc: "Súmula 17 STJ", opcoes: [0.0, 0.1] },
				{
					id: "q1b",
					desc: "B. Não, pois a prestação de serviços à comunidade deve ser por período correspondente à pena mínima reduzida de um a dois terços (0,50)",
					opcoes: [0.0, 0.5],
				},
				{
					id: "q1b_art",
					desc: "Art. 28-A, inciso III, do CPP",
					opcoes: [0.0, 0.1],
				},
			],
		},
		{
			titulo: "QUESTÃO 2",
			maximo: 1.25,
			itens: [
				{
					id: "q2a",
					desc: "A. De acordo com a teoria da atividade, considera-se praticado o delito no momento da ação ou omissão (0,25), daí porque Manoela, por ser menor de 18 anos à data dos fatos, é inimputável (0,20)",
					opcoes: [0.0, 0.2, 0.25, 0.45],
				},
				{ id: "q2a_art1", desc: "art. 49, CP", opcoes: [0.0, 0.1] },
				{
					id: "q2a_art2",
					desc: "art. 27, CP OU art. 228, CRFB/88",
					opcoes: [0.0, 0.1],
				},
				{
					id: "q2b",
					desc: "B. Não, pois a citação por edital somente é cabível quando o réu estiver em lugar incerto e não sabido (0,50)",
					opcoes: [0.0, 0.5],
				},
				{
					id: "q2b_art",
					desc: "art. 361, CPP OU art. 564, III, alínea e, CPP",
					opcoes: [0.0, 0.1],
				},
			],
		},
		{
			titulo: "QUESTÃO 3",
			maximo: 1.25,
			itens: [
				{
					id: "q3a",
					desc: "A. Em relação à extinção da punibilidade, deve-se observar que, diante do princípio da indivisibilidade da ação penal privada (0,25), a renúncia ao direito de queixa em favor de um dos querelados a todos aproveita (0,30)",
					opcoes: [0.0, 0.25, 0.3, 0.55],
				},
				{
					id: "q3a_art",
					desc: "art. 49 CPP OU art. 107, V, CP",
					opcoes: [0.0, 0.1],
				},
				{
					id: "q3b",
					desc: "B. Atipicidade da conduta (0,20), diante da previsão contratual de autotutela, não se verificando o elementar de arbitrariedade na conduta de Karina e Daniel (0,30) OU Excludente de ilicitude (0,20), diante do exercício regular do direito de Karina e Daniel (0,30)",
					opcoes: [0.0, 0.5],
				},
				{
					id: "q3b_art",
					desc: "art. 345, CP OU art. 23, III, 2ª parte, CP",
					opcoes: [0.0, 0.1],
				},
			],
		},
		{
			titulo: "QUESTÃO 4",
			maximo: 1.25,
			itens: [
				{
					id: "q4a",
					desc: "A. A excludente de culpabilidade (0,25) em razão da coação moral irresistível, pois não é razoável exigir de Vitor conduta diversa (0,30)",
					opcoes: [0.0, 0.25, 0.3, 0.55],
				},
				{ id: "q4a_art", desc: "art. 22, CP", opcoes: [0.0, 0.1] },
				{
					id: "q4b",
					desc: "B. Incidente de falsidade documental (0,50)",
					opcoes: [0.0, 0.5],
				},
				{ id: "q4b_art", desc: "art. 145, CPP", opcoes: [0.0, 0.1] },
			],
		},
	],
};

const espelhoConstitucional = {
	pecaPraticoProfissional: {
		titulo: "PEÇA PRÁTICO-PROFISSIONAL",
		maximo: 5.0,
		itens: [
			{
				id: "enderecamento_const",
				desc: "A petição deve ser endereçada ao Juízo Cível da Comarca X (ou da Comarca Alfa) ou ao Juízo de Fazenda Pública da Comarca X (ou da Comarca Alfa)",
				opcoes: [0.0, 0.1],
			},
			{ id: "demandante", desc: "Demandante: Maria", opcoes: [0.0, 0.1] },
			{
				id: "demandados",
				desc: "Demandados: João (0,10), sociedade empresária Delta (0,10) e Município Alfa (0,10)",
				opcoes: [0.0, 0.1, 0.2, 0.3],
			},
			{
				id: "leg_ativa",
				desc: "de Maria decorre do fato de ser cidadã (0,10), qualidade intrínseca à sua condição de eleitora (0,10)",
				opcoes: [0.0, 0.1, 0.2],
			},
			{
				id: "leg_ativa_art",
				desc: "conforme dispõe o Art. 5º, inciso LXXIII, da CRFB/88 ou o Art. 1º, caput, da Lei nº 4.717/65 (0,10)",
				opcoes: [0.0, 0.1],
			},
			{
				id: "leg_passiva_joao",
				desc: "de João decorre do fato de ser o responsável pela confecção do edital de licitação, e ainda irá assinar o contrato administrativo",
				opcoes: [0.0, 0.1],
			},
			{
				id: "leg_passiva_joao_art",
				desc: "nos termos da Art. 6º, caput, da Lei nº 4.717/65",
				opcoes: [0.0, 0.1],
			},
			{
				id: "leg_passiva_delta",
				desc: "da sociedade empresária Delta será beneficiada pelos atos praticados por João",
				opcoes: [0.0, 0.1],
			},
			{
				id: "leg_passiva_delta_art",
				desc: "nos termos da Art. 6º, caput, da Lei nº 4.717/65",
				opcoes: [0.0, 0.1],
			},
			{
				id: "leg_passiva_municipio",
				desc: "do Município Alfa por se almejar impedir a celebração do contrato administrativo",
				opcoes: [0.0, 0.1],
			},
			{
				id: "leg_passiva_municipio_art",
				desc: "nos termos da Art. 6º, caput, da Lei nº 4.717/65 ou art. 6º, §3º, da Lei 4717/65",
				opcoes: [0.0, 0.1],
			},
			{
				id: "cabimento_moralidade",
				desc: "É possível o uso da ação popular por afrontar a moralidade administrativa",
				opcoes: [0.0, 0.15],
			},
			{
				id: "cabimento_moralidade_art",
				desc: "nos termos do Art. 5º, inciso LXXIII, da CRFB/88",
				opcoes: [0.0, 0.1],
			},
			{
				id: "cabimento_patrimonio",
				desc: "É possível o uso da ação popular ser potencialmente lesivo ao patrimônio público",
				opcoes: [0.0, 0.15],
			},
			{
				id: "cabimento_patrimonio_art",
				desc: "nos termos do Art. 5º, inciso LXXIII, da CRFB/88 ou Art. 1º, caput, da Lei nº 4.717/65",
				opcoes: [0.0, 0.1],
			},
			{
				id: "merito_tratamento",
				desc: "o tratamento diferenciado, dado a uma das linhas de ônibus, com o objetivo de beneficiar os parentes de João, afronta a moralidade administrativa",
				opcoes: [0.0, 0.4],
			},
			{
				id: "merito_tratamento_art",
				desc: "Art. 37, caput, ou pelo Art. 5º, inciso LXXIII, ambos da CRFB/88",
				opcoes: [0.0, 0.1],
			},
			{
				id: "merito_impessoalidade",
				desc: "a organização do serviço público, visando a conferir tratamento diferenciado a algumas pessoas em detrimento das demais, afronta a impessoalidade",
				opcoes: [0.0, 0.4],
			},
			{
				id: "merito_impessoalidade_art",
				desc: "Art. 37, caput, da CRFB/88",
				opcoes: [0.0, 0.1],
			},
			{
				id: "merito_economicidade",
				desc: "a fixação da subvenção a ser paga pelos cofres públicos, em valor correspondente ao dobro do devido, afronta a economicidade da despesa pública ou a moralidade administrativa, como fundamento da atuação proba do gestor público ou a eficiência administrativa, que exige o melhor uso do dinheiro público (basta a apresentação de 1 dos 3 argumentos indicados)",
				opcoes: [0.0, 0.4],
			},
			{
				id: "merito_economicidade_art",
				desc: "Art. 70, caput, da CRFB/88, ou Art. 37, caput, ou Art. 5º, inciso LXXIII, ambos da CRFB/88 (basta a indicação de 1 dos dispositivos indicados)",
				opcoes: [0.0, 0.1],
			},
			{
				id: "nulidade_edital",
				desc: "o edital de licitação é nulo (0,20), em razão do desvio de finalidade (0,10)",
				opcoes: [0.0, 0.1, 0.2, 0.3],
			},
			{
				id: "nulidade_edital_art",
				desc: "Art. 2º, alíneas c e e, bem como o parágrafo único, alíneas c e e, da Lei nº 4.717/1965",
				opcoes: [0.0, 0.1],
			},
			{
				id: "liminar_fumus",
				desc: "O fumus boni iuris decorre da flagrante ofensa aos comandos constitucionais",
				opcoes: [0.0, 0.1],
			},
			{
				id: "liminar_periculum",
				desc: "O periculum in mora decorre da iminência de o contrato administrativo ser celebrado",
				opcoes: [0.0, 0.1],
			},
			{
				id: "pedido_liminar",
				desc: "concessão de provimento liminar, para impedir a assinatura do contrato administrativo",
				opcoes: [0.0, 0.3],
			},
			{
				id: "pedido_nulidade",
				desc: "declaração de nulidade do edital de licitação e de todos os atos praticados no procedimento licitatório (0,20), impedindo-se, portanto, a celebração de contrato administrativo (0,20)",
				opcoes: [0.0, 0.2, 0.4],
			},
			{
				id: "titulo_eleitor",
				desc: "Juntada do título de eleitor de Maria",
				opcoes: [0.0, 0.1],
			},
			{ id: "valor_causa", desc: "Valor da causa", opcoes: [0.0, 0.1] },
			{
				id: "local_data_const",
				desc: "Local, data, nome e OAB",
				opcoes: [0.0, 0.1],
			},
		],
	},
	questoes: [
		{
			titulo: "QUESTÃO 1",
			maximo: 1.25,
			itens: [
				{
					id: "q1a_const",
					desc: "A. Não. A possibilidade de apresentação de projetos de lei de iniciativa popular está consignada na própria Constituição, logo, deve ser prevista na Lei Orgânica do Município - Art. 29, inciso XIII, CRFB",
					opcoes: [0.0, 0.55, 0.65],
				},
				{
					id: "q1b_const",
					desc: "B. Não. O projeto de lei que visa a conceder aumento remuneratório aos servidores públicos é de iniciativa privativa do Prefeito - Art. 61, §1º, inciso II, alínea c/c Art. 29, caput, ambos da CRFB/88",
					opcoes: [0.0, 0.1, 0.5, 0.6],
				},
			],
		},
		{
			titulo: "QUESTÃO 2",
			maximo: 1.25,
			itens: [
				{
					id: "q2a_const",
					desc: "A. Não. A família de João deve ser informada do local onde se encontra - Art. 5º, inciso LXII, da CRFB/88",
					opcoes: [0.0, 0.1, 0.55, 0.65],
				},
				{
					id: "q2b_const",
					desc: "B. Não. Todo preso tem o direito à identificação dos responsáveis por sua prisão - Art. 5º, inciso LXIV, da CRFB/88",
					opcoes: [0.0, 0.5, 0.6],
				},
			],
		},
		{
			titulo: "QUESTÃO 3",
			maximo: 1.25,
			itens: [
				{
					id: "q3a_const",
					desc: "A. Não. A reforma da lei orgânica municipal deve ser promulgada pela Câmara Municipal, não sendo prevista a sanção do chefe do Poder Executivo - Art. 29, caput, ou Art. 60, §3º c/c Art. 29, caput, todos da CRFB/88",
					opcoes: [0.0, 0.1, 0.55, 0.65],
				},
				{
					id: "q3b_const",
					desc: "B. Sim. Pode ser submetida por meio da arguição de descumprimento de preceito fundamental - Art. 1º, parágrafo único, inciso I, da Lei nº 9.882/99 ou do Art. 102, §1º, da CRFB/88",
					opcoes: [0.0, 0.5, 0.6],
				},
			],
		},
		{
			titulo: "QUESTÃO 4",
			maximo: 1.25,
			itens: [
				{
					id: "q4a_const",
					desc: "A. Não. Compete privativamente à União legislar sobre radiodifusão - Art. 22, inciso IV, ou CRFB/88 ou art. 48, inciso XII, ou art. 223 da CRFB/88",
					opcoes: [0.0, 0.1, 0.55, 0.65],
				},
				{
					id: "q4b_const",
					desc: "B. Não. A ordenação territorial é matéria de competência legislativa municipal ou interesse local - Art. 30, inciso VIII, ou Art. 30, inciso I da CRFB/88 ou art. 182 da CRFB/88",
					opcoes: [0.0, 0.5, 0.6],
				},
			],
		},
	],
};

const espelhoTrabalho = {
	pecaPraticoProfissional: {
		titulo: "PEÇA PRÁTICO-PROFISSIONAL",
		maximo: 5.0,
		itens: [
			{
				id: "enderecamento_trab",
				desc: "Peça no formato de Contestação endereçada para a 150ª Vara do Trabalho de Manaus/AM",
				opcoes: [0.0, 0.1],
			},
			{
				id: "partes_trab",
				desc: "Indicação das reclamadas sociedade empresária XYZ Ltda,. Sandra Pi e Walmir Lé e da reclamante Paula Soares. Art. 847 da CLT.",
				opcoes: [0.0, 0.3],
			},
			{
				id: "ileg_passiva",
				desc: "Ilegitimidade Passiva dos sócios, pois desnecessária suas participações no feito, vez que não há alegação de fraude ou abuso de direito ou confusão patrimonial OU porque a empresa é solvente financeiramente, o que não justifica a responsabilidade imediata dos sócios",
				opcoes: [0.0, 0.2],
			},
			{
				id: "ileg_passiva_art",
				desc: "Art. 50 do CCB OU art. 28, §5º, CDC",
				opcoes: [0.0, 0.1],
			},
			{
				id: "inepcao",
				desc: "Inépcia do pedido de reenquadramento funcional, vez que ausente a causa de pedir/fundamento.",
				opcoes: [0.0, 0.2],
			},
			{
				id: "inepcao_art",
				desc: "Art. 330, § 1º, I, do CPC OU Art. 337, IV, do CPC",
				opcoes: [0.0, 0.1],
			},
			{
				id: "prescricao",
				desc: "Prescrição quinquenal com relação aos créditos anteriores a 28/04/2020 ou das pretensões anteriores a cinco anos do ajuizamento da ação.",
				opcoes: [0.0, 0.2],
			},
			{
				id: "prescricao_art",
				desc: "Art. 7º, XXIX, da CRFB/1988 OU Art. 11 da CLT OU Súmula 308, I, TST",
				opcoes: [0.0, 0.1],
			},
			{
				id: "ticket_refeicao",
				desc: "Improcedência do pedido de ticket refeição porque a norma coletiva não tem ultratividade.",
				opcoes: [0.0, 0.4],
			},
			{
				id: "ticket_refeicao_art",
				desc: "Art. 614, §3º, da CLT.",
				opcoes: [0.0, 0.1],
			},
			{
				id: "horas_extras",
				desc: "Improcedência do pedido de horas extras porque a redução da jornada não ocorre no pedido de demissão ou só ocorre na dispensa sem justa causa.",
				opcoes: [0.0, 0.4],
			},
			{ id: "horas_extras_art", desc: "Art. 488 da CLT.", opcoes: [0.0, 0.1] },
			{
				id: "resp_subsidiaria",
				desc: "Improcedência do pedido de responsabilidade subsidiária dos sócios, pois embora seja tecnicamente possível desconsideração na fase de conhecimento, foi demonstrada a saúde financeira da empresa, não cabendo desconsideração de plano.",
				opcoes: [0.0, 0.3],
			},
			{
				id: "resp_subsidiaria_art",
				desc: "Art. 28, §5º, do CDC.",
				opcoes: [0.0, 0.1],
			},
			{
				id: "periculosidade",
				desc: "Improcedência do pedido de periculosidade porque a autora não era trabalhadora em motocicleta.",
				opcoes: [0.0, 0.4],
			},
			{
				id: "periculosidade_art",
				desc: "Art. 193, §4º, da CLT.",
				opcoes: [0.0, 0.1],
			},
			{
				id: "reintegracao",
				desc: "Improcedência do pedido de reintegração porque o período da garantia no emprego já terminou, inviabilizando-o.",
				opcoes: [0.0, 0.4],
			},
			{
				id: "reintegracao_art",
				desc: "Súmula 244, II, do TST.",
				opcoes: [0.0, 0.1],
			},
			{
				id: "vale_transporte",
				desc: "Improcedência do pedido de vale transporte porque a autora não usava transporte coletivo para se deslocar ao trabalho e dele retornar.",
				opcoes: [0.0, 0.4],
			},
			{
				id: "vale_transporte_art",
				desc: "Art. 1º da Lei nº 7.418/1985 OU Art. 108 do Decreto nº 10.854/2021.",
				opcoes: [0.0, 0.1],
			},
			{
				id: "honorarios",
				desc: "Requerimento de condenação da reclamante ao pagamento de honorários advocatícios.",
				opcoes: [0.0, 0.2],
			},
			{ id: "honorarios_art", desc: "Art. 791-A da CLT.", opcoes: [0.0, 0.1] },
			{
				id: "acolhimento_prel",
				desc: "Acolhimento das preliminares de ilegitimidade e inépcia.",
				opcoes: [0.0, 0.1],
			},
			{
				id: "pronuncia_prescr",
				desc: "Pronúncia da prescrição quinquenal.",
				opcoes: [0.0, 0.1],
			},
			{
				id: "improcedencia",
				desc: "Improcedência dos pedidos.",
				opcoes: [0.0, 0.1],
			},
			{
				id: "protesto_provas",
				desc: "Protesto por provas.",
				opcoes: [0.0, 0.1],
			},
			{
				id: "local_data_trab",
				desc: "Local, Data, Advogado e OAB.",
				opcoes: [0.0, 0.1],
			},
		],
	},
	questoes: [
		{
			titulo: "QUESTÃO 1",
			maximo: 1.25,
			itens: [
				{
					id: "q1a_trab",
					desc: "A. Aposentadoria por incapacidade ocasionou suspensão do contrato - Art. 475 da CLT",
					opcoes: [0.0, 0.5, 0.6],
				},
				{
					id: "q1b_trab",
					desc: "B. Alteração do plano de saúde é inválida, prejudicial ao trabalhador - Art. 468 CLT ou Súmula 440 TST ou Súmula 51, I, TST",
					opcoes: [0.0, 0.55, 0.65],
				},
			],
		},
		{
			titulo: "QUESTÃO 2",
			maximo: 1.25,
			itens: [
				{
					id: "q2a_trab",
					desc: "A. Desconhecimento da gravidez não afasta direito à indenização - Súmula 244, I, TST ou Art. 10, II, 'b', ADCT",
					opcoes: [0.0, 0.55, 0.65],
				},
				{
					id: "q2b_trab",
					desc: "B. Recurso de revista por decisão contrária à Súmula e ofensa à CF/88 - Art. 896, 'a' e 'c', da CLT",
					opcoes: [0.0, 0.5, 0.6],
				},
			],
		},
		{
			titulo: "QUESTÃO 3",
			maximo: 1.25,
			itens: [
				{
					id: "q3a_trab",
					desc: "A. Perempção - Luciano deve ficar seis meses sem reclamar - Art. 731 da CLT ou Art. 732 da CLT",
					opcoes: [0.0, 0.55, 0.65],
				},
				{
					id: "q3b_trab",
					desc: "B. Condição de teletrabalhador - Art. 75-B, §3º, CLT ou Art. 62, III, CLT",
					opcoes: [0.0, 0.5, 0.6],
				},
			],
		},
		{
			titulo: "QUESTÃO 4",
			maximo: 1.25,
			itens: [
				{
					id: "q4a_trab",
					desc: "A. Compensação restrita à matéria trabalhista, empréstimo não tem tal natureza - Súmula 18 do TST",
					opcoes: [0.0, 0.5, 0.6],
				},
				{
					id: "q4b_trab",
					desc: "B. Multa de 50% sobre verbas rescisórias - Art. 467 da CLT",
					opcoes: [0.0, 0.55, 0.65],
				},
			],
		},
	],
};

const espelhoTributario = {
	pecaPraticoProfissional: {
		titulo: "PEÇA PRÁTICO-PROFISSIONAL",
		maximo: 5.0,
		itens: [
			{
				id: "enderecamento_trib",
				desc: "Vara Única do Município Alfa",
				opcoes: [0.0, 0.1],
			},
			{ id: "excipiente", desc: "Excipiente: Mateus", opcoes: [0.0, 0.1] },
			{ id: "excepto", desc: "Excepto: Estado Beta", opcoes: [0.0, 0.1] },
			{
				id: "cabimento",
				desc: "É cabível a exceção de pré-executividade, que é admissível na execução fiscal relativamente às matérias conhecíveis de ofício que não demandem dilação probatória sem necessidade de garantia do juízo",
				opcoes: [0.0, 0.3],
			},
			{
				id: "cabimento_art",
				desc: "conforme Súmula 393 do STJ ou Art. 803, parágrafo único, do CPC",
				opcoes: [0.0, 0.1],
			},
			{
				id: "tempestividade",
				desc: "Exceção de pré-executividade não precisa obedecer à limitação de prazo de 30 dias de embargos à execução fiscal, podendo ser proposta a qualquer tempo",
				opcoes: [0.0, 0.3],
			},
			{
				id: "descricao_fatos",
				desc: "Breve descrição dos fatos conforme o enunciado",
				opcoes: [0.0, 0.1],
			},
			{
				id: "inadimplemento",
				desc: "O mero inadimplemento do crédito tributário ocorrido entre janeiro a junho de 2024 não constitui, por si só, infração legal capaz de ensejar a responsabilização dos sócios pelas dívidas tributárias da pessoa jurídica",
				opcoes: [0.0, 0.9],
			},
			{
				id: "inadimplemento_art",
				desc: "cf. a Súmula 430 do STJ",
				opcoes: [0.0, 0.1],
			},
			{
				id: "socio_admin",
				desc: "Mateus nunca foi sócio-administrador (sócio-gerente) da empresa, razão pela qual não caberia o redirecionamento da execução fiscal contra si, que apenas admite responsabilização de diretores, gerentes ou representantes de pessoas jurídicas de direito privado, o que não é o caso de Mateus",
				opcoes: [0.0, 0.9],
			},
			{
				id: "socio_admin_art",
				desc: "cf. Art. 135, inciso III, do CTN",
				opcoes: [0.0, 0.1],
			},
			{
				id: "retirada_sociedade",
				desc: "Mateus já havia se retirado da sociedade desde dezembro de 2023, não ostentando mais a condição de sócio quando os fatos geradores ocorreram (janeiro a junho de 2024), não podendo ser responsabilizado pela cobrança de tributos devidos após a sua saída",
				opcoes: [0.0, 0.8],
			},
			{
				id: "intimacao_fazenda",
				desc: "Intimação da Fazenda Estadual/Estado Beta para ciência da exceção",
				opcoes: [0.0, 0.1],
			},
			{
				id: "acolhimento_excecao",
				desc: "Acolhimento da exceção de pré-executividade, com exclusão de Mateus do polo passivo da execução fiscal",
				opcoes: [0.0, 0.5],
			},
			{
				id: "levantamento_restricao",
				desc: "Pedido de levantamento da restrição judicial sobre os automóveis",
				opcoes: [0.0, 0.3],
			},
			{
				id: "honorarios_trib",
				desc: "Condenação em honorários advocatícios de sucumbência",
				opcoes: [0.0, 0.1],
			},
			{
				id: "local_data_trib",
				desc: "Local, data, advogado(a) e OAB",
				opcoes: [0.0, 0.1],
			},
		],
	},
	questoes: [
		{
			titulo: "QUESTÃO 1",
			maximo: 1.25,
			itens: [
				{
					id: "q1a_trib",
					desc: "A. Válida - CF/88 autoriza contribuição municipal para monitoramento de segurança - Art. 149-A da CRFB/88",
					opcoes: [0.0, 0.55, 0.65],
				},
				{
					id: "q1b_trib",
					desc: "B. Incorretas - contribuições não abarcadas por imunidade de templos religiosos - Art. 150, VI, 'b', da CRFB/88",
					opcoes: [0.0, 0.5, 0.6],
				},
			],
		},
		{
			titulo: "QUESTÃO 2",
			maximo: 1.25,
			itens: [
				{
					id: "q2a_trib",
					desc: "A. Não é anistia, mas remissão parcial - perdão de parte do valor - Art. 156, IV e Art. 172 CTN ou Art. 180, I, CTN",
					opcoes: [0.0, 0.1, 0.2, 0.45, 0.65],
				},
				{
					id: "q2b_trib",
					desc: "B. Anistia não se aplica a atos com dolo, fraude ou simulação - Art. 180, inciso I, do CTN",
					opcoes: [0.0, 0.5, 0.6],
				},
			],
		},
		{
			titulo: "QUESTÃO 3",
			maximo: 1.25,
			itens: [
				{
					id: "q3a_trib",
					desc: "A. Não poderia - prazo decadencial já alcançado, alteração reservada à lei complementar nacional - Art. 173 CTN e 146, III, 'b', CRFB/88 ou Súmula Vinculante 8 STF",
					opcoes: [0.0, 0.2, 0.4, 0.6],
				},
				{
					id: "q3b_trib",
					desc: "B. ITBI não admite alíquotas progressivas por valor venal - inconstitucional - Súmula 656 do STF ou Art. 156, §2º, CF",
					opcoes: [0.0, 0.55, 0.65],
				},
			],
		},
		{
			titulo: "QUESTÃO 4",
			maximo: 1.25,
			itens: [
				{
					id: "q4a_trib",
					desc: "A. Recurso cabível contra liminar cautelar fiscal é agravo de instrumento - Art. 7º, parágrafo único, Lei 8.397/1992",
					opcoes: [0.0, 0.5, 0.6],
				},
				{
					id: "q4b_trib",
					desc: "B. Prazo para contestar conta-se da juntada do mandado de execução - Art. 8º, parágrafo único, 'b', Lei 8.397/1992",
					opcoes: [0.0, 0.55, 0.65],
				},
			],
		},
	],
};

const espelhoAdministrativo = {
	pecaPraticoProfissional: {
		titulo: "PEÇA PRÁTICO-PROFISSIONAL",
		maximo: 5.0,
		itens: [
			{
				id: "enderecamento_adm",
				desc: "A peça deve ser endereçada ao Juízo Federal da Seção Judiciária do Distrito Federal.",
				opcoes: [0.0, 0.1],
			},
			{
				id: "partes_adm",
				desc: "Fred é o autor (0,10) e, a União, a ré (0,10).",
				opcoes: [0.0, 0.1, 0.2],
			},
			{
				id: "justica_gratuita",
				desc: "Requerimento de gratuidade de justiça em favor de Fred, em razão da sua hipossuficiência econômica,",
				opcoes: [0.0, 0.1],
			},
			{
				id: "justica_gratuita_art",
				desc: "na forma do Art. 98, caput, do Código de Processo Civil.",
				opcoes: [0.0, 0.1],
			},
			{
				id: "prescricao_disciplinar",
				desc: "Preliminarmente, deve ser destacada a caracterização da prescrição. A ação disciplinar prescreve em dois anos quanto às infrações puníveis com suspensão. Com efeito, como já transcorreu prazo superior a dois anos, tem-se a manifestação da prescrição ou Inexistindo justificativa para imposição de penalidade mais grave, a oposição de resistência injustificada à execução de serviço é falta disciplinar punida com advertência, estando sujeita ao prazo prescricional de cento e oitenta dias. Com efeito, como já transcorreu prazo superior a cento e oitenta dias, tem-se a manifestação da prescrição.",
				opcoes: [0.0, 0.6],
			},
			{
				id: "prescricao_disciplinar_art",
				desc: "nos termos do Art. 142, inciso II, da Lei no 8.112/1990 ou nos termos do Art. 129, c/c Art. 117, inciso V e do Art. 142, inciso III, todos da Lei no 8.112/1990.",
				opcoes: [0.0, 0.1],
			},
			{
				id: "penalidade_inadequada",
				desc: "A falta disciplinar praticada por Fred, que não possui qualquer antecedente, deveria ser punida com advertência, e não com a penalidade de suspensão, até porque não houve qualquer dano ao serviço público, não havendo justificativa para a imposição de penalidade mais grave,",
				opcoes: [0.0, 0.6],
			},
			{
				id: "penalidade_inadequada_art",
				desc: "nos termos do Art. 129, c/c o Art. 117, inciso V, ambos da Lei no 8.112/1990.",
				opcoes: [0.0, 0.1, 0.2],
			},
			{
				id: "prazo_suspensao",
				desc: "A penalidade de suspensão não pode ser fixada por prazo superior a noventa dias. Logo, a suspensão de Fred por 180 dias está em contrariedade à lei",
				opcoes: [0.0, 0.6],
			},
			{
				id: "prazo_suspensao_art",
				desc: "nos termos do Art. 130, caput, da Lei no 8.112/1990.",
				opcoes: [0.0, 0.1],
			},
			{
				id: "competencia_carlos",
				desc: "Carlos, chefe da repartição pública onde Fred atua, não tem competência para aplicar a penalidade de suspensão por mais de trinta dias,",
				opcoes: [0.0, 0.6],
			},
			{
				id: "competencia_carlos_art",
				desc: "conforme o Art. 141, inciso III, da Lei nº 8.112/1990.",
				opcoes: [0.0, 0.1],
			},
			{
				id: "concessao_gratuita",
				desc: "Concessão de justiça gratuita",
				opcoes: [0.0, 0.1],
			},
			{
				id: "anulacao_decisao",
				desc: "A procedência dos pedidos para que haja a anulação da decisão administrativa que ensejou a suspensão de Fred.",
				opcoes: [0.0, 0.4],
			},
			{
				id: "ressarcimento",
				desc: "O ressarcimento de todas as vantagens a que Fred faz jus pelo período de suspensão, acrescido de juros de mora e de correção monetária.",
				opcoes: [0.0, 0.4],
			},
			{ id: "citacao_reu", desc: "Citação do réu", opcoes: [0.0, 0.1] },
			{
				id: "prova_documental",
				desc: "A produção de prova documental para comprovar os fatos alegados.",
				opcoes: [0.0, 0.1],
			},
			{
				id: "audiencia_conciliacao",
				desc: "Opção do autor pela realização, ou não, de audiência de conciliação",
				opcoes: [0.0, 0.1],
			},
			{
				id: "condenacao_custas",
				desc: "Condenação do réu em custas e honorários",
				opcoes: [0.0, 0.2],
			},
			{ id: "valor_causa_adm", desc: "Valor da Causa", opcoes: [0.0, 0.1] },
			{
				id: "local_data_adm",
				desc: "Local, data, nome e OAB",
				opcoes: [0.0, 0.1],
			},
		],
	},
	questoes: [
		{
			titulo: "QUESTÃO 1",
			maximo: 1.25,
			itens: [
				{
					id: "q1a_adm",
					desc: "A. União atuou regularmente - contrato pode ser alterado unilateralmente para adequação técnica - Art. 124, I, 'a' e Art. 125 da Lei 14.133/2021",
					opcoes: [0.0, 0.1, 0.2, 0.45, 0.65],
				},
				{
					id: "q1b_adm",
					desc: "B. Sim - materiais já adquiridos devem ser pagos pela Administração - Art. 129 da Lei 14.133/2021",
					opcoes: [0.0, 0.5, 0.6],
				},
			],
		},
		{
			titulo: "QUESTÃO 2",
			maximo: 1.25,
			itens: [
				{
					id: "q2a_adm",
					desc: "A. Praia marítima é de titularidade da União - Art. 20, inciso IV, da CRFB/88",
					opcoes: [0.0, 0.5, 0.6],
				},
				{
					id: "q2b_adm",
					desc: "B. Não pode ser alienada - bem de uso comum do povo - Art. 99, I e Art. 100 do Código Civil",
					opcoes: [0.0, 0.1, 0.2, 0.45, 0.65],
				},
			],
		},
		{
			titulo: "QUESTÃO 3",
			maximo: 1.25,
			itens: [
				{
					id: "q3a_adm",
					desc: "A. Sim - terceiro que induza/concorra dolosamente pode ser responsabilizado - Art. 3º da Lei 8.429/1992 com redação da Lei 14.230/2021",
					opcoes: [0.0, 0.55, 0.65],
				},
				{
					id: "q3b_adm",
					desc: "B. Sim - sucessora responde até limite do patrimônio transferido - Art. 8º-A, parágrafo único, Lei 8.429/1992 com redação da Lei 14.230/2021",
					opcoes: [0.0, 0.5, 0.6],
				},
			],
		},
		{
			titulo: "QUESTÃO 4",
			maximo: 1.25,
			itens: [
				{
					id: "q4a_adm",
					desc: "A. Não - sanção administrativa independe da condenação criminal - Art. 6º ou Art. 7º da Lei 13.869/2019",
					opcoes: [0.0, 0.5, 0.6],
				},
				{
					id: "q4b_adm",
					desc: "B. Sim - sentença reconhecendo estrito cumprimento do dever faz coisa julgada administrativa - Art. 8º da Lei 13.869/2019",
					opcoes: [0.0, 0.55, 0.65],
				},
			],
		},
	],
};

const espelhoCivil = {
	pecaPraticoProfissional: {
		titulo: "PEÇA PRÁTICO-PROFISSIONAL",
		maximo: 5.0,
		itens: [
			{
				id: "enderecamento_civil",
				desc: "Ao Presidente do Tribunal de Justiça do Rio de Janeiro",
				opcoes: [0.0, 0.2],
			},
			{ id: "agravante", desc: "Agravante: Caroline", opcoes: [0.0, 0.1] },
			{ id: "agravada", desc: "Agravada: Bons Voos S.A.", opcoes: [0.0, 0.1] },
			{
				id: "sintese_fatos",
				desc: "Breve síntese dos Fatos",
				opcoes: [0.0, 0.1],
			},
			{
				id: "cabimento_agravo",
				desc: "Cabimento: o recurso cabível para a reforma da decisão interlocutória que indeferiu a tutela provisória de urgência antecipada (0,10) é o agravo de instrumento (0,20).",
				opcoes: [0.0, 0.1, 0.2, 0.3],
			},
			{
				id: "cabimento_agravo_art",
				desc: "art. 1015, I, CPC",
				opcoes: [0.0, 0.1],
			},
			{
				id: "tempestividade",
				desc: "Tempestividade: recurso é interposto tempestivamente, no prazo de 15 dias úteis (0,10), sendo protocolado em 12.04.2024 (0,20), portanto, tempestivo.",
				opcoes: [0.0, 0.1, 0.2, 0.3],
			},
			{
				id: "tempestividade_art",
				desc: "art. 1.003, §5º, do CPC",
				opcoes: [0.0, 0.1],
			},
			{
				id: "legitimidade",
				desc: "Agravante foi prejudicada pela decisão e possui legitimidade recursal",
				opcoes: [0.0, 0.1, 0.2],
			},
			{ id: "legitimidade_art", desc: "art. 996, CPC", opcoes: [0.0, 0.1] },
			{
				id: "preparo",
				desc: "O recurso devidamente acompanhado do preparo",
				opcoes: [0.0, 0.2],
			},
			{
				id: "preparo_art",
				desc: "art. 1007, CPC e/ou art. 1017, §1º, CPC",
				opcoes: [0.0, 0.1],
			},
			{
				id: "relacao_consumo",
				desc: "Relação de consumo. Caroline, consumidora, e Bons Voos S.A. prestadora de serviços e/ou a parte ré é legítima para compor o polo passivo da demanda, porque o fornecedor do serviço é solidariamente responsável pelos atos de seus representantes autônomos",
				opcoes: [0.0, 0.3],
			},
			{
				id: "relacao_consumo_art",
				desc: "art. 2º e 3º, CDC e/ou art. 34, CDC e/ou art. 7º, parágrafo único do CDC",
				opcoes: [0.0, 0.1],
			},
			{
				id: "oferta_vinculante",
				desc: "A oferta veiculada à autora obriga o fornecedor que a fizer veicular ou dela se utilizar (0,10), integrando o contrato que vier a ser celebrado (0,20)",
				opcoes: [0.0, 0.2, 0.3],
			},
			{
				id: "oferta_vinculante_art",
				desc: "art. 30 do CDC",
				opcoes: [0.0, 0.1],
			},
			{
				id: "cumprimento_forcado",
				desc: "Em razão do efeito vinculante da oferta de consumo, a consumidora tem o direito de, ante a recusa do fornecedor em cumprir a oferta, exigir o cumprimento forçado da obrigação, nos termos da oferta, apresentação ou publicidade",
				opcoes: [0.0, 0.3],
			},
			{
				id: "cumprimento_forcado_art",
				desc: "art. 35, I, CDC",
				opcoes: [0.0, 0.1],
			},
			{
				id: "antecipacao_tutela",
				desc: "Probabilidade do direito e perigo de dano em razão da proximidade da viagem (0,20), requer a concessão da antecipação da tutela recursal para que o relator determine a imediata emissão dos bilhetes aéreos (0,10)",
				opcoes: [0.0, 0.1, 0.2, 0.3],
			},
			{
				id: "antecipacao_tutela_art",
				desc: "art. 300, CPC e/ou 1.019, I e/ou 995, parágrafo único do CPC",
				opcoes: [0.0, 0.1],
			},
			{
				id: "concessao_antecipacao",
				desc: "A concessão da antecipação da tutela recursal para que o relator determine a imediata emissão do bilhete aéreo com o desconto ofertado, comunicando-se o juiz sua decisão",
				opcoes: [0.0, 0.2],
			},
			{
				id: "conhecimento_provimento",
				desc: "Que o recurso seja conhecido (0,10) e provido para reformar a decisão que indeferiu a tutela de urgência antecipada, confirmando-se a antecipação da tutela recursal (0,20)",
				opcoes: [0.0, 0.1, 0.2, 0.3],
			},
			{
				id: "endereco_advogados",
				desc: "Indicação do nome e o endereço dos advogados",
				opcoes: [0.0, 0.1, 0.2],
			},
			{
				id: "endereco_advogados_art",
				desc: "art. 1016, IV, CPC",
				opcoes: [0.0, 0.1],
			},
			{
				id: "dispensa_copias",
				desc: "A dispensa das cópias obrigatórias por se tratar de autos eletrônicos e/ou a juntada das cópias obrigatórias",
				opcoes: [0.0, 0.2],
			},
			{
				id: "dispensa_copias_art",
				desc: "art. 1017, §5º e/ou 1017, I, CPC",
				opcoes: [0.0, 0.1],
			},
			{
				id: "intimacao_agravado",
				desc: "A intimação do agravado para querendo apresentar resposta no prazo de 15 dias",
				opcoes: [0.0, 0.2],
			},
			{
				id: "intimacao_agravado_art",
				desc: "art. 1019, II, CPC",
				opcoes: [0.0, 0.1],
			},
			{
				id: "local_data_civil",
				desc: "Local, 12 de abril de 2024, nome e OAB",
				opcoes: [0.0, 0.1],
			},
		],
	},
	questoes: [
		{
			titulo: "QUESTÃO 1",
			maximo: 1.25,
			itens: [
				{
					id: "q1a_civil",
					desc: "A. Não - bem móvel por herança na constância do casamento é excluído da comunhão - Art. 1.659, I, CC",
					opcoes: [0.0, 0.5, 0.6],
				},
				{
					id: "q1b_civil",
					desc: "B. Sim - cônjuge tem preferência na adjudicação em igualdade de ofertas - Art. 876, §5º ou §6º, do CPC",
					opcoes: [0.0, 0.55, 0.65],
				},
			],
		},
		{
			titulo: "QUESTÃO 2",
			maximo: 1.25,
			itens: [
				{
					id: "q2a_civil",
					desc: "A. Não - Maria não deve formalizar acordo sem anuência da seguradora - Art. 787, §2º, do CC",
					opcoes: [0.0, 0.55, 0.65],
				},
				{
					id: "q2b_civil",
					desc: "B. Sim - Maria pode denunciar a lide à seguradora - Art. 787, §3º, CC ou Art. 125, II, CPC, ou Súmula 537 STJ",
					opcoes: [0.0, 0.5, 0.6],
				},
			],
		},
		{
			titulo: "QUESTÃO 3",
			maximo: 1.25,
			itens: [
				{
					id: "q3a_civil",
					desc: "A. Compensação não pode ser acolhida - pressupõe dívidas líquidas, vencidas e fungíveis - Art. 369 do Código Civil",
					opcoes: [0.0, 0.5, 0.55, 0.6],
				},
				{
					id: "q3b_civil",
					desc: "B. Cabível recurso de apelação contra decisão de embargos monitórios - Art. 702, §9º, CPC e/ou Art. 1009, CPC",
					opcoes: [0.0, 0.5, 0.55, 0.65],
				},
			],
		},
		{
			titulo: "QUESTÃO 4",
			maximo: 1.25,
			itens: [
				{
					id: "q4a_civil",
					desc: "A. Não - Estatuto da Pessoa com Deficiência revogou incapacidades, deficiência não interfere na capacidade - Art. 6º e/ou 84 da Lei 13.146/2015 e/ou Art. 1767, CC",
					opcoes: [0.0, 0.5, 0.55, 0.6],
				},
				{
					id: "q4b_civil",
					desc: "B. Decisão omissa e contraditória - cabem embargos de declaração com efeito modificativo - Art. 1.022, incisos I e II, ambos do CPC",
					opcoes: [0.0, 0.5, 0.55, 0.65],
				},
			],
		},
	],
};

const espelhoEmpresarial = {
	pecaPraticoProfissional: {
		titulo: "PEÇA PRÁTICO-PROFISSIONAL",
		maximo: 5.0,
		itens: [
			{
				id: "enderecamento_emp",
				desc: "A peça deve ser apresentada ao Juízo da 2ª Vara Cível da Comarca de Rondonópolis/MT",
				opcoes: [0.0, 0.1, 0.2],
			},
			{
				id: "distribuicao_dependencia",
				desc: "Distribuição por dependência aos autos do processo .......",
				opcoes: [0.0, 0.2],
			},
			{
				id: "partes_emp",
				desc: "Nome e qualificação das partes: Movelaria Vila Rica Ltda (requerente) e massa falida de Lojão da Dona de Casa Comércio de Eletrodomésticos Ltda (requerida)",
				opcoes: [0.0, 0.1, 0.2, 0.4],
			},
			{
				id: "contrato_compra",
				desc: "contrato de compra e venda a prazo celebrado entre a autora e a falida",
				opcoes: [0.0, 0.5],
			},
			{
				id: "descricao_bens",
				desc: "descrição dos bens- dez mesas simples, cinco mesas de reunião, vinte cadeiras simples, quatro cadeiras reclináveis e três armários (Art. 87 da Lei nº 11.101/05).",
				opcoes: [0.0, 0.35, 0.5],
			},
			{
				id: "entrega_bens",
				desc: "os bens foram entregues no dia 24/10/2022, portanto, nos 15 (quinze) dias anteriores ao requerimento de falência no dia 01/11/2022.",
				opcoes: [0.0, 0.25],
			},
			{
				id: "arrecadacao_bens",
				desc: "os bens foram arrecadados e ainda estão no acervo da massa falida ou não foram ainda alienados pela massa.",
				opcoes: [0.0, 0.1, 0.2],
			},
			{
				id: "direito_restituicao",
				desc: "mesmo não sendo proprietário, o autor/requerente tem direito à restituição, com fundamento no Art. 85, parágrafo único, da Lei nº 11.101/05.",
				opcoes: [0.0, 0.7],
			},
			{
				id: "citacao_massa",
				desc: "citação da massa falida",
				opcoes: [0.0, 0.2],
			},
			{
				id: "procedencia_pedido",
				desc: "procedência do pedido para determinar a entrega dos bens arrecadados;",
				opcoes: [0.0, 0.2],
			},
			{
				id: "condenacao_custas",
				desc: "condenação da massa falida ao pagamento de custas",
				opcoes: [0.0, 0.1, 0.2],
			},
			{
				id: "honorarios_emp",
				desc: "condenação da massa falida em honorários advocatícios, se contestada a ação, de acordo com o Art. 88, parágrafo único, da Lei nº 11.101/05.",
				opcoes: [0.0, 0.3, 0.35],
			},
			{
				id: "provas_documentos",
				desc: "menção expressa que a petição está instruída com os seguintes documentos",
				opcoes: [0.0, 0.1, 0.2],
			},
			{ id: "prova_contrato", desc: "contrato", opcoes: [0.0, 0.2] },
			{
				id: "prova_recebimento",
				desc: "comprovante de recebimento da mercadoria",
				opcoes: [0.0, 0.1, 0.2],
			},
			{
				id: "prova_arrecadacao",
				desc: "auto de arrecadação",
				opcoes: [0.0, 0.1, 0.2],
			},
			{
				id: "valor_causa_emp",
				desc: "Valor da causa: R$ 150.000,00",
				opcoes: [0.0, 0.1, 0.2],
			},
			{
				id: "local_data_emp",
				desc: "Local, data, nome e OAB",
				opcoes: [0.0, 0.1],
			},
		],
	},
	questoes: [
		{
			titulo: "QUESTÃO 1",
			maximo: 1.25,
			itens: [
				{
					id: "q1a_emp",
					desc: "A. Tipo de patente: modelo de utilidade - Art. 9º da Lei 9.279/1996",
					opcoes: [0.0, 0.1, 0.2, 0.4, 0.6],
				},
				{
					id: "q1b_emp",
					desc: "B. Prazo de vigência: 15 anos, sem prorrogação, expiração é causa de extinção - Art. 40 e Art. 78, I, da Lei 9.279/1996",
					opcoes: [0.0, 0.25, 0.3, 0.55, 0.65],
				},
			],
		},
		{
			titulo: "QUESTÃO 2",
			maximo: 1.25,
			itens: [
				{
					id: "q2a_emp",
					desc: "A. Após intimação da penhora: balanço especial, oferecer ações aos acionistas, sem interesse na aquisição - Art. 861, caput, do CPC",
					opcoes: [0.0, 0.25, 0.3, 0.55, 0.65],
				},
				{
					id: "q2b_emp",
					desc: "B. Se companhia fosse aberta, ações seriam adjudicadas ao exequente - Art. 861, §2º, do CPC",
					opcoes: [0.0, 0.2, 0.4, 0.6],
				},
			],
		},
		{
			titulo: "QUESTÃO 3",
			maximo: 1.25,
			itens: [
				{
					id: "q3a_emp",
					desc: "A. Sim - associação com atividade futebolística habitual pode ser inscrita como sociedade empresária - Art. 971, parágrafo único, CC e/ou Art. 2º, I, Lei 14.193/21",
					opcoes: [0.0, 0.2, 0.3, 0.55, 0.65],
				},
				{
					id: "q3b_emp",
					desc: "B. Não - é nula estipulação que exclua sócio de participação nos lucros - Art. 1.008 CC e/ou Art. 109 Lei 6.404/76",
					opcoes: [0.0, 0.1, 0.2, 0.5, 0.6],
				},
			],
		},
		{
			titulo: "QUESTÃO 4",
			maximo: 1.25,
			itens: [
				{
					id: "q4a_emp",
					desc: "A. João deve requerer registro como empresário individual na Junta Comercial para direito exclusivo da firma - Art. 1.166, CC ou Art. 33, Lei 8.934/1994 e/ou Art. 967, 1156, 1166 CC",
					opcoes: [0.0, 0.25, 0.3, 0.55, 0.65],
				},
				{
					id: "q4b_emp",
					desc: "B. Proteção se encerra quando cessar o exercício da atividade a requerimento do empresário - Art. 1.168 CC e/ou Art. 33 Lei 8.934/94",
					opcoes: [0.0, 0.2, 0.3, 0.5, 0.6],
				},
			],
		},
	],
};

const areasOAB = [
	{
		id: "administrativo",
		nome: "Direito Administrativo",
		cor: "bg-teal-700 hover:bg-teal-800",
	},
	{
		id: "civil",
		nome: "Direito Civil",
		cor: "bg-teal-600 hover:bg-teal-700",
	},
	{
		id: "constitucional",
		nome: "Direito Constitucional",
		cor: "bg-gray-800 hover:bg-gray-900",
	},
	{
		id: "empresarial",
		nome: "Direito Empresarial",
		cor: "bg-gray-700 hover:bg-gray-800",
	},
	{
		id: "penal",
		nome: "Direito Penal",
		cor: "bg-teal-500 hover:bg-teal-600",
	},
	{
		id: "trabalho",
		nome: "Direito do Trabalho",
		cor: "bg-gray-600 hover:bg-gray-700",
	},
	{
		id: "tributario",
		nome: "Direito Tributário",
		cor: "bg-teal-800 hover:bg-teal-900",
	},
];

export default function EspelhoPage() {
	const [areaSelecionada, setAreaSelecionada] = useState<string | null>(null);
	const [pontuacao, setPontuacao] = useState<{ [key: string]: number }>({});
	const [showConfetti, setShowConfetti] = useState(false);
	const [isDarkMode, setIsDarkMode] = useState(false);

	const handleAreaClick = (areaId: string) => {
		setAreaSelecionada(areaId);
		setPontuacao({});
		setShowConfetti(false);
	};

	const handlePontuacaoChange = (itemId: string, valor: number) => {
		setPontuacao((prev) => ({
			...prev,
			[itemId]: valor,
		}));
	};

	const calcularTotal = () => {
		return Object.values(pontuacao).reduce((total, valor) => total + valor, 0);
	};

	const getEspelhoAtual = () => {
		switch (areaSelecionada) {
			case "penal":
				return espelhoPenal;
			case "constitucional":
				return espelhoConstitucional;
			case "trabalho":
				return espelhoTrabalho;
			case "tributario":
				return espelhoTributario;
			case "administrativo":
				return espelhoAdministrativo;
			case "civil":
				return espelhoCivil;
			case "empresarial":
				return espelhoEmpresarial;
			default:
				return espelhoPenal; // fallback
		}
	};

	const calcularProgresso = () => {
		const espelho = getEspelhoAtual();
		const totalItens =
			espelho.pecaPraticoProfissional.itens.length +
			espelho.questoes.reduce((acc, q) => acc + q.itens.length, 0);
		const itensPreenchidos = Object.keys(pontuacao).length;
		return { total: totalItens, preenchidos: itensPreenchidos };
	};

	const voltarParaSelecao = () => {
		setAreaSelecionada(null);
		setPontuacao({});
		setShowConfetti(false);
	};

	const getPontuacaoColor = (valor: number, maxValor: number) => {
		return "bg-gray-100 hover:bg-gray-200 text-gray-700";
	};

	const isAprovado = calcularTotal() >= 6.0;

	useEffect(() => {
		if (isAprovado && !showConfetti) {
			setShowConfetti(true);
			setTimeout(() => setShowConfetti(false), 3000);
		}
	}, [isAprovado, showConfetti]);

	const CircularProgress = ({
		progress,
		total,
		label,
	}: { progress: number; total: number; label: string }) => {
		const percentage = (progress / total) * 100;
		const strokeDasharray = 2 * Math.PI * 40;
		const strokeDashoffset =
			strokeDasharray - (strokeDasharray * percentage) / 100;

		return (
			<div className="relative w-24 h-24">
				<svg
					className="w-24 h-24 transform -rotate-90"
					viewBox="0 0 100 100"
				>
					<circle
						cx="50"
						cy="50"
						r="40"
						stroke="currentColor"
						strokeWidth="8"
						fill="transparent"
						className="text-gray-200"
					/>
					<circle
						cx="50"
						cy="50"
						r="40"
						stroke="currentColor"
						strokeWidth="8"
						fill="transparent"
						strokeDasharray={strokeDasharray}
						strokeDashoffset={strokeDashoffset}
						className={`transition-all duration-500 ${
							percentage >= 60
								? "text-green-500"
								: percentage >= 40
									? "text-yellow-500"
									: "text-red-500"
						}`}
						strokeLinecap="round"
					/>
				</svg>
				<div className="absolute inset-0 flex items-center justify-center">
					<div className="text-center">
						<div className="text-lg font-bold">{progress.toFixed(1)}</div>
						<div className="text-xs text-gray-500">{label}</div>
					</div>
				</div>
			</div>
		);
	};

	if (
		areaSelecionada === "penal" ||
		areaSelecionada === "constitucional" ||
		areaSelecionada === "trabalho" ||
		areaSelecionada === "tributario" ||
		areaSelecionada === "administrativo" ||
		areaSelecionada === "civil" ||
		areaSelecionada === "empresarial"
	) {
		const progresso = calcularProgresso();
		const total = calcularTotal();
		const faltaParaAprovacao = Math.max(0, 6.0 - total);
		const espelho = getEspelhoAtual();
		const areaName =
			areaSelecionada === "penal"
				? "Direito Penal"
				: areaSelecionada === "constitucional"
					? "Direito Constitucional"
					: areaSelecionada === "trabalho"
						? "Direito do Trabalho"
						: areaSelecionada === "tributario"
							? "Direito Tributário"
							: areaSelecionada === "administrativo"
								? "Direito Administrativo"
								: areaSelecionada === "empresarial"
									? "Direito Empresarial"
									: "Direito Civil";
		const areaIcon =
			areaSelecionada === "penal"
				? Scale
				: areaSelecionada === "constitucional"
					? BookOpen
					: areaSelecionada === "trabalho"
						? Users
						: areaSelecionada === "tributario"
							? Calculator
							: areaSelecionada === "administrativo"
								? FileText
								: areaSelecionada === "empresarial"
									? Building2
									: Gavel;

		return (
			<div
				className={`min-h-screen transition-all duration-300 ${isDarkMode ? "bg-gray-900" : "bg-gradient-to-br from-blue-50 to-indigo-100"}`}
			>
				{/* Confetti Effect */}
				{showConfetti && (
					<div className="fixed inset-0 pointer-events-none z-50">
						<div className="absolute inset-0 bg-gradient-to-r from-green-400 to-blue-500 opacity-20 animate-pulse"></div>
						<div className="flex items-center justify-center h-full">
							<div className="text-6xl animate-bounce">🎉</div>
						</div>
					</div>
				)}

				<div className="container mx-auto px-4 py-8">
					{/* Enhanced Header */}
					<div className="mb-8">
						{/* Breadcrumb */}
						<nav className="flex items-center space-x-2 text-sm mb-6">
							<button
								onClick={voltarParaSelecao}
								className={`flex items-center transition-colors ${isDarkMode ? "text-blue-400 hover:text-blue-300" : "text-blue-600 hover:text-blue-800"}`}
							>
								<ArrowLeft className="h-4 w-4 mr-1" />
								Início
							</button>
							<span className={isDarkMode ? "text-gray-400" : "text-gray-500"}>
								/
							</span>
							<span
								className={`flex items-center ${isDarkMode ? "text-white" : "text-gray-800"}`}
							>
								{React.createElement(areaIcon, { className: "h-4 w-4 mr-1" })}
								{areaName}
							</span>
						</nav>

						{/* Title and Progress */}
						<div className="text-center">
							<h1
								className={`text-4xl font-bold mb-4 ${isDarkMode ? "text-white" : "text-gray-800"}`}
							>
								Calculadora - {areaName}
							</h1>

							{/* Progress Bar */}
							<div className="mb-6">
								<div
									className={`flex items-center justify-center space-x-4 ${isDarkMode ? "text-gray-300" : "text-gray-600"}`}
								>
									<span className="text-sm">Progresso:</span>
									<div className="flex-1 max-w-md">
										<div
											className={`w-full rounded-full h-2 ${isDarkMode ? "bg-gray-700" : "bg-gray-200"}`}
										>
											<div
												className="bg-gradient-to-r from-blue-500 to-green-500 h-2 rounded-full transition-all duration-500"
												style={{
													width: `${(progresso.preenchidos / progresso.total) * 100}%`,
												}}
											></div>
										</div>
									</div>
									<span className="text-sm">
										{progresso.preenchidos}/{progresso.total}
									</span>
								</div>
							</div>

							{/* Score Dashboard */}
							<div
								className={`grid grid-cols-1 md:grid-cols-3 gap-6 ${isDarkMode ? "text-white" : "text-gray-800"}`}
							>
								{/* Current Score */}
								<div
									className={`${isDarkMode ? "bg-gray-800 border-gray-700" : "bg-white"} rounded-xl p-6 shadow-lg border`}
								>
									<div className="flex items-center justify-center mb-4">
										<CircularProgress
											progress={total}
											total={10}
											label="/ 10.0"
										/>
									</div>
									<h3 className="text-lg font-semibold mb-2">
										Pontuação Atual
									</h3>
									<p
										className={`text-3xl font-bold ${isAprovado ? "text-green-500" : total >= 4 ? "text-yellow-500" : "text-red-500"}`}
									>
										{total.toFixed(2)}
									</p>
								</div>

								{/* Status */}
								<div
									className={`${isDarkMode ? "bg-gray-800 border-gray-700" : "bg-white"} rounded-xl p-6 shadow-lg border`}
								>
									<div className="flex items-center justify-center mb-4">
										{isAprovado ? (
											<CheckCircle className="h-12 w-12 text-green-500" />
										) : (
											<Target className="h-12 w-12 text-yellow-500" />
										)}
									</div>
									<h3 className="text-lg font-semibold mb-2">Status</h3>
									<p
										className={`text-xl font-bold ${isAprovado ? "text-green-500" : "text-yellow-500"}`}
									>
										{isAprovado ? "Aprovado!" : "Em Progresso"}
									</p>
								</div>

								{/* Target */}
								<div
									className={`${isDarkMode ? "bg-gray-800 border-gray-700" : "bg-white"} rounded-xl p-6 shadow-lg border`}
								>
									<div className="flex items-center justify-center mb-4">
										<TrendingUp
											className={`h-12 w-12 ${faltaParaAprovacao === 0 ? "text-green-500" : "text-blue-500"}`}
										/>
									</div>
									<h3 className="text-lg font-semibold mb-2">Para Aprovação</h3>
									<p
										className={`text-xl font-bold ${faltaParaAprovacao === 0 ? "text-green-500" : "text-blue-500"}`}
									>
										{faltaParaAprovacao === 0
											? "Atingido!"
											: `Faltam ${faltaParaAprovacao.toFixed(2)}`}
									</p>
								</div>
							</div>

							{/* Dark Mode Toggle */}
							<div className="mt-6">
								<button
									onClick={() => setIsDarkMode(!isDarkMode)}
									className={`px-4 py-2 rounded-lg transition-all ${isDarkMode ? "bg-gray-700 text-white hover:bg-gray-600" : "bg-gray-200 text-gray-800 hover:bg-gray-300"}`}
								>
									{isDarkMode ? "☀️ Modo Claro" : "🌙 Modo Escuro"}
								</button>
							</div>
						</div>
					</div>

					{/* Enhanced Peça Prático-Profissional */}
					<div
						className={`${isDarkMode ? "bg-gray-800 border-gray-700" : "bg-white"} rounded-xl shadow-lg border mb-8 overflow-hidden`}
					>
						<div
							className={`${isDarkMode ? "bg-blue-900" : "bg-gradient-to-r from-blue-600 to-indigo-600"} text-white p-6`}
						>
							<div className="flex items-center justify-between">
								<div className="flex items-center">
									<FileText className="h-6 w-6 mr-3" />
									<h2 className="text-xl font-semibold">
										{espelho.pecaPraticoProfissional.titulo}
									</h2>
								</div>
								<div className="text-right">
									<p className="text-sm opacity-90">Máximo</p>
									<p className="text-xl font-bold">
										{espelho.pecaPraticoProfissional.maximo} pts
									</p>
								</div>
							</div>
						</div>

						<div className="p-6">
							<div className="grid gap-6">
								{espelho.pecaPraticoProfissional.itens.map((item, index) => {
									const maxOpcao = Math.max(...item.opcoes);
									const isPreenchido = pontuacao[item.id] !== undefined;

									return (
										<div
											key={item.id}
											className={`border-l-4 pl-4 py-3 transition-all ${
												isPreenchido
													? isDarkMode
														? "border-green-500 bg-green-900/20"
														: "border-green-500 bg-green-50"
													: isDarkMode
														? "border-gray-600 bg-gray-700/50"
														: "border-gray-200 bg-gray-50"
											}`}
										>
											<div className="flex items-start justify-between mb-3">
												<div className="flex items-center">
													<span
														className={`inline-flex items-center justify-center w-6 h-6 rounded-full text-xs font-medium mr-3 ${
															isPreenchido
																? "bg-green-500 text-white"
																: isDarkMode
																	? "bg-gray-600 text-gray-300"
																	: "bg-gray-300 text-gray-600"
														}`}
													>
														{isPreenchido ? "✓" : index + 1}
													</span>
													<p
														className={`text-sm font-medium ${isDarkMode ? "text-gray-200" : "text-gray-700"}`}
													>
														{item.desc}
													</p>
												</div>
												{isPreenchido && (
													<span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
														{pontuacao[item.id].toFixed(2)} pts
													</span>
												)}
											</div>

											<div className="flex flex-wrap gap-2">
												{item.opcoes.map((opcao) => (
													<button
														key={opcao}
														onClick={() =>
															handlePontuacaoChange(item.id, opcao)
														}
														className={`px-4 py-2 rounded-lg text-sm font-medium transition-all transform hover:scale-105 ${
															pontuacao[item.id] === opcao
																? "bg-blue-600 text-white shadow-lg"
																: "bg-gray-100 hover:bg-gray-200 text-gray-700 shadow-md hover:shadow-lg"
														}`}
														title={`${opcao.toFixed(2)} pontos`}
													>
														{opcao.toFixed(2)}
													</button>
												))}
											</div>
										</div>
									);
								})}
							</div>
						</div>
					</div>

					{/* Enhanced Questões em Grid */}
					<div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
						{espelho.questoes.map((questao, index) => {
							const questaoItens = questao.itens.map((item) => item.id);
							const questaoPreenchida = questaoItens.every(
								(id) => pontuacao[id] !== undefined,
							);
							const questaoTotal = questaoItens.reduce(
								(sum, id) => sum + (pontuacao[id] || 0),
								0,
							);

							return (
								<div
									key={index}
									className={`${isDarkMode ? "bg-gray-800 border-gray-700" : "bg-white"} rounded-xl shadow-lg border overflow-hidden transition-all hover:shadow-xl`}
								>
									<div
										className={`${
											questaoPreenchida
												? isDarkMode
													? "bg-green-900"
													: "bg-gradient-to-r from-green-600 to-emerald-600"
												: isDarkMode
													? "bg-gray-700"
													: "bg-gradient-to-r from-gray-600 to-gray-700"
										} text-white p-4`}
									>
										<div className="flex items-center justify-between">
											<div className="flex items-center">
												<Award className="h-5 w-5 mr-2" />
												<h3 className="text-lg font-semibold">
													{questao.titulo}
												</h3>
											</div>
											<div className="text-right">
												<p className="text-xs opacity-90">Pontuação</p>
												<p className="text-lg font-bold">
													{questaoTotal.toFixed(2)} / {questao.maximo}
												</p>
											</div>
										</div>

										{/* Progress bar for question */}
										<div className="mt-3">
											<div className="w-full bg-white/20 rounded-full h-1.5">
												<div
													className="bg-white h-1.5 rounded-full transition-all duration-500"
													style={{
														width: `${(questaoTotal / questao.maximo) * 100}%`,
													}}
												></div>
											</div>
										</div>
									</div>

									<div className="p-4">
										<div className="space-y-4">
											{questao.itens.map((item, itemIndex) => {
												const maxOpcao = Math.max(...item.opcoes);
												const isPreenchido = pontuacao[item.id] !== undefined;

												return (
													<div
														key={item.id}
														className={`border-l-4 pl-3 py-2 transition-all ${
															isPreenchido
																? isDarkMode
																	? "border-green-500 bg-green-900/20"
																	: "border-green-500 bg-green-50"
																: isDarkMode
																	? "border-gray-600 bg-gray-700/50"
																	: "border-gray-200 bg-gray-50"
														} rounded-r-lg`}
													>
														<div className="flex items-start justify-between mb-2">
															<div className="flex items-center">
																<span
																	className={`inline-flex items-center justify-center w-5 h-5 rounded-full text-xs font-medium mr-2 ${
																		isPreenchido
																			? "bg-green-500 text-white"
																			: isDarkMode
																				? "bg-gray-600 text-gray-300"
																				: "bg-gray-300 text-gray-600"
																	}`}
																>
																	{isPreenchido
																		? "✓"
																		: String.fromCharCode(65 + itemIndex)}
																</span>
																<p
																	className={`text-xs font-medium ${isDarkMode ? "text-gray-200" : "text-gray-700"}`}
																>
																	{item.desc}
																</p>
															</div>
															{isPreenchido && (
																<span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
																	{pontuacao[item.id].toFixed(2)}
																</span>
															)}
														</div>

														<div className="flex flex-wrap gap-1">
															{item.opcoes.map((opcao) => (
																<button
																	key={opcao}
																	onClick={() =>
																		handlePontuacaoChange(item.id, opcao)
																	}
																	className={`px-3 py-1 rounded-md text-xs font-medium transition-all transform hover:scale-105 ${
																		pontuacao[item.id] === opcao
																			? "bg-blue-600 text-white shadow-md"
																			: "bg-gray-100 hover:bg-gray-200 text-gray-700 shadow-sm hover:shadow-md"
																	}`}
																	title={`${opcao.toFixed(2)} pontos`}
																>
																	{opcao.toFixed(2)}
																</button>
															))}
														</div>
													</div>
												);
											})}
										</div>
									</div>
								</div>
							);
						})}
					</div>

					{/* Enhanced Resultado Final */}
					<div
						className={`${isDarkMode ? "bg-gray-800 border-gray-700" : "bg-white"} rounded-xl shadow-lg border overflow-hidden`}
					>
						<div
							className={`${
								isAprovado
									? "bg-gradient-to-r from-green-600 to-emerald-600"
									: total >= 4
										? "bg-gradient-to-r from-yellow-600 to-orange-600"
										: "bg-gradient-to-r from-red-600 to-pink-600"
							} text-white p-6`}
						>
							<div className="text-center">
								<div className="flex items-center justify-center mb-4">
									{isAprovado ? (
										<div className="animate-bounce">🎉</div>
									) : total >= 4 ? (
										<div>⚠️</div>
									) : (
										<div>❌</div>
									)}
								</div>
								<h2 className="text-3xl font-bold mb-2">Resultado Final</h2>
								<div className="text-5xl font-bold mb-4">
									{total.toFixed(2)} / 10.00
								</div>
								<p className="text-xl">
									{isAprovado
										? "Parabéns! Você foi aprovado!"
										: total >= 4
											? "Quase lá! Continue estudando!"
											: "Continue se preparando!"}
								</p>
							</div>
						</div>

						<div className="p-6">
							{/* Detailed Breakdown */}
							<div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
								{/* Breakdown by Section */}
								<div>
									<h3
										className={`text-lg font-semibold mb-4 ${isDarkMode ? "text-white" : "text-gray-800"}`}
									>
										Detalhamento por Seção
									</h3>
									<div className="space-y-3">
										{/* Peça Prático-Profissional */}
										{(() => {
											const pecaItens =
												espelho.pecaPraticoProfissional.itens.map(
													(item) => item.id,
												);
											const pecaTotal = pecaItens.reduce(
												(sum, id) => sum + (pontuacao[id] || 0),
												0,
											);
											const pecaMax = espelho.pecaPraticoProfissional.maximo;

											return (
												<div
													className={`p-3 rounded-lg ${isDarkMode ? "bg-gray-700" : "bg-gray-50"}`}
												>
													<div className="flex justify-between items-center mb-2">
														<span
															className={`font-medium ${isDarkMode ? "text-gray-200" : "text-gray-700"}`}
														>
															Peça Prático-Profissional
														</span>
														<span
															className={`font-bold ${isDarkMode ? "text-white" : "text-gray-800"}`}
														>
															{pecaTotal.toFixed(2)} / {pecaMax}
														</span>
													</div>
													<div
														className={`w-full rounded-full h-2 ${isDarkMode ? "bg-gray-600" : "bg-gray-200"}`}
													>
														<div
															className="bg-gradient-to-r from-blue-500 to-indigo-500 h-2 rounded-full transition-all duration-500"
															style={{
																width: `${(pecaTotal / pecaMax) * 100}%`,
															}}
														></div>
													</div>
												</div>
											);
										})()}

										{/* Questões */}
										{espelho.questoes.map((questao, index) => {
											const questaoItens = questao.itens.map((item) => item.id);
											const questaoTotal = questaoItens.reduce(
												(sum, id) => sum + (pontuacao[id] || 0),
												0,
											);

											return (
												<div
													key={index}
													className={`p-3 rounded-lg ${isDarkMode ? "bg-gray-700" : "bg-gray-50"}`}
												>
													<div className="flex justify-between items-center mb-2">
														<span
															className={`font-medium ${isDarkMode ? "text-gray-200" : "text-gray-700"}`}
														>
															{questao.titulo}
														</span>
														<span
															className={`font-bold ${isDarkMode ? "text-white" : "text-gray-800"}`}
														>
															{questaoTotal.toFixed(2)} / {questao.maximo}
														</span>
													</div>
													<div
														className={`w-full rounded-full h-2 ${isDarkMode ? "bg-gray-600" : "bg-gray-200"}`}
													>
														<div
															className="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full transition-all duration-500"
															style={{
																width: `${(questaoTotal / questao.maximo) * 100}%`,
															}}
														></div>
													</div>
												</div>
											);
										})}
									</div>
								</div>

								{/* Performance Insights */}
								<div>
									<h3
										className={`text-lg font-semibold mb-4 ${isDarkMode ? "text-white" : "text-gray-800"}`}
									>
										Análise de Performance
									</h3>
									<div className="space-y-3">
										<div
											className={`p-3 rounded-lg ${isDarkMode ? "bg-blue-900/30" : "bg-blue-50"}`}
										>
											<div className="flex items-center mb-2">
												<Target className="h-4 w-4 mr-2 text-blue-500" />
												<span
													className={`font-medium ${isDarkMode ? "text-blue-200" : "text-blue-700"}`}
												>
													Taxa de Aprovação
												</span>
											</div>
											<p
												className={`text-2xl font-bold ${isDarkMode ? "text-blue-300" : "text-blue-600"}`}
											>
												{((total / 10) * 100).toFixed(1)}%
											</p>
										</div>

										<div
											className={`p-3 rounded-lg ${isDarkMode ? "bg-green-900/30" : "bg-green-50"}`}
										>
											<div className="flex items-center mb-2">
												<CheckCircle className="h-4 w-4 mr-2 text-green-500" />
												<span
													className={`font-medium ${isDarkMode ? "text-green-200" : "text-green-700"}`}
												>
													Itens Preenchidos
												</span>
											</div>
											<p
												className={`text-2xl font-bold ${isDarkMode ? "text-green-300" : "text-green-600"}`}
											>
												{progresso.preenchidos} / {progresso.total}
											</p>
										</div>

										<div
											className={`p-3 rounded-lg ${isDarkMode ? "bg-purple-900/30" : "bg-purple-50"}`}
										>
											<div className="flex items-center mb-2">
												<TrendingUp className="h-4 w-4 mr-2 text-purple-500" />
												<span
													className={`font-medium ${isDarkMode ? "text-purple-200" : "text-purple-700"}`}
												>
													Margem de Segurança
												</span>
											</div>
											<p
												className={`text-2xl font-bold ${isDarkMode ? "text-purple-300" : "text-purple-600"}`}
											>
												{total >= 6
													? `+${(total - 6).toFixed(2)}`
													: `-${(6 - total).toFixed(2)}`}
											</p>
										</div>
									</div>
								</div>
							</div>

							{/* Action Buttons */}
							<div className="flex flex-col sm:flex-row gap-4 justify-center">
								<button
									onClick={() => {
										setPontuacao({});
										setShowConfetti(false);
									}}
									className={`px-6 py-3 rounded-lg font-medium transition-all ${isDarkMode ? "bg-gray-700 text-white hover:bg-gray-600" : "bg-gray-200 text-gray-800 hover:bg-gray-300"}`}
								>
									🔄 Recalcular
								</button>
								<button
									onClick={() => {
										const texto = `Resultado Espelho OAB - ${areaName}\n\nPontuação: ${total.toFixed(2)}/10.00\nStatus: ${isAprovado ? "Aprovado" : "Reprovado"}\n\nCalculado em: ${new Date().toLocaleDateString("pt-BR")}`;
										navigator.clipboard.writeText(texto);
									}}
									className="px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-all"
								>
									📋 Copiar Resultado
								</button>
								<button
									onClick={() => window.print()}
									className="px-6 py-3 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-all"
								>
									🖨️ Imprimir
								</button>
							</div>
						</div>
					</div>
				</div>
			</div>
		);
	}

	return (
		<div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
			<div className="container mx-auto px-4 py-12">
				{/* Header */}
				<div className="text-center mb-12">
					<div className="flex justify-center mb-6">
						<div className="bg-white p-4 rounded-full shadow-lg">
							<Calculator className="h-12 w-12 text-blue-600" />
						</div>
					</div>
					<h1 className="text-4xl font-bold text-gray-800 mb-4">
						Calculadora de Espelho OAB 2ª Fase
					</h1>
					<p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
						Ferramenta para calcular sua pontuação estimada na prova
						prático-profissional da OAB. Simule sua nota com base nos critérios
						de correção de cada área do direito.
					</p>
				</div>{" "}
				{/* Explicação sobre gabaritos e espelhos */}
				<div className="bg-white rounded-xl shadow-lg p-8 mb-12">
					<h2 className="text-2xl font-semibold text-gray-800 mb-6 flex items-center">
						<BookOpen className="h-6 w-6 mr-3 text-blue-600" />
						Gabaritos e Espelhos Extraoficiais
					</h2>
					<div className="space-y-6">
						<div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-r-lg">
							<h3 className="text-lg font-medium text-blue-800 mb-3">
								📋 Como funcionam os Espelhos Oficiais
							</h3>
							<p className="text-blue-700 mb-4">
								No próprio domingo da prova, o CFAOB divulga os gabaritos
								comentados preliminares com as primeiras orientações sobre as
								respostas esperadas pela banca FGV. Os{" "}
								<strong>espelhos oficiais</strong> são divulgados junto com o
								resultado preliminar, contendo os itens de correção e pontuação
								de cada um deles.
							</p>
						</div>

						<div className="grid md:grid-cols-2 gap-8">
							<div>
								<h3 className="text-lg font-medium text-gray-700 mb-3">
									🎯 Espelho Extraoficial MeuCurso
								</h3>
								<p className="text-gray-600 mb-4">
									Com base no gabarito comentado preliminar da FGV e nos
									espelhos de provas anteriores, nossos professores preparam um{" "}
									<strong>espelho extraoficial</strong> contendo os itens do
									gabarito preliminar e sugestões de fundamentos adicionais.
								</p>
							</div>
							<div>
								<h3 className="text-lg font-medium text-gray-700 mb-3">
									📊 Diagnóstico Sistêmico
								</h3>
								<p className="text-gray-600 mb-4">
									Nossa calculadora realiza o cálculo da sua nota e gera
									relatórios de desempenho detalhados, com análise do perfil da
									prova e sua performance individual por itens e parâmetros de
									correção.
								</p>
							</div>
						</div>

						<div className="bg-yellow-50 border-l-4 border-yellow-500 p-6 rounded-r-lg">
							<h3 className="text-lg font-medium text-yellow-800 mb-3">
								⚠️ Importante - Espelho Extraoficial
							</h3>
							<p className="text-yellow-700 mb-2">
								<strong>Atenção:</strong> O espelho utilizado nesta calculadora
								é extraoficial e baseado em provas anteriores. Após a divulgação
								do resultado preliminar oficial, cada candidato deve consultar a
								publicação oficial da OAB/FGV.
							</p>
							<p className="text-yellow-700">
								Esta ferramenta oferece uma estimativa baseada em critérios
								históricos de correção.
							</p>
						</div>
					</div>
				</div>
				{/* Seleção de Área */}
				<div className="mb-8">
					<h2 className="text-2xl font-semibold text-gray-800 text-center mb-8">
						Selecione a Área da sua Prova
					</h2>
					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
						{areasOAB.map((area) => {
							return (
								<button
									key={area.id}
									onClick={() => handleAreaClick(area.id)}
									className={`${area.cor} text-white p-6 rounded-xl shadow-lg transform transition-all duration-200 hover:scale-105 hover:shadow-xl`}
								>
									<div className="flex flex-col items-center text-center">
										<h3 className="text-xl font-semibold">{area.nome}</h3>
									</div>
								</button>
							);
						})}
					</div>
				</div>
			</div>
		</div>
	);
}
