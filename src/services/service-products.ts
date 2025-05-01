"use server";
import serviceSession from "@/services/service-session";

import { cache } from "react";
import { API_URL } from "@/env";
import { api } from "@/lib/api";
import type { CategoryIds } from "@/constants/categories-data";
import { removeDuplicateProducts } from "@/lib/utils";

const getProducts = async (id: CategoryIds): Promise<ProductList[]> => {
	const response = await api.get<ProductList[]>(
		`/Products/ListEcommerce?CategoryId=${id}`,
		{ cacheable: true, revalidate: 3600 }, // 1 Hour
	);

	if (response.length <= 0)
		throw new Error(`Categorias de produtos ${id} não foram encontrados.`);

	return response;
};

const getSingleProductBySlug = cache(
	async (urlkey: string) =>
		await api.get<Product>(`${API_URL}/Products/IdEcommerce?UrlKey=${urlkey}`),
);

const getFavouriteProduct = async () => {
	const session = await serviceSession();

	return await api.get(
		`/Products/Favourite?CustomerId=${session?.user.CustomerId}`,
		{ auth: "session" },
	);
};

const getSearchProductList = async ({ name }: { name: string }) =>
	await api.get<Product[]>(`/Products/List?Name=${name}`, {
		cacheable: true,
		revalidate: 3600, // 1 Hour
	});

const getProductsAdvDoFuturo = async ({
	coursesIds,
}: { coursesIds: CategoryIds[] }) => {
	const [first, second, third] = await Promise.all(
		coursesIds.map(async (id) => {
			return await getProducts(id);
		}),
	);

	const uniqueProducts = removeDuplicateProducts([first, second, third]);

	return uniqueProducts;
};

export {
	getProducts,
	getFavouriteProduct,
	getSearchProductList,
	getSingleProductBySlug,
	getProductsAdvDoFuturo,
};
