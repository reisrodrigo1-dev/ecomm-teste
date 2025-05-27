import {
  categories,
  CategoryIds,
  FrontendType,
} from "@/constants/categories-data";

const categoriesOab: Categories = {
  EXAME44: {
    id: CategoryIds.OAB_EXAME_44,
    name: "EXAME - 44",
    categoryUrlKey: "OAB-1-fase-Destaques-44",
    frontendType: FrontendType.OAB,
    urlKey: "OAB",
    color: "bg-course-oab-primary",
    title: "COMECE SEUS ESTUDOS AGORA!",
    active: true,
  },
  EVENTOS: {
    id: CategoryIds.OAB_EVENT,
    name: "EVENTOS",
    categoryUrlKey: "oab-1-fase-eventos",
    frontendType: FrontendType.OAB,
    urlKey: "OAB",
    color: "bg-course-oab-primary",
    title: "COMECE SEUS ESTUDOS AGORA!",
    active: false,
  },
  ASSINATURAS: {
    id: CategoryIds.OAB_ASS,
    name: "PLANOS DE ASSINATURA",
    categoryUrlKey: "oab-1-fase-planos-de-assinatura",
    frontendType: FrontendType.OAB,
    urlKey: "OAB",
    color: "bg-course-oab-primary",
    title: "COMECE SEUS ESTUDOS AGORA!",
    active: true,
  },
} as const;

const categoryEnumOAB = Object.values(categoriesOab).filter(
  (item) => item.active
);

const oabVideos = [
  {
    id: 1,
    img: "https://campanhas.meucurso.com.br/thumb_oa1-01.jpg",
    link: "https://youtube.com/watch?v=FK7WRfIvIxc",
  },
  {
    id: 2,
    img: "https://campanhas.meucurso.com.br/thumb_oa1-02.jpg",
    link: "https://www.youtube.com/watch?v=0jubwKSQmsE",
  },
  {
    id: 3,
    img: "https://campanhas.meucurso.com.br/thumb_oa1-03.jpg",
    link: "https://www.youtube.com/live/PoZgX5WoBWk",
  },
];

export { categoryEnumOAB, categoriesOab, oabVideos };
