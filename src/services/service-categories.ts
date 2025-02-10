import { env } from "@/env";
import { getToken } from "./service-token";

const getProductsCategoriesByUrlKey = async (
	urlkey: string,
): Promise<CategoryPage[]> => {
	const token = await getToken();
	const response = await fetch(
		`${env.API_ECOMM_PREFIX}/ProductCategories/List?UrlKey=${urlkey}`,
		{ headers: { Authorization: `Bearer ${token}` } },
	);

	return await response.json();
};

const getCourseInfos = async (): Promise<Course[]> => {
	const token = await getToken();
	const response = await fetch(
		`${env.API_ECOMM_PREFIX}/ProductCategories/List`,
		{
			headers: { Authorization: `Bearer ${token}` },
			cache: "force-cache",
		},
	);

	const data: Course[] = await response.json();

	// Filtra apenas as categorias principais (sem parentCategoryId)
	const parentCategories = data.filter(
		(item) =>
			item.active &&
			item.MenuVisible &&
			!!item.UrlKey &&
			!item.parentCategoryId,
	);

	// Mapeia as categorias filhas para os respectivos pais
	parentCategories.map((parent) => {
		parent.ChildCategory = data.filter(
			(child) =>
				child.parentCategoryId === parent.id &&
				child.active &&
				child.MenuVisible &&
				child.parentCategoryId !== 31,
		);
	});

	return parentCategories;
};

// Não entendi o código, só copiei do antigo ecommerce e implementei
// Talvez tenha que ser feito uma refatoração do lado do bipe para deixar
// Melhor utilizado
const renderChildren = (parentId: number, categories: Course[]) => {
	return categories.filter((item) => item.parentCategoryId === parentId);
};

export { getCourseInfos, renderChildren, getProductsCategoriesByUrlKey };
