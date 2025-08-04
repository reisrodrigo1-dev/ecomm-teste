"use server";
import { api } from "@/lib/api";
import { cache } from "react";

const getProductsCategoriesByUrlKey = async (urlkey: string) =>
  await api.get<CategoryPage[]>(`/ProductCategories/List?UrlKey=${urlkey}`, {
    cacheable: true,
  });

const getCourseInfos = cache(async () => {
  const data = await api.get<Course[]>("/ProductCategories/List", {
    cacheable: true,
  });

  // Filtra apenas as categorias principais (sem parentCategoryId)
  const parentCategories = data.filter(
    (item) =>
      item.active && item.MenuVisible && !!item.UrlKey && !item.parentCategoryId
  );

  // Mapeia as categorias filhas para os respectivos pais
  parentCategories.map((parent) => {
    parent.ChildCategory = data.filter(
      (child) =>
        child.parentCategoryId === parent.id &&
        child.active &&
        child.MenuVisible &&
        child.parentCategoryId !== 31 // não sei do que se trata esse ID, quando descobrir mudarei
    );
  });

  return parentCategories;
});

// Não entendi o código, só copiei do antigo ecommerce e implementei
// Talvez tenha que ser feito uma refatoração do lado do bipe para deixar
// Melhor utilizado
const renderChildren = async (parentId: number, categories: Course[]) => {
  return categories.filter((item) => item.parentCategoryId === parentId);
};

export { getCourseInfos, renderChildren, getProductsCategoriesByUrlKey };
