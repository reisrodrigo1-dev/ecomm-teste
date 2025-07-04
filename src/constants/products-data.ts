import { categories } from "@/constants/categories-data";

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
  [categories.ASS.frontendType]: {
    color: categories.ASS.color,
    gradient: categories.ASS.gradient,
  },
  0: {
    color: categories.OAB.color,
    gradient: categories.OAB.gradient,
  },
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

const buyButtonText = "Matricule-se!";

export { productGroup, productType, colorMap, buyButtonText };
