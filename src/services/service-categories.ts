"use server";
import { api } from "@/lib/api";
import { cache } from "react";

const getProductsCategoriesByUrlKey = async (urlkey: string) =>
	await api.get<CategoryPage[]>(`/ProductCategories/List?UrlKey=${urlkey}`, {
		cacheable: "force-cache",
		revalidate: 60 * 15, // 15 min
	});

const getCourseInfos = cache(async () => {
	const data = await api.get<Course[]>("/ProductCategories/List", {
		cacheable: "force-cache",
		revalidate: 18000,
	});

	const parentCategories = data.filter(
		(item) =>
			item.active &&
			item.MenuVisible &&
			!!item.UrlKey &&
			!item.parentCategoryId,
	);

	parentCategories.map((parent) => {
		parent.ChildCategory = data.filter(
			(child) =>
				child.parentCategoryId === parent.id &&
				child.active &&
				child.MenuVisible,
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
