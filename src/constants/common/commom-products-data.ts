import { FrontendType } from "@/constants/categories-data";

interface ProductInfo {
	title: string;
	content: string;
}

const common: ProductInfo[] = [
	{
		title: "### Plataforma BIPE - Área do Aluno",
		content:
			"* Efetivada a pré-matrícula, o aluno terá acesso à [Área do Aluno](https://aluno.meucurso.com.br)",
	},
	{
		title: "### Efetivação da matrícula",
		content: `
 * Efetivada a matrícula, o aluno terá acesso à [Área do Aluno](aluno.meucurso.com.br);
 * O acesso é pelo prazo do curso/rota. Como regra, cada videoaula possui três acessos (o aluno poderá reabrir os acessos com o uso de diamantes adquiridos como bonificação das atividades acadêmicas ou por meio de requerimento no BIPE.);
 * O corpo e o calendário / cronograma poderão sofrer alteração.Turmas presenciais poderão ter aulas online / gravadas na composição da carga horária;
 * O curso pode conter mais de uma rota (por exemplo, a rota auxiliar de correção de provas anteriores);
 * Cada aula poderá ser composta por videoaula (de aproximadamente 30 minutos); material de apoio em texto, questões, arquivos ou outros elementos pedagógicos;
 * Certificado - o aluno deverá ter progressão na rota de estudos superior a 75%. Ao final do curso, o certificado é expedido na forma online;`,
	},
	{
		title: "### Política de pagamento e contratação",
		content: `
* O contrato de prestação de serviço está registrado no 5º Oficial de Registro de Títulos e Documentos Civil de Pessoa Jurídica da Comarca de São Paulo;
* Ao efetivar a matrícula, o aluno aceita e adere ao contrato, aos termos de uso da Plataforma BIPE e políticas acadêmicas previstas no Manual do Aluno e Descritivo do Curso;
* A rota de estudo poderá ser composta pelo curso(aulas e serviços de apoio ao aluno) e/ ou por e-book ou livro digital, ou mesmo livros impressos(conforme descrição do serviço / produto) de cada contratação;
* A emissão da nota fiscal relativa ao curso poderá observar o tempo de prestação de serviço(período de acesso / tempo de curso);
* Havendo a aquisição de livros(físicos ou digitais), o faturamento(emissão da nota) será realizado em uma única vez;
* As regras relativas às políticas de cancelamento, trancamento, desistência ou migração de turmas estão disponíveis no contrato de prestação de serviços, o Manual do Aluno (meucurso.com.br/contratopos);
* Ao efetivar a matrícula, o aluno aceita e adere ao contrato: [Contrato Curso Livre](https://campanhas.meucurso.com.br/contrato-meu-curso.pdf), aos termos de uso da Plataforma BIPE e políticas acadêmicas previstas descritivo do curso;`,
	},
];

const posProductsInfo: ProductInfo[] = [
	{
		title: "### Plataforma BIPE - Área do Aluno",
		content:
			"* Efetivada a pré-matrícula, o aluno terá acesso à [Área do Aluno](https://aluno.meucurso.com.br)",
	},
	{
		title: "### Efetivação da matrícula",
		content: `
 * Efetivada a matrícula, o aluno terá acesso à [Área do Aluno](aluno.meucurso.com.br);
 * O acesso é pelo prazo do curso/rota. Como regra, cada videoaula possui três acessos (o aluno poderá reabrir os acessos com o uso de diamantes adquiridos como bonificação das atividades acadêmicas ou por meio de requerimento no BIPE.);
 * O corpo e o calendário / cronograma poderão sofrer alteração.Turmas presenciais poderão ter aulas online / gravadas na composição da carga horária;
 * O curso pode conter mais de uma rota (por exemplo, a rota auxiliar de correção de provas anteriores);
 * Cada aula poderá ser composta por videoaula (de aproximadamente 30 minutos); material de apoio em texto, questões, arquivos ou outros elementos pedagógicos;
 * Certificado - o aluno deverá ter progressão na rota de estudos superior a 75%. Ao final do curso, o certificado é expedido na forma online;`,
	},
	{
		title: "### Política de pagamento e contratação",
		content: `
* O contrato de prestação de serviço está registrado no 5º Oficial de Registro de Títulos e Documentos Civil de Pessoa Jurídica da Comarca de São Paulo;
* Ao efetivar a matrícula, o aluno aceita e adere ao contrato, aos termos de uso da Plataforma BIPE e políticas acadêmicas previstas no Manual do Aluno e Descritivo do Curso;
* A rota de estudo poderá ser composta pelo curso(aulas e serviços de apoio ao aluno) e/ ou por e-book ou livro digital, ou mesmo livros impressos(conforme descrição do serviço / produto) de cada contratação;
* A emissão da nota fiscal relativa ao curso poderá observar o tempo de prestação de serviço(período de acesso / tempo de curso);
* Havendo a aquisição de livros(físicos ou digitais), o faturamento(emissão da nota) será realizado em uma única vez;
* As regras relativas às políticas de cancelamento, trancamento, desistência ou migração de turmas estão disponíveis no contrato de prestação de serviços, o Manual do Aluno (meucurso.com.br/contratopos);
* Ao efetivar a matrícula, o aluno aceita e adere ao contrato: [Contrato Pós](https://campanhas.meucurso.com.br/contratos/pos.pdf), aos termos de uso da Plataforma BIPE e políticas acadêmicas previstas descritivo do curso;`,
	},
];

const productsInfo: Record<FrontendType, ProductInfo[]> = {
	[FrontendType.POS]: posProductsInfo,
	[FrontendType.OAB]: common,
	[FrontendType.OAB_2]: common,
	[FrontendType.CONT]: common,
	[FrontendType.NEW_POS]: common,
	[FrontendType.PRACT]: common,
	[FrontendType.ASS]: common,
	[FrontendType.VEST]: common,
	[FrontendType.DEFAULT]: common,
};

export { productsInfo };
