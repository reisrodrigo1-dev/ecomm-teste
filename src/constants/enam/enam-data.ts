import { CategoryIds, FrontendType } from "@/constants/categories-data";

const infos = [
  {
    id: 1,
    title: "312",
    subtitle: "Aulas",
    description: "Conteúdo, priorizado com temas essenciais",
  },
  {
    id: 2,
    title: "500",
    subtitle: "Questões",
    description: "Treine para a prova no formato da banca ",
  },
  {
    id: 3,
    title: "18",
    subtitle: "Mentores",
    description:
      "Corpo docente composto por juiz, promotor, desembargador e delegado",
  },
];

const buttons = [
  {
    text: "Confira o edital",
    link: "1",
  },
  {
    text: "Baixe o descritivo",
    link: "2",
  },
];

const categories = {
  id: CategoryIds.CONT_ENAM,
  name: "ENAM",
  categoryUrlKey: "enam",
  frontendType: FrontendType.CONT,
  urlKey: "",
  color: "bg-course-enam-primary",
  title: "COMECE SEUS ESTUDOS AGORA!",
};

const accordion: { title: string; content: string }[] = [
  {
    title: "### Quem pode prestar o ENAM?",
    content: `
  * Bacharéis em Direito com diploma reconhecido;
  * Candidatos que tenham exercido, por no mínimo 3 anos, atividades jurídicas comprovadas, como advocacia, atuação no Ministério Público, defensoria pública ou carreiras correlatas;`,
  },
  {
    title: "### Quais disciplinas são cobradas no ENAM?",
    content: `
As principais áreas cobradas são:
* Direito Constitucional
* Direito Administrativo
* Direito Penal
* Direito Civil
* Direito Processual Penal
* Direito Processual Civil
* Direito Tributário
* Direito Empresarial
* Direito Ambiental
* Direitos Humanos
* Filosofia do Direito e Ética
`,
  },
  {
    title: "### Qual é a periodicidade do ENAM?",
    content:
      "A periodicidade ainda depende de regulamentação, mas a expectativa é de que o exame ocorra anualmente ou de acordo com a demanda dos tribunais.",
  },
  {
    title: "### Qual a diferença entre o ENAM e os concursos anteriores",
    content:
      "Os concursos anteriores eram realizados de forma independente por cada tribunal. Já o ENAM unifica o processo seletivo, permitindo maior padronização, isonomia e transparência na escolha dos magistrados.",
  },
  {
    title: "### O ENAM substitui os concursos de magistratura estaduais",
    content:
      "Sim. O objetivo principal do ENAM é unificar o processo de ingresso na magistratura, eliminando os concursos isolados de tribunais estaduais. Contudo, detalhes como critérios de classificação e lotação dependem de regulamentação pelo Conselho Nacional de Justiça (CNJ).",
  },
];

const categoriesEnum = [categories];

const enamData = {
  infos,
  buttons,
  categoriesEnum,
  accordion,
} as const;

export { enamData };
